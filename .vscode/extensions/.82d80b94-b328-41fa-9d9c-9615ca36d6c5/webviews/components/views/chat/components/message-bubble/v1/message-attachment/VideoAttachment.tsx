import Video from "@/components/ui/Video";
import AttachmentActions from "../../shared/AttachmentActions";

interface Props {
  name: string;
  url: string;
  size: number;
  onDownload(): void;
}

function VideoAttachment({ name, size, url, onDownload }: Props) {
  return (
    <div className="relative group/video flex flex-col gap-2 truncate mb-2">
      <Video name={name} src={url} size={size} />
      <AttachmentActions
        onDownload={onDownload}
        type="video"
        className="opacity-0 group-hover/video:opacity-100"
      />
    </div>
  );
}

export default VideoAttachment;
