import NotificationsPanel from "@/components/notifications-panel/NotificationsPanel";
import React from "react";
import DashboardContainer from "../components/Dashboard/DashboardContainer";
import Header from "../components/Dashboard/ProtectedScreenTopbar";
import {
  DashboardPages,
  useDashboardPageContext,
} from "../context/DashboardPageContext";
import useUserQuery from "../hooks/useUserQuery";
import ChatScreen from "./chat/ChatScreen";

function ProtectedScreens() {
  const { data: me } = useUserQuery({ options: { enabled: false } });

  const { dashboardPage } = useDashboardPageContext();

  const dashboardPageMap: Record<DashboardPages, React.JSX.Element> = {
    chatWithAI: <ChatScreen />,
    documentReader: <ChatScreen />,
    imageGeneration: <ChatScreen />,
  };

  const dashboardComponent = dashboardPageMap[dashboardPage.page];

  return (
    <DashboardContainer>
      <div className="flex flex-col gap-1 h-full w-full">
        <Header me={me} />
        <div className="flex-1 min-h-0 w-full flex flex-col">
          {dashboardComponent}
        </div>
        <NotificationsPanel />
      </div>
    </DashboardContainer>
  );
}

export default ProtectedScreens;
