import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import { X } from "lucide-react";

function MessageInputPromptTitle() {
  const setChatSettings = useChatSettings((state) => state.setChatSettings);
  const messageTitle = useChatSettings((state) => state.messageTitle);

  function onClose() {
    setChatSettings({ messageTitle: null });
  }

  if (!messageTitle) return null;

  return (
    <div className="w-max max-w-[min(400px,100%)] flex items-center gap-2">
      <div
        className="py-1 px-2 select-none duration-100 border border-border-primary
          text-text-muted overflow-hidden rounded-lg bg-input-backgroundSecondary group-focus-within:!bg-surface-primary"
      >
        <p className="text-ellipsis text-xs line-clamp-2">
          {messageTitle.prompt}
        </p>
      </div>

      <button
        className="p-1 rounded-full bg-[hsl(0,0,5%)] text-gray-50 h-max
hover:bg-[hsl(0,0,15%)] cursor-pointer"
        onClick={onClose}
      >
        <X className="size-4" />
      </button>
    </div>
  );
}

export default MessageInputPromptTitle;
