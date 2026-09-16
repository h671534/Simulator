import { attachmentLabelMap } from "@/lib/constants";
import GetBot from "@/lib/types/app.types";
import cn from "@/lib/utils/clsx";
import { DocType } from "@/lib/utils/fileValidation";
import { TextAlignJustifyIcon } from "@radix-ui/react-icons";
import { File, TextIcon } from "lucide-react";
import { IAttachmentAction, MediaStatus } from "../types";
import AttachmentActions from "./attachment-actions";
import UploadPlaceholder from "./upload-placeholder";

interface DocumentIconRendererProps {
  mimeType: DocType;
}

function DocumentIconRenderer({ mimeType }: DocumentIconRendererProps) {
  const type = mimeType as unknown as DocType;

  const className = "grid place-items-center rounded-lg size-10 shrink-0";
  const iconClassName = "size-5";

  if (type === "application/pdf") {
    return (
      <div className={cn(className, "bg-red-500 text-white")}>
        <File className={iconClassName} />
      </div>
    );
  }

  if (
    type === "application/msword" ||
    type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    return (
      <div className={cn(className, "bg-blue-500 text-white")}>
        <TextIcon className={iconClassName} />
      </div>
    );
  }

  if (type === "application/json") {
    return (
      <div className={cn(className, "bg-yellow-500 text-white")}>
        <TextIcon className={iconClassName} />
      </div>
    );
  }

  if (type === "text/csv" || type === "application/vnd.ms-excel") {
    return (
      <div className={cn(className, "bg-green-500 text-white")}>
        <TextIcon className={iconClassName} />
      </div>
    );
  }

  return (
    <div className={cn(className, "bg-gray-100 text-black/80")}>
      <TextAlignJustifyIcon className={iconClassName} />
    </div>
  );
}

interface Props {
  media: GetBot.Media;
  uploadStatus?: MediaStatus;
  className?: string;
  extra?: React.ReactNode;
  actions?: IAttachmentAction[];
}

function DocumentAttachment({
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
        "relative group/document border border-border-primary p-2 rounded-xl flex gap-3 h-max w-max max-w-[min(300px,100%)]",
        className
      )}
    >
      <DocumentIconRenderer mimeType={media.mimeType as DocType} />
      <UploadPlaceholder visible={isUploading} />
      <div className="flex flex-col truncate w-full">
        <div className="flex items-center justify-between gap-4 w-full">
          <p className="font-medium text-sm truncate">{media.name}</p>

          <AttachmentActions
            actions={actions}
            media={media}
            className="absolute top-1 right-1 opacity-0 group-hover/document:opacity-100"
          />
        </div>
        <p className="text-xs text-gray-500">
          {attachmentLabelMap[media.mimeType as DocType] ?? "Document"}
        </p>
      </div>

      {extra}
    </div>
  );
}

export default DocumentAttachment;
