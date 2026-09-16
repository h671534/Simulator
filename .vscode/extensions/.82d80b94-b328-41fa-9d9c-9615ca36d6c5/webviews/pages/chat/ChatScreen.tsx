import HistoryBar from "@/components/Chat/history-bar/HistoryBar";
import ChatView from "@/components/views/chat/ChatView";
import { ChatStoreProvider } from "@/lib/store/chat/useChatStore";
import { HistoryProvider } from "@/lib/store/conversationHistory/historyPaginationStore";
import { MessageInputProvider } from "@/lib/store/messageInputStore";

function ChatScreen() {
  return (
    <div className="h-full w-full bg-surface-primary text-text-primary">
      <MessageInputProvider>
        <ChatStoreProvider>
          <HistoryProvider>
            <div className="flex flex-col h-full">
              <ChatView />
              <HistoryBar />
            </div>
          </HistoryProvider>
        </ChatStoreProvider>
      </MessageInputProvider>
    </div>
  );
}

export default ChatScreen;
