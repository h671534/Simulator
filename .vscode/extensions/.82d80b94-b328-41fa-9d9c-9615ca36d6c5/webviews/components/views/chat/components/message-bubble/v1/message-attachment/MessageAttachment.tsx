import { attachmentIconMap } from "@/lib/constants";
import { useToastStore } from "@/lib/store/toastStore";
import GetBot from "@/lib/types/app.types";
import { saveFile } from "@/lib/utils/file";
import {
  AudioType,
  audioTypes,
  DocType,
  docTypes,
} from "@/lib/utils/fileValidation";
import { useMemo } from "react";
import { CgAttachment } from "react-icons/cg";
import AudioAttachment from "./AudioAttachment";
import DocumentAttachment from "./DocumentAttachment";
import VideoAttachment from "./VideoAttachment";

interface Props {
  attachmentUrl: string;
  attachment: Required<GetBot.MessageMeta>["chatDocument"];
}

function MessageAttachment({ attachment, attachmentUrl }: Props) {
  const attachmentType = useMemo(() => {
    if (docTypes.includes(attachment.type as DocType))
      return GetBot.MediaTypes.DOCUMENT;

    if (audioTypes.includes(attachment.type as AudioType))
      return GetBot.MediaTypes.AUDIO;

    return GetBot.MediaTypes.VIDEO;
  }, [attachment]);

  const toastSuccess = useToastStore((state) => state.success);
  const toastError = useToastStore((state) => state.error);

  async function onDownload() {
    try {
      await saveFile({
        name: attachment.name,
        url: attachmentUrl,
      });

      toastSuccess({ message: "Downloaded" });
    } catch (error: any) {
      toastError({ message: "Failed to download" });
    }
  }

  if (attachmentType === GetBot.MediaTypes.DOCUMENT) {
    const type = attachment.type as DocType;
    const Icon =
      type in attachmentIconMap
        ? attachmentIconMap[type as DocType]
        : CgAttachment;
    return (
      <DocumentAttachment
        icon={<Icon className="size-8 shrink-0" />}
        name={attachment.name}
        type={type}
        url={attachmentUrl}
        onDownload={onDownload}
      />
    );
  }

  if (attachmentType === GetBot.MediaTypes.AUDIO) {
    return (
      <AudioAttachment
        name={attachment.name}
        url={attachmentUrl}
        size={attachment.size}
        onDownload={onDownload}
      />
    );
  }

  if (attachmentType === GetBot.MediaTypes.VIDEO) {
    return (
      <VideoAttachment
        name={attachment.name}
        url={attachmentUrl}
        size={attachment.size}
        onDownload={onDownload}
      />
    );
  }

  return null;
}

export default MessageAttachment;
