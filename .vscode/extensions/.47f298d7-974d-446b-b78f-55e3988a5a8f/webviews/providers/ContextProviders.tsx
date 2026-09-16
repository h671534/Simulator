import { PropsWithChildren } from "react";
import DashboardPageProvider from "../context/DashboardPageContext";
import SidebarContextProvider from "../context/HistoryDisplayContext";
import MessageInputProvider from "../context/MessageInputContext";
import PromptLibraryProvider from "../context/PromptLibraryContext";
import ReferMessageProvider from "../context/ReferMessageContext";

function ContextProviders({ children }: PropsWithChildren) {
  return (
    <DashboardPageProvider>
      <PromptLibraryProvider>
        <MessageInputProvider>
          <ReferMessageProvider>
            <SidebarContextProvider>{children}</SidebarContextProvider>
          </ReferMessageProvider>
        </MessageInputProvider>
      </PromptLibraryProvider>
    </DashboardPageProvider>
  );
}

export default ContextProviders;
