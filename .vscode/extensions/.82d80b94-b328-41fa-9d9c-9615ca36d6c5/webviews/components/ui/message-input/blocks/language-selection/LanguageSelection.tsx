import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import LanguageList from "./LanguageList";

function LanguageSelection() {
  const [isOpen, setIsOpen] = useState(false);

  const responseLanguage = useChatSettings((state) => state.responseLanguage);
  const setResponseLanguage = useChatSettings(
    (state) => state.setResponseLanguage
  );

  function onSelect(language: string) {
    setResponseLanguage(language);
    setIsOpen(false);
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-text-primary font-medium text-sm">Chat language</p>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger
          className="w-full flex items-center justify-between border border-border-primary p-2 rounded-md
      hover:bg-interactive-secondary-hover active:opacity-90"
        >
          {responseLanguage}
          <ChevronDown className="size-4" />
        </PopoverTrigger>

        <PopoverContent
          className="max-w-[200px] p-0 overflow-clip"
          side="top"
          align="start"
        >
          <LanguageList value={responseLanguage} onChange={onSelect} />
        </PopoverContent>
      </Popover>
    </div>
  );
}

export default LanguageSelection;
