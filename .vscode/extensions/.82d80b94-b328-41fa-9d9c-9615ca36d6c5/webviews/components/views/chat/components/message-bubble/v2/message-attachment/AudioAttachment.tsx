import Audio from "@/components/ui/Audio";
import GetBot from "@/lib/types/app.types";
import AttachmentActions from "../../shared/AttachmentActions";

interface Props {
  media: GetBot.Media;
  onDownload(): void;
  onQuote(): void;
}

function AudioAttachment({ media, onQuote, onDownload }: Props) {
  return (
    <div className="group/audio relative flex flex-col gap-2 truncate mb-4">
      <Audio src={media.url} size={media.size} name={media.name} />

      <AttachmentActions
        type="audio"
        onDownload={onDownload}
        onQuote={onQuote}
        className="opacity-0 group-hover/audio:opacity-100"
      />
    </div>
  );
}

export default AudioAttachment;
