import cn from "@/lib/utils/clsx";
import GetBot from "@/lib/types/app.types";
import { MediaStatus } from "../types";
import { IAttachmentAction } from "../types";
import AttachmentActions from "./attachment-actions";
import UploadPlaceholder from "./upload-placeholder";
import ViewableImage from "@/components/ui/ViewableImage";

interface Props {
  media: GetBot.Media;
  uploadStatus?: MediaStatus;
  className?: string;
  extra?: React.ReactNode;
  actions?: IAttachmentAction[];
}

function ImageAttachment({
  media,
  actions = [],
  extra,
  className,
  uploadStatus,
}: Props) {
  const isUploading = uploadStatus === MediaStatus.UPLOADING;

  return (
    <div
      className={cn(
        "relative group/image max-w-full w-max cursor-pointer",
        className
      )}
    >
      <ViewableImage
        src={media.url}
        width={64}
        height={64}
        className="object-contain rounded-lg shadow"
      />
      <UploadPlaceholder visible={isUploading} />
      <AttachmentActions
        actions={actions}
        media={media}
        className="absolute top-1 right-1 opacity-0 group-hover/image:opacity-100"
      />
      {extra}
    </div>
  );
}

export default ImageAttachment;
