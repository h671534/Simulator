import Video from "@/components/ui/Video";
import GetBot from "@/lib/types/app.types";
import cn from "@/lib/utils/clsx";
import { Loader2 } from "lucide-react";
import { IAttachmentAction, MediaStatus } from "../types";
import AttachmentActions from "./attachment-actions";

interface Props {
  media: GetBot.Media;
  actions?: IAttachmentAction[];
  uploadStatus?: MediaStatus;
  extra?: React.ReactNode;
  className?: string;
  isOnChatBubble?: boolean;
}

function VideoAttachment({
  media,
  actions = [],
  extra,
  className,
  uploadStatus,
  isOnChatBubble = false,
}: Props) {
  const isUploading = uploadStatus === MediaStatus.UPLOADING;

  return (
    <div
      className={cn(
        "relative group/video flex flex-col gap-2 max-w-full",
        className
      )}
    >
      <Video
        name={media.name}
        src={media.url}
        size={media.size}
        videoClassName={isOnChatBubble ? "!max-h-[100px]" : undefined}
        renderExtra={() =>
          isUploading ? (
            <span className="inline-flex items-center gap-1 text-xs text-text-muted">
              Uploading.. <Loader2 className="size-3 animate-spin" />
            </span>
          ) : null
        }
      />
      <AttachmentActions
        actions={actions}
        media={media}
        className="ml-auto w-max opacity-0 group-hover/video:opacity-100"
      />
      {extra}
    </div>
  );
}

export default VideoAttachment;
