import { useHistory } from "@/lib/store/conversationHistory/historyPaginationStore";
import useRouterStore from "@/lib/store/routerStore";
import useHistoryBar from "@/lib/store/sidebar/historyBarStore";
import { ChevronRight } from "lucide-react";
import { CSSProperties, useMemo } from "react";

function RecentChats() {
  const chats = useHistory((state) => state.history.chats);
  const isLoading = useHistory((state) => state.isLoading);
  const offset = useHistory((state) => state.offset);

  const recentChats = useMemo(() => chats.slice(0, 5), [chats]);
  const hasRecentChats = recentChats.length > 0;

  const setView = useRouterStore((state) => state.setView);
  const openHistoryBar = useHistoryBar((state) => state.onOpen);

  const isInitialLoading = isLoading && offset === 0;
  const shouldRenderSection = isInitialLoading || hasRecentChats;

  if (!shouldRenderSection) return null;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-base font-semibold text-text-primary">
          Recent Sessions
        </p>

        <button
          onClick={openHistoryBar}
          className="flex items-center gap-1 text-sm text-text-muted hover:text-text-primary transition-colors"
        >
          More <ChevronRight className="size-3.5" />
        </button>
      </div>

      {isInitialLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="skeleton h-12"
              style={
                {
                  "--sk-border-radius": "0.5rem",
                  "--sk-duration": "1.5s",
                  "--sk-delay": `${index * 50}ms`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      ) : (
        <div
          role="menu"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
        >
          {recentChats.map((item) => (
            <div
              key={item.id}
              role="menuitem"
              tabIndex={0}
              onClick={() => setView("chatView", { chatId: item.id })}
              className="group p-3 rounded-lg cursor-pointer duration-100 bg-surface-secondary hover:bg-interactive-secondary-hover
              active:bg-interactive-secondary-active"
            >
              <p className="truncate text-text-primary text-sm font-medium">
                {item.title}
              </p>
              <p className="truncate text-text-muted text-sm mt-1">
                {item.last_message.prompt}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RecentChats;
