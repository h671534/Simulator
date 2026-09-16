import SearchConversation from "@/components/ui/SearchConversation";
import { SearchProvider } from "@/lib/store/conversationHistory/searchStore";
import ConversationHistory from "../history/ConversationHistory";
import CreateNewChat from "./CreateNewChat";
import HistoryBarContainer from "./HistoryBarContainer";
import ScrollContainer from "./ScrollContainer";

function HistoryBar() {
  return (
    <SearchProvider>
      <HistoryBarContainer>
        <ScrollContainer>
          <div className="sticky top-0 z-10 bg-surface-primary flex flex-col xs:flex-row w-full gap-2 p-2">
            <CreateNewChat />
            <SearchConversation />
          </div>
          <ConversationHistory />
        </ScrollContainer>
      </HistoryBarContainer>
    </SearchProvider>
  );
}

export default HistoryBar;
