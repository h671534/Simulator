import ScreenLoadingDisplay from "@/components/ui/ScreenLoadingDisplay";
import useMe from "@/hooks/useMe";
import useRouterStore from "@/lib/store/routerStore";
import { useEffect } from "react";

function LoadingScreen() {
  const { data: me, isFetching } = useMe();
  const { setView } = useRouterStore();

  useEffect(() => {
    if (isFetching) return;

    const isLoginRequired = !me || (me && !me.profile.is_complete);

    if (isLoginRequired) {
      setView("loginView");
      return;
    }

    setView("chatView");
  }, [me, isFetching]);

  return <ScreenLoadingDisplay title="GetBotAI" />;
}

export default LoadingScreen;
