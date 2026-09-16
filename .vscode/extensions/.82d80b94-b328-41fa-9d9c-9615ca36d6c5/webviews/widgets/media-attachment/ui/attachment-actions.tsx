import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import GetBot from "@/lib/types/app.types";
import cn from "@/lib/utils/clsx";
import { Download, MoreHorizontal } from "lucide-react";
import { IoEyeOutline } from "react-icons/io5";
import { RiDoubleQuotesR } from "react-icons/ri";
import { AttachmentActionType, IAttachmentAction } from "../types";

interface Props {
  className?: string;
  actions: IAttachmentAction[];
  media: GetBot.Media;
}

interface AttachmentActionProps {
  media: GetBot.Media;
  action: IAttachmentAction;
}

function AttachmentAction({ media, action }: AttachmentActionProps) {
  const side = "left";
  const className =
    "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-100";

  if (action.type === AttachmentActionType.DOWNLOAD) {
    return (
      <Tooltip delayDuration={0}>
        <TooltipTrigger asChild>
          <button onClick={action.onClick} className={className}>
            <Download className="size-4" />
            Download
          </button>
        </TooltipTrigger>
        <TooltipContent sideOffset={8} side={side} className="px-2">
          <p>Download the {media.mediaType.toLowerCase()}</p>
        </TooltipContent>
      </Tooltip>
    );
  }

  if (action.type === AttachmentActionType.QUOTE) {
    return (
      <Tooltip delayDuration={0}>
        <TooltipTrigger asChild>
          <button onClick={action.onClick} className={className}>
            <RiDoubleQuotesR className="size-4" />
            Quote
          </button>
        </TooltipTrigger>

        <TooltipContent sideOffset={8} side={side} className="px-2">
          <p>Quote the {media.mediaType.toLowerCase()}</p>
        </TooltipContent>
      </Tooltip>
    );
  }

  if (action.type === AttachmentActionType.VIEW) {
    return (
      <Tooltip delayDuration={0}>
        <TooltipTrigger asChild>
          <a
            href={media.url}
            target="_blank"
            aria-label="View message's attachment"
            className={className}
          >
            <IoEyeOutline className="size-4" />
            View
          </a>
        </TooltipTrigger>

        <TooltipContent sideOffset={8} side={side} className="px-2">
          <p>View {media.mediaType.toLowerCase()}</p>
        </TooltipContent>
      </Tooltip>
    );
  }

  console.error("Unknown attachment action type", action.type);

  return null;
}

function AttachmentActions({ className, actions, media }: Props) {
  if (actions.length === 0) return null;

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className={cn(
            "p-1 border rounded-md flex items-center gap-1",
            "hover:bg-interactive-secondary-hover active:bg-interactive-secondary-active",
            className
          )}
        >
          <MoreHorizontal className="size-4" />
        </button>
      </PopoverTrigger>

      <PopoverContent
        className="p-1 rounded-xl flex flex-col w-max"
        align="end"
      >
        {actions.map((action) => (
          <AttachmentAction key={action.type} action={action} media={media} />
        ))}
      </PopoverContent>
    </Popover>
  );
}

export default AttachmentActions;
