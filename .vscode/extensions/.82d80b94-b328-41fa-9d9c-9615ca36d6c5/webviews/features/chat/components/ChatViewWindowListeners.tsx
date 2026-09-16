import useEventListener from "@/hooks/useEventListener";
import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import { VsCodeMessage, VsCodeMessageResponse } from "@/lib/types";
import { getJSON } from "@/lib/utils/getJSON";
import sendMessageToVsCode from "@/lib/utils/sendMessageToVsCode";
import { useEffect, useRef } from "react";
import { TComposeFile } from "../types";

interface Props {
  onMessage(prompt: string, meta: unknown): void;
}

function ChatViewWindowListeners({ onMessage }: Props) {
  // Store the onMessage callback in a ref to avoid re-rendering the component when it changes
  const onMessageRef = useRef(onMessage);

  useEffect(() => {
    onMessageRef.current = onMessage;
  }, [onMessage]);

  const setComposeFiles = useChatSettings((state) => state.setComposedFiles);
  const isActiveEditorEnabled = useChatSettings(
    (state) => state.isActiveEditorEnabled
  );

  function handleSendToPanel(data: VsCodeMessage) {
    const { prompt, meta = null } = data.args[0];
    onMessageRef.current(prompt, getJSON(meta));
  }

  function handleOnActiveTextEditorChange(data: VsCodeMessageResponse) {
    // If the active editor is disabled, don't do anything
    if (!isActiveEditorEnabled) return;

    const file = data.data as TComposeFile | undefined;

    setComposeFiles((prev) => {
      const hasActiveEditor = prev[0]?.isActiveEditor ?? false;

      // If no file, remove the active editor if it exists
      if (!file) {
        if (hasActiveEditor) prev.shift();
        return [...prev];
      }

      const newActiveEditor: TComposeFile = {
        name: file.name,
        path: file.path,
        absolutePath: file.absolutePath,
        isActiveEditor: true,
      };

      // If the file is already selected, don't do anything

      const hasAlreadySelected = prev.some(
        (f) => f.absolutePath === newActiveEditor.absolutePath
      );

      if (hasAlreadySelected) return prev;

      // If there is an already active editor, replace it with the new one

      if (hasActiveEditor) {
        prev[0] = newActiveEditor;
        return [...prev];
      }

      // Otherwise, prepend the new active editor to the list

      return [newActiveEditor, ...prev];
    });
  }

  useEventListener(window, "message", (e) => {
    const data = e.data;

    type MessageType = (VsCodeMessage | VsCodeMessageResponse)["type"];

    switch (data.type as MessageType) {
      case "sendToPanel":
        handleSendToPanel(data);
        break;
      case "onActiveTextEditorChange":
        handleOnActiveTextEditorChange(data);
        break;
    }
  });

  useEffect(() => {
    // Get the initial message from the sidebar provider
    async function getInitialMessage() {
      const msg = await sendMessageToVsCode({
        type: "getPrompt",
        id: crypto.randomUUID(),
        args: [],
      });

      // If no prompt, return early
      if (!msg.data?.prompt) return;

      // Otherwise, use the prompt and meta to create a conversation
      const { prompt, meta } = msg.data;
      onMessageRef.current(prompt, meta);
    }

    getInitialMessage();
  }, []);

  return null;
}

export default ChatViewWindowListeners;
