import { quotaHeaderMap } from "@/core/data/models";
import useConversationsQuery from "@/hooks/query/useConversationsQuery";
import { useHistory } from "@/lib/store/conversationHistory/historyPaginationStore";
import { useSearchStore } from "@/lib/store/conversationHistory/searchStore";
import { History } from "lucide-react";
import { useDeferredValue, useEffect, useMemo } from "react";
import { AiOutlineLoading } from "react-icons/ai";
import ConversationList from "./ConversationList";
import HistoryContainer from "./HistoryContainer";
import HistoryLoading from "./HistoryLoading";
import NoFound from "./NoFound";

function ConversationHistory() {
  const {
    offset,
    limit,
    hasMore,
    setLoading: setHistoryLoading,
    editHistoryItem,
    deleteHistoryItem,
    addHistoryItems,
    updateOffset,
    history: { chats },
  } = useHistory();

  const { data, isLoading: isConversationLoading } = useConversationsQuery({
    type: "vscode",
    offset,
    limit,
  });

  function next() {
    if (isConversationLoading) return;
    if (!hasMore) return;
    updateOffset();
  }

  useEffect(() => {
    if (!data) return;
    addHistoryItems("chats", data);
  }, [data]);

  useEffect(() => {
    setHistoryLoading(isConversationLoading);
  }, [isConversationLoading]);

  function onOptimisticEdit(conId: string, title: string) {
    editHistoryItem("chats", {
      title,
      id: conId,
    });
  }

  function onOptimisticDelete(conId: string) {
    deleteHistoryItem("chats", conId);
  }

  function onSearch(search: string) {
    if (!search) return chats;

    const filtered = chats.filter(
      (con) =>
        new RegExp(search, "ig").test(con.title) ||
        new RegExp(search, "ig").test(quotaHeaderMap[con.model])
    );

    return filtered;
  }

  const search = useSearchStore((state) => state.search);
  const debouncedSearch = useDeferredValue(search);

  const filteredConversations = useMemo(() => {
    return onSearch(debouncedSearch);
  }, [debouncedSearch, chats]);

  const isLoading = isConversationLoading && chats.length === 0;

  const hasConversations = chats.length > 0;
  const hasFilteredConversations =
    (search && filteredConversations.length > 0) || !search;

  return (
    <HistoryContainer
      hasMore={hasMore}
      height={48}
      deps={[isLoading, chats.length]}
      next={next}
      loader={
        <div className="h-12 shrink-0 rounded-md flex items-center justify-center gap-2 text-text-primary">
          <p className="text-sm">Loading</p>
          <AiOutlineLoading className="animate-spin size-4" />
        </div>
      }
      endMessage={
        offset > 0 &&
        hasFilteredConversations && (
          <div className="mt-4 shrink-0 bg-surface-primary flex items-center justify-center">
            <p className="text-xs text-text-muted">
              You have viewed all your conversations
            </p>
          </div>
        )
      }
    >
      <HistoryLoading isLoading={isLoading}>
        {(() => {
          if (!hasConversations) {
            return (
              <NoFound
                title="Your history is empty. Create conversations to fill it up."
                icon={<History className="size-5" />}
              />
            );
          }

          if (!hasFilteredConversations) {
            return (
              <NoFound
                title="No conversations found"
                icon={<History className="size-5" />}
              />
            );
          }

          return (
            <ConversationList
              conversations={filteredConversations}
              onOptimisticDelete={onOptimisticDelete}
              onOptimisticEdit={onOptimisticEdit}
            />
          );
        })()}
      </HistoryLoading>
    </HistoryContainer>
  );
}

export default ConversationHistory;
