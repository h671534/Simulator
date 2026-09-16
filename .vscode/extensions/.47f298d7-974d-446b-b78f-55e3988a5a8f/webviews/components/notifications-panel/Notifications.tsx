import { getNotifications } from "@/api/notifications";
import { queryKeys } from "@/lib/queryKeys";
import { useNotificationSidebarStore } from "@/store/notificationsPanelStore";
import { useQuery } from "@tanstack/react-query";
import { Skeleton, Tooltip } from "antd";
import { CgClose } from "react-icons/cg";
import Notification from "./Notification";

function Notifications() {
  const onClose = useNotificationSidebarStore((state) => state.onToggle);

  const { data, isLoading } = useQuery({
    queryKey: queryKeys.notifications,
    queryFn: getNotifications,
  });

  return (
    <div className="w-full h-full flex flex-col gap-4 p-3">
      <div className="flex items-center gap-4 justify-between">
        <h3 className="text-base sm:text-lg text-secondary font-medium">
          Notifications
        </h3>
        <Tooltip title="Close">
          <button
            onClick={onClose}
            className="cursor-pointer duration-200 hover:bg-hover rounded-full p-2"
          >
            <CgClose className="size-5" />
          </button>
        </Tooltip>
      </div>
      <div className="grow w-full overflow-y-auto scrollbar">
        {isLoading ? (
          <div className="flex flex-col gap-3">
            <Skeleton active />
            <Skeleton active />
            <Skeleton active />
            <Skeleton active />
          </div>
        ) : data && data.length > 0 ? (
          <div className="flex flex-col gap-3">
            {data.map((notification) => (
              <Notification key={notification.id} notification={notification} />
            ))}
          </div>
        ) : (
          <div className="mt-6">
            <p className="text-sm text-center text-secondary font-medium">
              No notifications
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;
