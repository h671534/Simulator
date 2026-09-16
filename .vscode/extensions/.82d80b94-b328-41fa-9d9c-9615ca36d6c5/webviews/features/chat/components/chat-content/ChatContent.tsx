import RowItems from "@/components/views/chat/components/row-items/RowItems";
import { useChatStore } from "@/lib/store/chat/useChatStore";
import WelcomeView from "../welcome-view/WelcomeView";

function ChatContent() {
  const conversation = useChatStore((state) => state.conversation);

  if (conversation) {
    return <RowItems />;
  }

  return <WelcomeView />;
}

export default ChatContent;
