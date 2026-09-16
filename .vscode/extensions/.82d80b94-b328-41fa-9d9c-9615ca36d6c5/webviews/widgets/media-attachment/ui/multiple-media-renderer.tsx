import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { getQuickPromptsForMediaTypes } from "@/lib/data/quickPrompts";
import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import GetBot from "@/lib/types/app.types";
import { MediaStatus } from "@/lib/types/media";
import cn from "@/lib/utils/clsx";
import AudioAttachment from "@/widgets/media-attachment/ui/audio-attachment";
import DocumentAttachment from "@/widgets/media-attachment/ui/document-attachment";
import ImageAttachment from "@/widgets/media-attachment/ui/image-attachment";
import VideoAttachment from "@/widgets/media-attachment/ui/video-attachment";
import { X, Zap } from "lucide-react";
import { useEffect, useMemo } from "react";
import { UploadingMedia } from "../types";

interface DeleteButtonProps {
  onDelete: () => void;
  className?: string;
}

function DeleteButton({ onDelete, className }: DeleteButtonProps) {
  return (
    <button
      onClick={onDelete}
      className={cn(
        "absolute -top-1 -right-1 size-5 bg-black/80 text-white rounded-full transition-opacity flex items-center justify-center",
        "opacity-0",
        className
      )}
    >
      <X className="size-3" />
    </button>
  );
}

interface UploadedMediaProps {
  media: UploadingMedia;
  removeUploadedMedia: (id: string) => void;
}

function UploadedMedia({ media, removeUploadedMedia }: UploadedMediaProps) {
  const className = "shrink-0";

  if (media.mediaType === GetBot.MediaTypes.IMAGE) {
    return (
      <ImageAttachment
        media={media}
        uploadStatus={media.status}
        className={cn("group/image", className)}
        extra={
          <DeleteButton
            onDelete={() => removeUploadedMedia(media.id)}
            className="group-hover/image:opacity-100"
          />
        }
      />
    );
  }

  if (media.mediaType === GetBot.MediaTypes.DOCUMENT) {
    return (
      <DocumentAttachment
        media={media}
        uploadStatus={media.status}
        className={cn("group/document", className)}
        extra={
          <DeleteButton
            onDelete={() => removeUploadedMedia(media.id)}
            className="group-hover/document:opacity-100"
          />
        }
      />
    );
  }

  if (media.mediaType === GetBot.MediaTypes.AUDIO) {
    return (
      <AudioAttachment
        media={media}
        uploadStatus={media.status}
        className={cn("group/audio", className)}
        extra={
          <DeleteButton
            onDelete={() => removeUploadedMedia(media.id)}
            className="group-hover/audio:opacity-100"
          />
        }
      />
    );
  }

  if (media.mediaType === GetBot.MediaTypes.VIDEO) {
    return (
      <VideoAttachment
        isOnChatBubble={true}
        media={media}
        uploadStatus={media.status}
        className={cn("group/video", className)}
        extra={
          <DeleteButton
            onDelete={() => removeUploadedMedia(media.id)}
            className="group-hover/video:opacity-100"
          />
        }
      />
    );
  }

  return null;
}

interface Props {
  onMessage: (message: string) => void;
}

export function MultipleMediaRenderer({ onMessage }: Props) {
  const {
    uploadedMedia,
    attachmentPromptItem,
    removeUploadedMedia,
    setChatSettings,
  } = useChatSettings();

  const groupedMedia = uploadedMedia.reduce((acc, media) => {
    if (!acc[media.mediaType]) {
      acc[media.mediaType] = [];
    }
    acc[media.mediaType].push(media);
    return acc;
  }, {} as Record<GetBot.MediaTypes, typeof uploadedMedia>);

  const completedMedia = uploadedMedia.filter(
    (m) => m.status === MediaStatus.COMPLETED
  );

  const relevantPrompts = useMemo(() => {
    const mediaTypes = Array.from(
      new Set(completedMedia.map((m) => m.mediaType))
    );
    return getQuickPromptsForMediaTypes(mediaTypes);
  }, [completedMedia]);

  function handleQuickPrompt(promptId: string, name: string, prompt: string) {
    console.log("🎯 Quick prompt clicked:", {
      promptId,
      name,
      uploadedMediaCount: uploadedMedia.length,
      completedMediaCount: completedMedia.length,
    });

    // Guard: Don't allow quick prompt if no completed media
    if (completedMedia.length === 0) {
      console.warn("⚠️ No completed media to attach!");
      return;
    }

    // Guard: Don't allow if already processing a quick prompt
    if (attachmentPromptItem) {
      console.warn("⚠️ Already processing a quick prompt!");
      return;
    }

    setChatSettings({
      attachmentPromptItem: {
        name,
        id: promptId,
        prompt,
      },
    });
  }

  useEffect(() => {
    if (attachmentPromptItem) {
      console.log(
        "🎯 Triggering onMessage from attachmentPromptItem:",
        attachmentPromptItem
      );
      // Hide the prompt details in meta by setting userPromptIndex to hide it
      onMessage("");
    }
  }, [attachmentPromptItem]);

  if (uploadedMedia.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      {Object.entries(groupedMedia).map(([mediaType, mediaList]) => {
        if (!mediaList || mediaList.length === 0) return null;

        return (
          <div
            key={mediaType}
            className="flex items-center gap-2 overflow-x-auto scrollbar-none pt-2 -mt-2
          border-b border-border-muted pb-3"
          >
            {mediaList.map((media) => (
              <UploadedMedia
                key={media.id}
                media={media}
                removeUploadedMedia={removeUploadedMedia}
              />
            ))}
          </div>
        );
      })}

      {relevantPrompts.length > 0 &&
        completedMedia.length > 0 &&
        !attachmentPromptItem && (
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="text-xs w-max h-8 border-border-muted"
              >
                <Zap className="!size-3.5 shrink-0" /> Quick Prompts
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-max p-1 max-w-[240px]">
              <div className="flex flex-col">
                {relevantPrompts.map((prompt) => {
                  const Icon = prompt.icon;
                  return (
                    <button
                      key={prompt.id}
                      className="text-sm font-medium cursor-pointer h-9 px-4 flex items-center gap-2 
                      hover:bg-interactive-secondary-hover rounded-xl"
                      onClick={() =>
                        handleQuickPrompt(prompt.id, prompt.name, prompt.prompt)
                      }
                    >
                      <Icon className="size-3.5 shrink-0" />
                      {prompt.name}
                    </button>
                  );
                })}
              </div>
            </PopoverContent>
          </Popover>
        )}
    </div>
  );
}
