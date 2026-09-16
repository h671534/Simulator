import { inputMaxLength } from "@/lib/constants";
import { useMessageInputStore } from "@/lib/store/messageInputStore";
import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import { ClipboardEvent, FormEvent, PropsWithChildren, useMemo } from "react";
import MessageInput from "./MessageInput";
import SendButton from "./SendButton";
import OpenAIModelSelection from "../open-ai-model/OpenAIModelSelection";

interface Props extends PropsWithChildren {
  isLoading: boolean;
  placeHolder?: string;
  isInputDisabled?: boolean;
  isEnabled?: boolean;
  onPaste?: (e: ClipboardEvent) => void;
  onMessage: (message: string) => void;
}

export default function SendMessageInput({
  isLoading,
  placeHolder,
  isInputDisabled,
  isEnabled,
  onMessage,
  onPaste,
}: Props) {
  const { input, onChange: setInputValue } = useMessageInputStore();
  const promptItem = useChatSettings((state) => state.promptItem);
  const composedFiles = useChatSettings((state) => state.composedFiles);

  const isDisabled = useMemo(() => {
    if (isEnabled) return false;
    if (promptItem && composedFiles.length !== 0) return false; // Enable button when a prompt is selected

    const spacesRemoved = input.replace(/[\s\n]/gi, "");
    return (
      isInputDisabled ||
      input.length >= inputMaxLength ||
      spacesRemoved === "" ||
      spacesRemoved === "/"
    );
  }, [input, promptItem, isEnabled, isInputDisabled]);

  function onSubmit() {
    if (isLoading || isDisabled) return;
    onMessage(input);
    setInputValue("");
  }

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    if (isDisabled) return;
    onSubmit();
  }

  const placeholder = placeHolder ?? "Type a message";

  return (
    <form
      className="flex w-full items-start relative gap-1"
      onSubmit={handleFormSubmit}
    >
      <MessageInput
        onSubmit={onSubmit}
        placeholder={placeholder}
        onPaste={onPaste}
      />

      <SendButton isLoading={isLoading} isDisabled={isDisabled} />
    </form>
  );
}
