import { Button } from "@/components/ui/button";
import ChatSettings from "@/components/ui/message-input/blocks/chat-settings/ChatSettings";
import HistoryToggle from "@/components/ui/message-input/blocks/HistoryToggle";
import InputQuota from "@/components/ui/message-input/blocks/InputQuota";
import SendMessageInput from "@/components/ui/message-input/blocks/message-form/SendMessageInput";
import MessageInputNewChat from "@/components/ui/message-input/blocks/MessageInputNewChat";
import MessageInputPromptHelper from "@/components/ui/message-input/blocks/MessageInputPromptHelper";
import MessageInputPromptItem from "@/components/ui/message-input/blocks/MessageInputPromptItem";
import MessageInputPromptTitle from "@/components/ui/message-input/blocks/MessageInputPromptTitle";
import MessageInputUploadFile from "@/components/ui/message-input/blocks/MessageInputUploadFile";
import OpenAIModelSelection from "@/components/ui/message-input/blocks/open-ai-model/OpenAIModelSelection";
import UploadedMediaPreviews from "@/components/ui/message-input/blocks/UploadedMediaPreviews";
import MessageInputContainer from "@/components/ui/message-input/MessageInputContainer";
import MessageInputSection from "@/components/ui/message-input/MessageInputSection";
import ProfileInfo from "@/components/ui/profile-info/ProfileInfo";
import {
  defaultModels,
  hasPDFInMedia,
  supportedModels,
} from "@/core/data/models";
import ComposeFileFeature from "@/features/chat/components/compose-file/ComposeFileFeature";
import { PLACEHOLDERS } from "@/features/chat/consts";
import useOnPaste from "@/features/chat/hooks/useOnPaste";
import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import { useChatStore } from "@/lib/store/chat/useChatStore";
import useRouterStore from "@/lib/store/routerStore";
import GetBot, { OpenAIModels } from "@/lib/types/app.types";
import MediaStatus from "@/lib/types/media";
import UserQuota from "@/widgets/user-quota/UserQuota";
import { StopCircle } from "lucide-react";
import { useMemo } from "react";

interface Props {
  newChatVisible: boolean;
  modelSelectVisible: boolean;

  isLoading: boolean;

  me: GetBot.UserMe;

  onMessage(message: string): void;
  onStop(): void;
}

function ConversationPageBottom({
  newChatVisible,
  modelSelectVisible,
  isLoading,
  me,
  onStop,
  onMessage,
}: Props) {
  const messageTitle = useChatSettings((state) => state.messageTitle);
  const promptItem = useChatSettings((state) => state.promptItem);
  const uploadedMedia = useChatSettings((state) => state.uploadedMedia);
  const completedMedia = uploadedMedia.find(
    (m) => m.status === MediaStatus.COMPLETED
  );
  const currentModel = useChatSettings((state) => state.model);
  const setModel = useChatSettings((state) => state.setModel);

  const conversation = useChatStore((state) => state.conversation);

  const { setView } = useRouterStore();

  const reset = useChatStore((state) => state.reset);

  function handleStartNewChat() {
    if (completedMedia) {
      // Check if any uploaded media contains PDF files
      const completedMediaList = uploadedMedia.filter(
        (m) => m.status === MediaStatus.COMPLETED
      );
      const isPDFIncluded = hasPDFInMedia(completedMediaList);

      let model: OpenAIModels = defaultModels[completedMedia.mediaType];

      // If PDF is present, use GPT-4o, otherwise use the default model for the media type
      if (isPDFIncluded) model = "gpt-4o";

      setModel(model);
    }
    newChat();
  }

  function newChat() {
    setView("chatView", {});
    reset();
  }

  const handlePaste = useOnPaste();

  const placeHolder = useMemo(() => {
    if (!completedMedia) return "Type a message";

    if (completedMedia.mediaType in PLACEHOLDERS) {
      return PLACEHOLDERS[completedMedia.mediaType];
    }

    return "Type a message";
  }, [completedMedia]);

  const doesModelSupportsCurrentAttachment = useMemo(() => {
    if (completedMedia == null) return true;

    const model = supportedModels.find(
      (m) => m.model === (conversation?.model ?? currentModel)
    );
    return model?.supports.includes(completedMedia.mediaType);
  }, [conversation, currentModel]);

  return (
    <MessageInputContainer>
      {/* Warning if the attachment isn't supported by current model */}
      {completedMedia && !doesModelSupportsCurrentAttachment && (
        <div className="flex flex-col">
          <p className="text-text-error text-center mt-2 text-sm">
            Your attachment isn't supported by current model
          </p>
          <Button
            variant="outline"
            className="w-max mx-auto mt-2"
            onClick={handleStartNewChat}
          >
            Start new chat
          </Button>
        </div>
      )}
      {isLoading && (
        <Button onClick={onStop} variant="outline" className="w-max mx-auto">
          <StopCircle />
          Stop
        </Button>
      )}
      {/* Top section */}
      <MessageInputSection>
        {newChatVisible && <MessageInputNewChat onClick={newChat} />}
        {/* {modelSelectVisible && <OpenAIModelSelection />} */}
        <MessageInputUploadFile />

        <div className="ml-auto flex items-center gap-1">
          <HistoryToggle />
        </div>
      </MessageInputSection>
      {/* Main input area */}
      <label
        htmlFor="chat-input"
        className="group cursor-pointer flex flex-col gap-2 w-full p-2 border border-border-primary
        bg-input-background rounded-lg duration-200 focus-within:border-border-primary focus-within:!bg-surface-secondary"
      >
        <UploadedMediaPreviews onMessage={onMessage} />
        {/* <MessageInputAttachment onMessage={onMessage} /> */}
        <MessageInputPromptItem />
        <ComposeFileFeature />
        <SendMessageInput
          onMessage={onMessage}
          isLoading={isLoading}
          placeHolder={placeHolder}
          onPaste={handlePaste}
          isEnabled={promptItem !== null && messageTitle !== null}
          isInputDisabled={!doesModelSupportsCurrentAttachment}
        />
        <MessageInputPromptTitle />
        <div className="flex items-center justify-start gap-1">
          {modelSelectVisible && <OpenAIModelSelection />}
          <ChatSettings />
          <MessageInputPromptHelper />
        </div>
      </label>
      {/* Bottom section */}
      <MessageInputSection>
        {/* <Microphone /> */}
        <UserQuota me={me} />
        <div className="ml-auto flex items-center gap-1">
          <InputQuota />
          <ProfileInfo />
        </div>
      </MessageInputSection>
    </MessageInputContainer>
  );
}

export default ConversationPageBottom;
