import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { supportedModels } from "@/core/data/models";
import { DEFAULT_AI_MODEL, STORAGE_KEYS } from "@/lib/constants";
import { LegacyModels, OpenAIModels } from "@/lib/types";
import cn from "@/lib/utils/clsx";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

type Model = Exclude<OpenAIModels, LegacyModels>;

function DefaultModelSelection() {
  const [isOpen, setIsOpen] = useState(false);

  const [defaultModel, setDefaultModel] = useState<Model>(() => {
    const model = localStorage.getItem(STORAGE_KEYS.DEFAULT_MODEL);
    if (!model) return DEFAULT_AI_MODEL;
    return model as Model;
  });

  // const setModel = useChatSettings((state) => state.setModel);

  function onSelect(model: Model) {
    // setModel(model);
    setIsOpen(false);

    setDefaultModel(model);
    localStorage.setItem(STORAGE_KEYS.DEFAULT_MODEL, model);
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-text-primary font-medium text-sm">Default model</p>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger
          className="w-full flex items-center justify-between border border-border-primary p-2 rounded-md
        hover:bg-interactive-secondary-hover active:opacity-90"
        >
          {defaultModel}
          <ChevronDown className="size-4" />
        </PopoverTrigger>

        <PopoverContent
          className="max-w-[180px] p-0 overflow-clip"
          side="top"
          align="start"
        >
          <ul className="flex flex-col gap-1 p-2 max-h-72 overflow-y-auto thin-scrollbar">
            {supportedModels.map((model) => {
              const selected = model.model === defaultModel;

              return (
                <li key={model.model}>
                  <button
                    className={cn(
                      "w-full text-left text-sm text-text-primary p-2 rounded-md",
                      "hover:bg-interactive-secondary-hover active:opacity-90",
                      selected && "bg-interactive-secondary-active"
                    )}
                    onClick={() => onSelect(model.model)}
                  >
                    {model.model}
                  </button>
                </li>
              );
            })}
          </ul>
        </PopoverContent>
      </Popover>
    </div>
  );
}

export default DefaultModelSelection;
