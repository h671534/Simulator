import { MessageCirclePlus } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "../../tooltip";

interface Props {
  onClick(): void;
}

function MessageInputNewChat({ onClick }: Props) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          onClick={onClick}
          className="text-text-primary p-1 hover:bg-interactive-secondary-hover rounded-md"
        >
          <MessageCirclePlus className="size-4" />
        </button>
      </TooltipTrigger>

      <TooltipContent className="px-2">
        <p>New Chat</p>
      </TooltipContent>
    </Tooltip>
  );
}

export default MessageInputNewChat;
