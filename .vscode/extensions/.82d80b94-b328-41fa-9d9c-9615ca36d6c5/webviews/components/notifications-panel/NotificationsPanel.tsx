import { useNotificationSidebarStore } from "@/lib/store/sidebar/useNotificationSidebarStore";
import cn from "@/lib/utils/clsx";
import { motion, Variants } from "framer-motion";
import { Fragment } from "react";
import Notifications from "./Notifications";

const variants: Variants = {
  hidden: {
    y: "100%",
    pointerEvents: "none",
  },
  visible: {
    y: 0,
    pointerEvents: "auto",
  },
};

function NotificationsPanel() {
  const onClose = useNotificationSidebarStore((state) => state.onClose);
  const isOpen = useNotificationSidebarStore((state) => state.isOpen);

  return (
    <Fragment>
      <motion.div
        key="notifications-panel"
        variants={variants}
        initial="hidden"
        animate={isOpen ? "visible" : "hidden"}
        transition={{
          type: "spring",
          stiffness: 1000,
          damping: 80,
          restSpeed: 0.0001,
          restDelta: 0.0001,
        }}
        exit="hidden"
        className={cn(
          "absolute max-h-[75vh] right-0 left-0 bottom-0 bg-surface-primary rounded-t-2xl z-[25000] overflow-hidden",
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <Notifications />
      </motion.div>
      {/* Overlay */}
      <motion.div
        onClick={onClose}
        className={cn(
          "absolute z-[22000] duration-200 inset-0 cursor-pointer bg-black/70",
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: isOpen ? 1 : 0,
        }}
      />
    </Fragment>
  );
}

export default NotificationsPanel;
