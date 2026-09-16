import ScreenLoadingDisplay from "@/components/ui/ScreenLoadingDisplay";
import useUserQuery from "../hooks/useUserQuery";
import Login from "./LoginScreen";
import ProtectedScreens from "./ProtectedScreens";

function Sidebar() {
  const { isLoading, data: me, refetch } = useUserQuery();

  if (isLoading) {
    return (
      <div className="h-screen w-full">
        <ScreenLoadingDisplay title="GetBotAI" />
      </div>
    );
  }

  if (!me || !me.profile.is_complete) {
    return <Login refetchUser={refetch} />;
  }

  return <ProtectedScreens />;
}
export default Sidebar;
