import { getNotifications } from "@/api/notifications";
import { queryKeys } from "@/lib/queryKeys";
import { useNotificationSidebarStore } from "@/lib/store/sidebar/useNotificationSidebarStore";
import { useQuery } from "@tanstack/react-query";
import { Tooltip } from "antd";
import { CgClose } from "react-icons/cg";
import NotificationList from "./NotificationList";

function Notifications() {
  const onClose = useNotificationSidebarStore((state) => state.onToggle);

  const { data, isLoading } = useQuery({
    queryKey: queryKeys.notifications,
    queryFn: getNotifications,
  });

  return (
    <div className="w-full h-full flex flex-col gap-4 p-3">
      <div className="flex items-center gap-4 justify-between">
        <h3 className="text-xl xs:text-2xl text-text-primary font-semibold">
          Notifications
        </h3>
        <Tooltip title="Close">
          <button
            onClick={onClose}
            className="cursor-pointer duration-200 hover:bg-interactive-secondary-hover rounded-full p-2"
          >
            <CgClose className="size-5" />
          </button>
        </Tooltip>
      </div>
      <div className="grow w-full overflow-y-auto scrollbar-w-1 scrollbar-thumb-rounded-full">
        <NotificationList isLoading={isLoading} data={data ?? []} />
      </div>
    </div>
  );
}

export default Notifications;
