import { useNotificationSidebarStore } from "@/store/notificationsPanelStore";
import cn from "@/utils/clsx";
import Notifications from "./Notifications";

function NotificationsPanel() {
  const onToggle = useNotificationSidebarStore((state) => state.onToggle);
  const isOpen = useNotificationSidebarStore((state) => state.isOpen);

  return (
    <div
      onClick={onToggle}
      className={cn(
        "absolute inset-0 duration-300 z-[20000]",
        isOpen
          ? "bg-black/50 backdrop-blur-sm pointer-events-auto"
          : "bg-transparent pointer-events-none"
      )}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "absolute h-[75vh] right-0 left-0 bottom-0 bg-quinary rounded-t-2xl",
          "shadow-md z-[25000] duration-[350ms] overflow-hidden",
          isOpen ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
        )}
      >
        <Notifications />
      </div>
    </div>
  );
}

export default NotificationsPanel;
