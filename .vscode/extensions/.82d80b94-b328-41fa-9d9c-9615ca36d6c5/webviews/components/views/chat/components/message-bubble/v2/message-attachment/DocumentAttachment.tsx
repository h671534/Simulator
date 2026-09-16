import { attachmentLabelMap } from "@/lib/constants";
import { DocType } from "@/lib/utils/fileValidation";
import GetBot from "@/lib/types/app.types";
import AttachmentActions from "../../shared/AttachmentActions";

interface Props {
  media: GetBot.Media;
  onDownload(): void;
  onQuote(): void;
}

function DocumentAttachment({ media, onDownload, onQuote }: Props) {
  return (
    <div className="group/document relative flex flex-col gap-2 mb-4">
      <div className="bg-white p-2 rounded-lg flex gap-4 w-max max-w-[min(300px,100%)] border border-transparent hover:border-muted">
        <div className="flex flex-col gap-1 truncate w-full">
          <p className="font-medium text-gray-800 text-xs truncate">
            {media.name}
          </p>
          <p className="text-[10px] text-gray-600">
            {attachmentLabelMap[media.mimeType as DocType] ?? "Document"}
          </p>
        </div>
      </div>

      <AttachmentActions
        type="document"
        onDownload={onDownload}
        onQuote={onQuote}
        className="opacity-0 group-hover/document:opacity-100"
      />
    </div>
  );
}

export default DocumentAttachment;
