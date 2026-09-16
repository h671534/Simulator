import Video from "@/components/ui/Video";
import GetBot from "@/lib/types/app.types";
import AttachmentActions from "../../shared/AttachmentActions";

interface Props {
  media: GetBot.Media;
  onQuote(): void;
  onDownload(): void;
}

function VideoAttachment({ media, onDownload, onQuote }: Props) {
  return (
    <div className="relative group/video flex flex-col gap-2 truncate mb-2">
      <Video name={media.name} src={media.url} size={media.size} />
      <AttachmentActions
        onDownload={onDownload}
        onQuote={onQuote}
        type="video"
        className="opacity-0 group-hover/video:opacity-100"
      />
    </div>
  );
}

export default VideoAttachment;
