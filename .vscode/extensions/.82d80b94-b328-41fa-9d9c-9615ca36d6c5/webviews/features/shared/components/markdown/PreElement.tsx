import CopyAction from "@/components/views/chat/components/message-bubble/shared/CopyAction";
import MessageAction from "@/components/views/chat/components/message-bubble/shared/MessageAction";
import { useChatStore } from "@/lib/store/chat/useChatStore";
import cn from "@/lib/utils/clsx";
import { PropsWithChildren, useEffect, useRef, useState } from "react";
import { BsArrowsCollapse, BsArrowsExpand } from "react-icons/bs";

// Constants
const MAX_HEIGHT = 200;

interface Props {
  prompt: string;
  lang: string;
}

function PreElement({ prompt, children, lang }: PropsWithChildren<Props>) {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [canCollapse, setCanCollapse] = useState(false);

  const codeBlockRef = useRef<HTMLDivElement>(null);

  // AI response loading state
  const isLoading = useChatStore((state) => state.isStreaming);

  const handleExpand = () => setIsCollapsed(false);
  const handleCollapse = () => setIsCollapsed(true);

  useEffect(() => {
    // Check if code block is tall enough to be collapsible

    if (isLoading || !codeBlockRef.current) return;

    const isContentTall = codeBlockRef.current.scrollHeight > MAX_HEIGHT;
    setCanCollapse(isContentTall);
  }, [isLoading]);

  return (
    <div className="relative group overflow-hidden rounded-lg">
      {/* Header */}
      <div className="flex items-center justify-between bg-surface-tertiary px-3 py-1">
        <span className="font-mono text-[13px] text-text-muted">{lang}</span>

        <div className="flex items-center gap-1">
          {!isCollapsed && (
            <MessageAction onClick={handleCollapse} title="Collapse">
              <BsArrowsCollapse className="size-4" />
            </MessageAction>
          )}
          <CopyAction prompt={prompt} />
        </div>
      </div>

      {/* Code Block */}
      <div
        ref={codeBlockRef}
        className={cn(
          "overflow-x-auto text-sm",
          "[&>pre]:scrollbar [&>pre]:!bg-surface-secondary [&>pre]:scrollbar-thumb-scrollbar-thumb [&>pre]:scrollbar-h-2",
          canCollapse &&
            isCollapsed &&
            "cursor-pointer overflow-hidden max-h-[110px]"
        )}
        style={{
          mask:
            canCollapse && isCollapsed
              ? "linear-gradient(to bottom, var(--surface-secondary), transparent)"
              : undefined,
        }}
      >
        {children}
      </div>

      {/* Expand Button Overlay */}
      {canCollapse && isCollapsed && (
        <div
          onClick={handleExpand}
          className="absolute left-0 top-8 w-full h-full flex items-center justify-center
            pointer-events-none z-50 opacity-0 duration-200 group-hover:pointer-events-auto group-hover:opacity-100
          "
        >
          <div className="absolute inset-0 bg-surface-secondary opacity-50" />
          <button
            className="
              flex items-center gap-2 px-5 py-2 rounded-full text-text-muted text-xs font-medium z-50
              bg-surface-secondary ring-surface-secondary duration-100 hover:ring-1 font-sans"
          >
            <BsArrowsExpand className="size-3.5" />
            <span>Click to expand</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default PreElement;
