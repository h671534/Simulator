import Advertisements from "@/components/advertisements/Advertisements";
import HistoryDisplay from "@/components/Chat/history/HistoryDisplay";
import PromptsDropdownContextProvider from "@/context/PromptsDropdownContext";
import { ChatImageProvider } from "@/store/chatInput/chatImageStore";
import { SelectedModelProvider } from "@/store/chatInput/selectedModelStore";
import Chat from "../../components/Chat/Chat";

function ChatScreen() {
  return (
    <SelectedModelProvider>
      <ChatImageProvider>
        <PromptsDropdownContextProvider>
          <Chat />
          <HistoryDisplay />
          <Advertisements />
        </PromptsDropdownContextProvider>
      </ChatImageProvider>
    </SelectedModelProvider>
  );
}

export default ChatScreen;
