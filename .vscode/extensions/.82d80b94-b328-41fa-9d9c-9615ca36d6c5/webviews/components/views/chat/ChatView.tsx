import useChatDetailsQuery from "@/hooks/query/useChatDetailsQuery";
import { useChatStore } from "@/lib/store/chat/useChatStore";
import useRouterStore from "@/lib/store/routerStore";
import { useEffect } from "react";
import { AiOutlineLoading } from "react-icons/ai";
import ChatMessenger from "./components/ChatMessenger";

function ChatView() {
  const { params, setView } = useRouterStore();
  const chatId = params.chatId ?? "";

  const {
    messagesOffset,
    conversation,
    messageLimit,
    setConversation,
    addMessages,
    reset,
    setHasMore,
    setIsFetching,
  } = useChatStore();

  const {
    isLoading: _isLoading,
    data,
    error,
  } = useChatDetailsQuery({
    chatId,
    offset: messagesOffset,
    limit: messageLimit,
  });

  const isLoading = !!chatId && _isLoading;

  useEffect(() => {
    // Reset chat store to initial state when chatId changes
    reset();
  }, [chatId]);

  useEffect(() => {
    // Set isFetching to true when loading conversation details
    setIsFetching(isLoading);
  }, [isLoading]);

  useEffect(() => {
    if (!data) return;

    const hasMore = !!data && data?.messages.length >= messageLimit;
    setHasMore(hasMore);

    const { messages, ...conversation } = data;
    addMessages(messages);
    setConversation(conversation);
  }, [data]);

  useEffect(() => {
    // If there is an error while fetching conversation details, remove the chatId from params
    if (error) {
      setView("chatView");
    }
  }, [error]);

  const isLoadingMessages =
    !!chatId &&
    isLoading &&
    chatId !== conversation?.id &&
    messagesOffset === 0;

  if (isLoadingMessages) {
    return (
      <div className="grid place-items-center h-full w-full p-6">
        <AiOutlineLoading className="animate-spin size-5 text-text-muted" />
      </div>
    );
  }

  return <ChatMessenger />;
}

export default ChatView;
