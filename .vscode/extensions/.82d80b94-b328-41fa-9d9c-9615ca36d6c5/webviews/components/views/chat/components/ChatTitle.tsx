import { quotaHeaderMap, quotaIconMap } from "@/core/data/models";
import GetBot from "@/lib/types/app.types";

interface Props {
  conversation: GetBot.Conversation;
}

function ChatTitle({ conversation }: Props) {
  return (
    <div className="px-5 pt-7 pb-0 flex mb-2 items-center gap-2">
      <p className="text-sm">
        <img
          src={quotaIconMap[conversation?.model]}
          width={20}
          height={20}
          className="rounded-full"
        />
      </p>
      <p className="font-semibold text-base text-text-primary">
        {quotaHeaderMap[conversation.model]}
      </p>
      {/* <p className="text-sm text-text-muted text-center text-balance">
        {conversation.title}
      </p>‰
      <p className="font-medium text-xs text-text-muted">
        {formatDate(conversation.created_at, "dd, MMM y")}
      </p> */}
    </div>
  );
}

export default ChatTitle;
