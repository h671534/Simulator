import Audio from "@/components/ui/Audio";
import cn from "@/lib/utils/clsx";
import { IAttachmentAction, MediaStatus } from "../types";
import AttachmentActions from "./attachment-actions";
import UploadPlaceholder from "./upload-placeholder";
import GetBot from "@/lib/types/app.types";

interface Props {
  media: GetBot.Media;
  actions?: IAttachmentAction[];
  uploadStatus?: MediaStatus;
  actionsClassName?: string;
  extra?: React.ReactNode;
  className?: string;
}

function AudioAttachment({
  media,
  actions = [],
  actionsClassName,
  extra,
  uploadStatus,
}: Props) {
  const isUploading = uploadStatus === MediaStatus.UPLOADING;

  return (
    <div
      className={cn(
        "group/audio relative flex flex-col gap-2 truncate max-w-full w-max",
        actionsClassName
      )}
    >
      <Audio src={media.url} size={media.size} name={media.name} />
      <UploadPlaceholder visible={isUploading} />
      {actions.length > 0 && (
        <AttachmentActions
          actions={actions}
          media={media}
          className={actionsClassName}
        />
      )}
      {extra}
    </div>
  );
}

export default AudioAttachment;
