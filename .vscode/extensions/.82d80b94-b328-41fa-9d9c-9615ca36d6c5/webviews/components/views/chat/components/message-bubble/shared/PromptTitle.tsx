import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import GetBot from "@/lib/types/app.types";
import { RiDoubleQuotesR } from "react-icons/ri";
import MessageAction from "./MessageAction";

interface Props {
  message: GetBot.Message;
  prompt: string;
}

function PromptTitle({ message, prompt }: Props) {
  const setChatSettings = useChatSettings((state) => state.setChatSettings);

  function onClick() {
    setChatSettings({
      messageTitle: {
        ...message,
        prompt,
      },
    });
  }

  return (
    <MessageAction title="Quote" onClick={onClick}>
      <RiDoubleQuotesR className="w-4 h-4" />
    </MessageAction>
  );
}

export default PromptTitle;
