import GetBot from "@/lib/types/app.types";
import { Skeleton } from "antd";
import NotificationItem from "./NotificationItem";

interface Props {
  isLoading: boolean;
  data: GetBot.Notification[];
}

function NotificationList({ isLoading, data }: Props) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-3">
        {new Array(4).fill(0).map((_, i) => (
          <Skeleton key={i} active />
        ))}
      </div>
    );
  }

  if (data && data.length > 0) {
    return (
      <div className="flex flex-col gap-3">
        {data.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} />
        ))}
      </div>
    );
  }

  return (
    <div className="mt-6 min-h-[20vh]">
      <p className="text-sm text-center text-text-muted font-medium">
        No notifications
      </p>
    </div>
  );
}

export default NotificationList;
