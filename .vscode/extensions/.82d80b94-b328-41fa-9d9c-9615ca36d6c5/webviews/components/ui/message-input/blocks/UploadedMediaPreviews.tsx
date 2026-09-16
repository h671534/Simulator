import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import { MultipleMediaRenderer } from "@/widgets/media-attachment/ui";

interface Props {
  onMessage: (message: string) => void;
}

function UploadedMediaPreviews({ onMessage }: Props) {
  const { uploadedMedia } = useChatSettings();

  if (uploadedMedia.length === 0) return null;

  return <MultipleMediaRenderer onMessage={onMessage} />;
}

export default UploadedMediaPreviews;
