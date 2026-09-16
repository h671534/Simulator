import { StreamBody } from "@/api/conversations";
import { setStorageValue } from "@/core/utils/vscode-storage";
import MessageBuilder from "@/features/chat/utils/message-builder";
import { STORAGE_KEYS } from "@/lib/constants";
import { ApiError } from "@/lib/error/ApiError";
import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import { useChatStore } from "@/lib/store/chat/useChatStore";
import { useCurrentOrganization } from "@/lib/store/organizations/currentOrganizations";
import { useToastStore } from "@/lib/store/toastStore";
import GetBot from "@/lib/types/app.types";
import { MediaStatus } from "@/lib/types/media";
import { MessageItem } from "@/lib/types/ui.types";
import { getRandomId } from "@/lib/utils/getRandomId";
import { useRef } from "react";
import useChatStream from "./useChatStream";
import useMe from "./useMe";

type UseOnMessageArgs = {
  onDone?: (conversation: GetBot.ConversationWithLastMessage) => void;
  onError?: (error: ApiError) => void;
  onStop?: () => void;
  onStart?: () => void;
  onChunk?: () => void;
};

function useOnMessage({
  onStop,
  onDone,
  onError,
  onStart,
  onChunk,
}: UseOnMessageArgs) {
  const toastError = useToastStore((state) => state.error);

  const { data: me } = useMe();

  const {
    attachmentPromptItem,
    messageTitle,
    model,
    promptItem,
    composedFiles,
    responseLanguage,
    resetChatSettings,
  } = useChatSettings();

  const { orgId } = useCurrentOrganization();

  const isNewConversation = useRef(false);
  const currentBotMessageId = useRef<string | null>(null);

  const {
    conversation,
    setConversation,
    addNewMessages,
    updateMessage,
    setStreaming,
    updateThoughts,
    clearThoughts,
    setThinkingComplete,
    flushPendingContent,
    updateMessageWithError,
    finalizeThoughts,
    rowItems,
  } = useChatStore();

  const conversationRef = useRef<GetBot.ConversationWithLastMessage | null>(
    null,
  );

  const { start: startStream, handleStop } = useChatStream({
    onDone() {
      setThinkingComplete(true);
      flushPendingContent();
      finalizeThoughts();

      setStorageValue(STORAGE_KEYS.IS_STREAMING, false);

      onDone?.(conversationRef.current as GetBot.ConversationWithLastMessage);

      setStreaming(false);

      currentBotMessageId.current = null;

      isNewConversation.current = false;
    },
    onError(error) {
      setStorageValue(STORAGE_KEYS.IS_STREAMING, false);

      onError?.(error);

      if (currentBotMessageId.current) {
        updateMessageWithError(currentBotMessageId.current, error);
        currentBotMessageId.current = null;
      }

      if (isNewConversation.current) {
        isNewConversation.current = false;
      }

      setStreaming(false);
    },
    onStop,
    onConversation({ messages, ...c }) {
      setConversation(c);
      conversationRef.current = {
        ...c,
        last_message: messages.at(-1) as GetBot.Message,
      };
    },
    onChunk(chunk) {
      onChunk?.();
      updateMessage(chunk);

      if (conversationRef.current) {
        const lastMessage = conversationRef.current.last_message;

        conversationRef.current = {
          ...conversationRef.current,
          last_message: {
            ...lastMessage,
            prompt: lastMessage.prompt + chunk,
          },
        };
      }
    },
    onThought(thought) {
      updateThoughts(thought);
    },
  });

  function hasOnlyErroredMessages() {
    const messages = rowItems.filter(
      (item) => item.type === "message" && item.data.role_type === "BOT",
    ) as MessageItem[];
    return messages.every((item) => item.data.error != undefined);
  }

  const isContinueConversation = () => {
    if (!conversation) return false;
    const hasOnlyErrors = hasOnlyErroredMessages();
    return !hasOnlyErrors;
  };

  async function onMessage(
    _message: string,
    metaParam?: GetBot.MessageMeta | null,
  ) {
    // TODO: Review -- remove this
    // const isStreaming = (
    //   await getStorageValue<boolean>(STORAGE_KEYS.IS_STREAMING)
    // ).data;

    // if (isStreaming) {
    //   toastError({
    //     message: "Please, wait for the previous request to complete",
    //   });
    //   return;
    // }

    await setStorageValue(STORAGE_KEYS.IS_STREAMING, true);

    const builder = new MessageBuilder(_message);

    if (metaParam) {
      builder.mergeMeta(metaParam);
    } else {
      if (promptItem) builder.setPromptItem(promptItem);
      if (attachmentPromptItem)
        builder.setAttachmentPromptItem(attachmentPromptItem);
      if (composedFiles) builder.setComposedFiles(composedFiles);
    }

    if (responseLanguage) builder.setResponseLanguage(responseLanguage);

    const [message, meta] = await builder.build();

    // Capture current attachments before resetting the store
    const currentUploadedMedia = useChatSettings
      .getState()
      .uploadedMedia.filter((m) => m.status === MediaStatus.COMPLETED);

    // Now reset input-related UI state (clears attachment and previews)
    resetChatSettings();

    const shouldContinue = isContinueConversation();

    const mediaIds = currentUploadedMedia.map((m) => m.id);
    const has_attachment = mediaIds.length > 0;

    const conId = conversation?.id ?? getRandomId();

    const data: Omit<StreamBody, "signal"> = {
      message,
      has_attachment,
      media_ids: mediaIds.length ? mediaIds : undefined,
      message_meta: meta,
      prompt_title: messageTitle?.prompt,
      organization_id: orgId || undefined,
      ...(shouldContinue
        ? {
            conversation_id: conversation?.id as string,
          }
        : {
            model,
            type: "vscode",
          }),
    };

    if (!conversation) {
      isNewConversation.current = true;
      setConversation({
        created_at: new Date().toString(),
        id: conId,
        model,
        type: "vscode" as GetBot.ConversationType,
        organization_id: orgId,
        title: "",
        user_id: me!.profile!.id,
      });
    }

    const mediaGallery: GetBot.Media[] = [...currentUploadedMedia];

    const botMessageId = getRandomId();

    const newMessages: GetBot.Message[] = [
      // User message
      {
        id: getRandomId(),
        user_id: me?.profile.id as string,
        prompt: message,
        has_attachment,
        media: mediaGallery.length === 1 ? mediaGallery[0] : null,
        title: messageTitle?.prompt ?? null,
        meta,
        created_at: new Date().toString(),
        organization_id: orgId,
        role_type: "USER",
        conversation_id: conId,
        media_gallery: mediaGallery.length > 0 ? mediaGallery : undefined,
      },
      // Bot message
      {
        id: botMessageId,
        prompt: "",
        has_attachment: false,
        media: null,
        title: null,
        meta: null,
        created_at: new Date().toString(),
        organization_id: orgId,
        role_type: "BOT",
        conversation_id: conId,
      },
    ];

    // Store the bot message ID for error handling
    currentBotMessageId.current = botMessageId;

    addNewMessages(newMessages);

    setStreaming(true);

    clearThoughts();
    setThinkingComplete(false);

    onStart?.();

    startStream(data);
  }

  return {
    onMessage,
    handleStop,
  };
}

export default useOnMessage;
