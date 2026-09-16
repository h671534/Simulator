import Markdown from "@/features/shared/components/markdown/Markdown";
import { useChatStore } from "@/lib/store/chat/useChatStore";
import GetBot, { OpenAIModels } from "@/lib/types/app.types";
import cn from "@/lib/utils/clsx";
import { useEffect, useState } from "react";
import { HiOutlineLightBulb } from "react-icons/hi";

interface Props {
  model: OpenAIModels;
  message?: GetBot.Message;
  isStreaming?: boolean;
}

function ThinkingProcess({ message, isStreaming }: Props) {
  const [isExpanded, setIsExpanded] = useState(false);
  const currentThoughts = useChatStore((state) => state.currentThoughts);
  const chatIsStreaming = useChatStore((state) => state.isStreaming);
  const isThinkingComplete = useChatStore((state) => state.isThinkingComplete);

  const thinkingContent =
    message?.thoughts || (chatIsStreaming ? currentThoughts : "");
  const isCurrentlyStreaming =
    isStreaming || (chatIsStreaming && !message?.thoughts);

  const showThinking =
    (currentThoughts.length > 0 && chatIsStreaming) ||
    (isCurrentlyStreaming && !isThinkingComplete && thinkingContent.length > 0);

  useEffect(() => {
    if (showThinking && thinkingContent.trim().length > 0) {
      setIsExpanded(true);
    }
  }, [showThinking, thinkingContent]);

  const toggleExpanded = () => setIsExpanded(!isExpanded);

  if (!thinkingContent.trim().length) return null;

  return (
    <div className="flex mt-4 flex-col">
      <button
        onClick={toggleExpanded}
        className={cn(
          "w-full flex items-center justify-between h-10 px-3 hover:bg-interactive-secondary-hover active:opacity-80 rounded-full transition-colors",
          isExpanded && "bg-interactive-secondary-hover"
        )}
      >
        <div className="flex items-center gap-1.5 text-text-muted">
          <HiOutlineLightBulb className="size-4" />

          <span className="text-sm font-medium">
            {showThinking ? "Thinking..." : "AI Thought Process"}
          </span>
          {showThinking && (
            <div className="flex gap-0.5">
              <div className="w-1 h-1 bg-text-muted rounded-full animate-pulse" />
              <div
                className="w-1 h-1 bg-text-muted rounded-full animate-pulse delay-75"
                style={{ animationDelay: "75ms" }}
              />
              <div
                className="w-1 h-1 bg-text-muted rounded-full animate-pulse delay-150"
                style={{ animationDelay: "150ms" }}
              />
            </div>
          )}
        </div>
        <svg
          className={cn(
            "w-4 h-4 text-text-muted transition-transform",
            isExpanded && "rotate-180"
          )}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      <div
        className={cn(
          "overflow-hidden transition-all duration-200 ease-in-out",
          isExpanded ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="p-2 px-3 mt-4 bg-surface-secondary rounded-xl">
          <div className="mt-1.5 text-xs text-text-primary">
            {thinkingContent ? (
              <div>
                <Markdown text={thinkingContent} />
                {showThinking && thinkingContent.length > 0 && (
                  <span className="inline-block w-1.5 h-3 bg-text-muted animate-pulse ml-0.5 align-text-bottom" />
                )}
              </div>
            ) : (
              <span className="text-text-muted">No thoughts available...</span>
            )}
          </div>
        </div>
      </div>

      <hr className="border-t border-border-muted shrink-0 w-full rounded-full mt-4 mb-3" />
    </div>
  );
}

export default ThinkingProcess;
