import ViewableImage from "@/components/ui/ViewableImage";
import { quotaHeaderMap, quotaIconMap } from "@/core/data/models";
import Markdown from "@/features/shared/components/markdown/Markdown";
import { useChatStore } from "@/lib/store/chat/useChatStore";
import GetBot, { OpenAIModels } from "@/lib/types/app.types";
import cn from "@/lib/utils/clsx";
import { isURLImage } from "@/lib/utils/fileValidation";
import { getJSON } from "@/lib/utils/getJSON";
import MediaAttachment from "@/widgets/media-attachment/ui/media-attachment";
import { useMemo } from "react";
import CompareAnswer from "../shared/CompareAnswer";
import ComposedFiles from "../shared/ComposedFiles";
import CopyAction from "../shared/CopyAction";
import MessageContainer from "../shared/MessageContainer";
import MessageDate from "../shared/MessageDate";
import PromptLibraryDisplay from "../shared/PromptLibraryDisplay";
import PromptTitle from "../shared/PromptTitle";
import ReferencedFiles from "../shared/ReferencedFiles";
import ReferredMessage from "../shared/ReferredMessage";
import MessageAttachment from "./message-attachment/MessageAttachment";

interface Props {
  msg: GetBot.Message;
  model: OpenAIModels;
}

function MessageV1({ msg, model }: Props) {
  const isLoading = useChatStore((state) => state.isStreaming);

  const meta = useMemo(() => {
    if (msg.role_type !== "USER") return null;
    if (!msg.meta) return null;

    const meta = getJSON(msg.meta) as GetBot.MessageMeta;
    if (!meta) return null;

    return meta;
  }, [msg.id]);

  function getActualPrompt() {
    if (!meta) return msg.prompt;
    if (!meta.userPromptIndex) return msg.prompt;

    return msg.prompt.substring(
      meta.userPromptIndex.start,
      meta.userPromptIndex.end ?? undefined
    );
  }

  function getAttachment() {
    if (!meta) return null;
    return meta.chatDocument ?? null;
  }

  const messagePrompt = getActualPrompt();
  const attachment = getAttachment();

  const isMediaUrlImg = useMemo(() => {
    if (!msg.media_url) return false;
    return isURLImage(msg.media_url);
  }, [msg.media_url]);

  const mediaGallery = useMemo(() => {
    if (msg.media_gallery)
      return msg.media_gallery.sort((a, b) =>
        a.mediaType.localeCompare(b.mediaType)
      );
    if (msg.media) return [msg.media];
    return [];
  }, [msg.media_gallery, msg.media]);

  return (
    <div
      className={cn(
        "flex flex-col items-start gap-4 relative w-full",
        msg.role_type === "USER" && "items-end"
      )}
    >
      {msg.role_type === "BOT" && (
        <div className="flex items-center gap-2">
          <img
            src={quotaIconMap[model]}
            alt=""
            width={20}
            height={20}
            className="rounded-full"
          />
          <p className="font-medium text-sm text-text-primary">
            {quotaHeaderMap[model]}
          </p>
        </div>
      )}
      {isMediaUrlImg && (
        <div className="relative group max-w-full mb-2 cursor-pointer">
          <ViewableImage
            src={msg.media_url as string}
            width={120}
            height={120}
            className="object-contain rounded-lg shadow"
          />
        </div>
      )}
      {attachment && (
        <MessageAttachment
          attachmentUrl={msg.media_url as string}
          attachment={attachment}
        />
      )}
      <MessageContainer msg={msg}>
        <PromptLibraryDisplay msg={msg} />
        <ReferredMessage msg={msg} />
        <ComposedFiles meta={meta} />
        {messagePrompt && (
          <div
            className={cn(
              "text-sm [&_pre]:w-full",
              msg.media_url ? "block" : "flex flex-col items-start gap-4"
            )}
          >
            <Markdown text={messagePrompt} />
          </div>
        )}

        {/* <span className="h-px w-full bg-input-border" /> */}

        <div className="flex items-center flex-wrap gap-2">
          <ReferencedFiles meta={meta} />
          <MessageDate date={msg.created_at} />
        </div>
      </MessageContainer>

      <div
        className={cn(
          "flex items-center gap-1",
          msg.role_type === "USER" && "justify-end"
        )}
      >
        <CopyAction prompt={messagePrompt} />
        {messagePrompt && <PromptTitle message={msg} prompt={messagePrompt} />}
        <CompareAnswer message={msg} model={model} isLoading={isLoading} />
      </div>
    </div>
  );
}

export default MessageV1;
