import ChatContent from "@/features/chat/components/chat-content/ChatContent";
import ChatViewWindowListeners from "@/features/chat/components/ChatViewWindowListeners";
import useMe from "@/hooks/useMe";
import useOnMessage from "@/hooks/useOnMessage";
import { QueryKeys } from "@/lib/constants";
import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import { useChatStore } from "@/lib/store/chat/useChatStore";
import { useHistory } from "@/lib/store/conversationHistory/historyPaginationStore";
import GetBot from "@/lib/types/app.types";
import { getJSON } from "@/lib/utils/getJSON";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { AiOutlineLoading } from "react-icons/ai";
import ChatTitle from "./ChatTitle";
import ConversationPageBottom from "./ConversationPageBottom";
import ScrollArea from "./ScrollArea";

function ChatMessenger() {
  const { data: me } = useMe();

  const queryClient = useQueryClient();

  const scrollAreaRef = useRef<{
    scrollEnd(smooth: boolean): void;
    reset(): void;
  }>(null);

  const conversation = useChatStore((state) => state.conversation);
  const isLoading = useChatStore((state) => state.isStreaming);
  const hasMore = useChatStore((state) => state.hasMore);
  const isFetching = useChatStore((state) => state.isFetching);
  const rowItemsLength = useChatStore((state) => state.rowItems.length);

  const compareAnswerMessage = useChatSettings(
    (state) => state.compareAnswerMessage
  );

  const setCompareAnswerMessage = useChatSettings(
    (state) => state.setCompareAnswerMessage
  );

  const addHistoryItem = useHistory((state) => state.addHistoryItem);
  const updateOffset = useChatStore((state) => state.updateMessagesOffset);

  const { onMessage, handleStop } = useOnMessage({
    onChunk() {
      scrollAreaRef.current?.scrollEnd(false);
    },
    onStart() {
      scrollAreaRef.current?.reset();
      scrollAreaRef.current?.scrollEnd(true);
    },
    onDone(conversation) {
      if (conversation) addHistoryItem("chats", conversation);

      queryClient.invalidateQueries({
        queryKey: QueryKeys.user,
      });
    },
  });

  function next() {
    if (!hasMore) return;
    if (isFetching) return;
    updateOffset();
  }

  useEffect(() => {
    scrollAreaRef.current?.scrollEnd(false);
  }, [conversation?.id]);

  useEffect(() => {
    if (compareAnswerMessage) {
      const meta = compareAnswerMessage.meta
        ? getJSON(compareAnswerMessage.meta)
        : null;
      onMessage(compareAnswerMessage?.prompt, meta);

      setCompareAnswerMessage(null);
    }
  }, [compareAnswerMessage]);

  return (
    <div className="w-full h-full min-w-0">
      <ChatViewWindowListeners onMessage={onMessage} />

      <ScrollArea
        ref={scrollAreaRef}
        className="flex flex-col w-full h-full min-h-0 min-w-0 overflow-y-auto ![scrollbar-gutter:stable] thin-scrollbar"
        next={next}
        height={200}
        hasMore={hasMore}
        isFetching={isFetching}
        deps={[isFetching, rowItemsLength]}
        loader={
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-gray-500">
            <p className="text-sm">Loading more messages</p>
            <AiOutlineLoading className="animate-spin size-4" />
          </div>
        }
        endMessage={conversation && <ChatTitle conversation={conversation} />}
      >
        <div className="flex flex-col max-w-[800px] grow mx-auto min-h-0 w-full min-w-0">
          <ChatContent />

          <ConversationPageBottom
            modelSelectVisible={!conversation}
            newChatVisible={!!conversation && !isLoading}
            me={me as GetBot.UserMe}
            isLoading={isLoading}
            onMessage={onMessage}
            onStop={handleStop}
          />
        </div>
      </ScrollArea>
    </div>
  );
}

export default ChatMessenger;
