import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  defaultModels,
  getModelsByMediaType,
  getModelsByPDF,
  groupModelsByType,
  hasPDFInMedia,
  quotaHeaderMap,
  supportedModels,
} from "@/core/data/models";
import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import { LegacyModels, OpenAIModels } from "@/lib/types/app.types";
import cn from "@/lib/utils/clsx";
import { ChevronDown } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import OpenAIModelItem from "./OpenAIModelItem";

function OpenAIModelSelection() {
  const [open, setOpen] = useState(false);

  const onClose = () => setOpen(false);

  const selectedModel = useChatSettings((state) => state.model);
  const uploadedMedia = useChatSettings((state) => state.uploadedMedia);
  const media = uploadedMedia.find((m) => m.status === "completed");
  const setChatSettings = useChatSettings((state) => state.setChatSettings);

  const selectModel = (model: Exclude<OpenAIModels, LegacyModels>) => {
    setChatSettings({ model });
  };

  function processModels() {
    if (!media) return supportedModels;

    const isPDFIncluded = hasPDFInMedia([media]);

    if (isPDFIncluded) return getModelsByPDF();

    return getModelsByMediaType(media.mediaType);
  }

  const groupedModels = useMemo(() => {
    const processedModels = processModels();
    return groupModelsByType(processedModels);
  }, [media]);

  useEffect(() => {
    const models = Object.values(groupedModels).flat();

    if (!models.some((m) => m.model === selectedModel) && media) {
      const defaultModel = defaultModels[media.mediaType];
      selectModel(defaultModel ?? models.at(0));
    }
  }, [groupedModels, selectedModel, media]);

  const handleOpenChange = (value: boolean) => setOpen(value);

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        className="shrink-0 rounded-md text-text-primary flex items-center justify-center gap-1 p-1 
          px-2 cursor-pointer border border-border-primary outline-none hover:bg-interactive-secondary-hover"
      >
        <span className="block text-[11px] font-semibold truncate">
          {quotaHeaderMap[selectedModel]}
        </span>
        <ChevronDown
          className={cn("size-3", open ? "rotate-180" : "rotate-0")}
        />
      </PopoverTrigger>

      <PopoverContent
        className="flex flex-col p-0 max-w-[200px] max-h-72 bg-surface-secondary overflow-clip"
        side="top"
        align="start"
      >
        <div className="flex flex-col px-2 py-3 w-full h-full overflow-y-auto thin-scrollbar">
          {groupedModels.basic.length > 0 && (
            <>
              <p className="text-[13px] tracking-wide font-semibold px-2 mb-2">
                Basic
              </p>
              <div className="flex flex-col gap-1 mb-3">
                {groupedModels.basic.map((item) => (
                  <OpenAIModelItem
                    key={item.model}
                    model={item.model}
                    description={item.description}
                    cost={item.cost}
                    isSelected={selectedModel === item.model}
                    onModelChange={selectModel}
                    onClose={onClose}
                  />
                ))}
              </div>
            </>
          )}

          {groupedModels.advanced.length > 0 && (
            <>
              <p className="text-[13px] tracking-wide font-semibold px-2 mb-2">
                Advanced
              </p>
              <div className="flex flex-col gap-1">
                {groupedModels.advanced.map((item) => (
                  <OpenAIModelItem
                    key={item.model}
                    model={item.model}
                    description={item.description}
                    cost={item.cost}
                    isSelected={selectedModel === item.model}
                    onModelChange={selectModel}
                    onClose={onClose}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default OpenAIModelSelection;
