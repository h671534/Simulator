import Audio from "@/components/ui/Audio";
import AttachmentActions from "../../shared/AttachmentActions";

interface Props {
  name: string;
  url: string;
  size: number;
  onDownload(): void;
}

function AudioAttachment({ url, name, size, onDownload }: Props) {
  return (
    <div className="group/audio relative flex flex-col gap-2 truncate mb-4">
      <Audio name={name} src={url} size={size} />

      <AttachmentActions
        type="audio"
        onDownload={onDownload}
        className="opacity-0 group-hover/audio:opacity-100"
      />
    </div>
  );
}

export default AudioAttachment;
