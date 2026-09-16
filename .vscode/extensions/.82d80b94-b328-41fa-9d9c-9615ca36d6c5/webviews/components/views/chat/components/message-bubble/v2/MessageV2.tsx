import { quotaHeaderMap, quotaIconMap } from "@/core/data/models";
import Markdown from "@/features/shared/components/markdown/Markdown";
import { useChatStore } from "@/lib/store/chat/useChatStore";
import GetBot, { OpenAIModels } from "@/lib/types/app.types";
import { EnrichedMessage } from "@/lib/types/ui.types";
import cn from "@/lib/utils/clsx";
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
import ThinkingProcess from "../shared/ThinkingProcess";
import MessageError from "../shared/message-error/MessageError";

interface Props {
  msg: EnrichedMessage;
  model: OpenAIModels;
}

function MessageV2({ msg, model }: Props) {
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
      meta.userPromptIndex.end ?? undefined,
    );
  }

  const messageContent = getActualPrompt();

  const mediaGallery = useMemo(() => {
    if (msg.media_gallery)
      return msg.media_gallery.sort((a, b) =>
        a.mediaType.localeCompare(b.mediaType),
      );
    if (msg.media) return [msg.media];
    return [];
  }, [msg.media_gallery, msg.media]);

  return (
    <div
      className={cn(
        "flex flex-col items-start gap-4 relative w-full",
        msg.role_type === "USER" && "items-end",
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
      {msg.role_type === "BOT" && (
        <ThinkingProcess model={model} message={msg} />
      )}
      {mediaGallery.length > 0 ? (
        <div
          className={cn(
            "flex flex-col gap-2",
            msg.role_type === "USER" && "items-end",
          )}
        >
          {mediaGallery.map((m) => (
            <MediaAttachment key={m.id} media={m} isReadOnly />
          ))}
        </div>
      ) : null}
      <MessageContainer msg={msg}>
        <PromptLibraryDisplay msg={msg} />
        <ReferredMessage msg={msg} />
        <ComposedFiles meta={meta} />
        {(msg.error || messageContent) && (
          <div
            className={cn(
              "text-sm [&_pre]:w-full",
              msg.media_url ? "block" : "flex flex-col items-start gap-4",
            )}
          >
            {msg.error ? (
              <MessageError error={msg.error} />
            ) : (
              <Markdown text={messageContent} />
            )}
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
          msg.role_type === "USER" && "justify-end",
        )}
      >
        <CopyAction prompt={messageContent} />
        {messageContent && (
          <PromptTitle message={msg} prompt={messageContent} />
        )}
        <CompareAnswer message={msg} model={model} isLoading={isLoading} />
      </div>
    </div>
  );
}

export default MessageV2;
