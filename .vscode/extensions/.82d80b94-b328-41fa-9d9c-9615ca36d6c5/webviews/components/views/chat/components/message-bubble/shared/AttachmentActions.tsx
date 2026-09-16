import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import cn from "@/lib/utils/clsx";
import { Download } from "lucide-react";
import { RiDoubleQuotesR } from "react-icons/ri";

interface Props {
  className?: string;
  type: "audio" | "video" | "document";
  onDownload?: () => void;
  onQuote?: () => void;
}

function AttachmentActions({ className, type, onDownload, onQuote }: Props) {
  return (
    <div
      className={cn(
        "bg-white absolute right-1 top-1 p-1 border border-muted rounded-lg flex items-center gap-1",
        className
      )}
    >
      {onDownload && (
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>
            <button
              onClick={onDownload}
              className="p-1.5 rounded-md hover:bg-gray-100"
            >
              <Download className="size-4" />
            </button>
          </TooltipTrigger>
          <TooltipContent sideOffset={8} className="px-2">
            <p>Download the {type}</p>
          </TooltipContent>
        </Tooltip>
      )}

      {onQuote && (
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>
            <button
              onClick={onQuote}
              className="p-1.5 rounded-md hover:bg-gray-100"
            >
              <RiDoubleQuotesR className="size-4" />
            </button>
          </TooltipTrigger>

          <TooltipContent sideOffset={8} className="px-2">
            <p>Quote the {type}</p>
          </TooltipContent>
        </Tooltip>
      )}
    </div>
  );
}

export default AttachmentActions;
