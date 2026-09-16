import { useOnline } from "@/hooks/use-online";
import { smoothTransition } from "@/lib/constants";
import useRouterStore from "@/lib/store/routerStore";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo } from "react";
import LoadingScreen from "./LoadingScreen";
import Login from "./LoginScreen";
import ProtectedScreens from "./ProtectedScreens";

function ScreenRouter() {
  const { view } = useRouterStore();
  const isOnline = useOnline();

  const content = useMemo(() => {
    if (view === "_loading") {
      return <LoadingScreen />;
    }

    if (view === "loginView") {
      return <Login />;
    }

    return <ProtectedScreens />;
  }, [view]);

  return (
    <>
      <AnimatePresence>
        {!isOnline && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={smoothTransition}
            style={{ x: "-50%" }}
            className="absolute bottom-4 left-1/2 z-[200]"
          >
            <div
              className="p-3 rounded-xl dark:bg-surface-elevated bg-neutral-100 flex items-center gap-2
            border border-border-muted"
            >
              <span className="text-sm font-medium">
                You are offline please check your internet connection and try
                again.
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {content}
    </>
  );
}

export default ScreenRouter;
