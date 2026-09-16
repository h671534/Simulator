import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import { saveFile } from "@/lib/utils/file";
import GetBot from "@/lib/types/app.types";
import { toast } from "sonner";
import { AttachmentActionType } from "../types";
import AudioAttachment from "./audio-attachment";
import DocumentAttachment from "./document-attachment";
import ImageAttachment from "./image-attachment";
import VideoAttachment from "./video-attachment";

interface Props {
  media: GetBot.Media;
  isReadOnly?: boolean;
}

function MediaAttachment({ media, isReadOnly }: Props) {
  const addUploadedMedia = useChatSettings((state) => state.addUploadedMedia);

  const mediaType = media.mediaType;

  function onQuote() {
    addUploadedMedia(media);
  }

  async function onDownload() {
    try {
      await saveFile({
        name: media.name,
        url: media.url,
      });

      toast.success("Downloaded");
    } catch (error: any) {
      toast.error(error.message || "Failed to download");
    }
  }

  if (mediaType === GetBot.MediaTypes.IMAGE) {
    return (
      <ImageAttachment
        media={media}
        {...(!isReadOnly && {
          actions: [{ type: AttachmentActionType.QUOTE, onClick: onQuote }],
        })}
      />
    );
  }

  const actions = !isReadOnly
    ? [
        { type: AttachmentActionType.QUOTE, onClick: onQuote },
        { type: AttachmentActionType.DOWNLOAD, onClick: onDownload },
      ]
    : [];

  if (mediaType === GetBot.MediaTypes.DOCUMENT) {
    return <DocumentAttachment media={media} actions={actions} />;
  }

  if (mediaType === GetBot.MediaTypes.AUDIO) {
    return <AudioAttachment media={media} actions={actions} />;
  }

  if (mediaType === GetBot.MediaTypes.VIDEO) {
    return <VideoAttachment media={media} actions={actions} />;
  }

  console.error("Unknown media type", mediaType);

  return null;
}

export default MediaAttachment;
