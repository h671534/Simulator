import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import { X } from "lucide-react";
import { BsStars } from "react-icons/bs";

function MessageInputPromptItem() {
  const promptItem = useChatSettings((state) => state.promptItem);
  const setChatSettings = useChatSettings((state) => state.setChatSettings);

  if (!promptItem) return null;

  return (
    <div
      className="inline-flex items-center gap-1 relative text-text-primary bg-surface-primary py-0.5 px-1 
      rounded hover:bg-interactive-secondary-hover select-none group/item border border-border-primary w-max"
    >
      <BsStars className="size-3" />
      <span className="text-xs font-medium">{promptItem.name}</span>
      <button
        className="text-text-error rounded-full"
        onClick={() => setChatSettings({ promptItem: null })}
      >
        <X className="size-3" />
      </button>
    </div>
  );
}

export default MessageInputPromptItem;
