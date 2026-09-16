import { enabledModelForImage } from "@/constants";
import { useDashboardPageContext } from "@/context/DashboardPageContext";
import { useChatImageStore } from "@/store/chatInput/chatImageStore";
import { useSelectedModelStore } from "@/store/chatInput/selectedModelStore";
import { useModalStore } from "@/store/modalStore";
import { ReactNode, useCallback } from "react";
import ChatInput from "../ChatInput/ChatInput";
import ChatInputImage from "../ChatInput/ChatInputImage";
import InputActions from "../ChatInput/InputActions";
import PromptTitleDisplay from "../ChatInput/PromptTitleDisplay";
import SendMessageInput from "../ChatInput/SendMessageInput";

interface Props {
  onMessage: (message: string) => void;
  onStop: () => void;
  isLoading: boolean;
  canBeStopped: boolean;
  header: ReactNode;
  footer: ReactNode;
}

function ChatBottom({
  onMessage,
  canBeStopped,
  footer,
  header,
  isLoading,
  onStop,
}: Props) {
  const chatImage = useChatImageStore((state) => state.image);
  const setChatImage = useChatImageStore((state) => state.setImage);

  const openModal = useModalStore((state) => state.onOpen);
  const { onPageChange } = useDashboardPageContext();
  const model = useSelectedModelStore((state) => state.model);
  const selectModel = useSelectedModelStore((state) => state.selectModel);

  const onPaste = useCallback(() => {
    navigator.clipboard.read().then(async (items) => {
      const item = items[0];
      const type = item.types.find((type) =>
        /(jpg|jpeg|png|tiff|tif|pdf|bmp)/i.test(type)
      );

      if (type) {
        const blob = await item.getType(type);
        const file = new File([blob], Date.now().toString(), { type });

        openModal({
          type: "imageCropModal",
          file,
          enabledAllAnchors: true,
          onSetPicture(payload) {
            const url = payload.url + "/" + payload.fields.key;
            setChatImage(url);
            onPageChange("chatWithAI", null);
            if (enabledModelForImage.includes(model)) return;
            selectModel("gemini-pro-vision");
          },
        });
      }
    });
  }, [model]);

  return (
    <ChatInput
      onMessage={onMessage}
      footer={footer}
      header={
        <div className="flex items-center gap-4 justify-between">
          {header}
          <InputActions enableImageUpload />
        </div>
      }
      extra={<>{chatImage && <ChatInputImage onMessage={onMessage} />} </>}
      chatInputBottom={
        <>
          <PromptTitleDisplay />
        </>
      }
      chatInput={
        <SendMessageInput
          canBeStopped={canBeStopped}
          isLoading={isLoading}
          onMessage={onMessage}
          onStopGenerating={onStop}
          onPaste={onPaste}
          placeHolder={
            chatImage ? "Ask a question about the image" : "Type a message"
          }
        />
      }
    />
  );
}

export default ChatBottom;
