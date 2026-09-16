import { authClient } from "@/api";
import NotificationsPanel from "@/components/notifications-panel/NotificationsPanel";
import { ApiError } from "@/lib/error/ApiError";
import { AxiosError } from "axios";
import { ReactNode, useEffect } from "react";
import useRouterStore, { RouterView } from "../lib/store/routerStore";
import ChatScreen from "./chat/ChatScreen";

type ProtectedRouterView = Exclude<RouterView, "_loading" | "loginView">;

const viewsMap: Record<ProtectedRouterView, () => ReactNode> = {
  chatView: () => <ChatScreen />,
};

function ProtectedScreens() {
  const { view, setView } = useRouterStore();

  useEffect(() => {
    // Redirect user to login screen if they are unauthorized
    function onError(error: AxiosError) {
      const errObj = error.response?.data as ApiError;
      if (errObj?.code === "UnauthorizedError") {
        setView("loginView");
        return error;
      }
      throw new ApiError(errObj.code, errObj.message);
    }

    const interceptor = authClient.interceptors.response.use(
      (response) => response,
      onError
    );

    return () => {
      authClient.interceptors.response.eject(interceptor);
    };
  }, []);

  const View = viewsMap[view as keyof typeof viewsMap];

  return (
    <div className="flex flex-col gap-1 h-full w-full">
      <div className="flex-1 min-h-0 w-full flex flex-col">
        <View />
      </div>
      <NotificationsPanel />
    </div>
  );
}

export default ProtectedScreens;
