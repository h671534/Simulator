import GetBot, { OpenAIModels } from "@/lib/types/app.types";
import MessageV1 from "./v1/MessageV1";
import MessageV2 from "./v2/MessageV2";

interface Props {
  msg: GetBot.Message;
  model: OpenAIModels;
}

const MESSAGE_V1_CUTOFF_DATE = new Date("2024-11-29");

function Message({ msg, model }: Props) {
  if (new Date(msg.created_at) < MESSAGE_V1_CUTOFF_DATE) {
    return <MessageV1 msg={msg} model={model} />;
  }

  return <MessageV2 msg={msg} model={model} />;
}

export default Message;
