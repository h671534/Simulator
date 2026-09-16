import Markdown from "@/features/shared/components/markdown/Markdown";
import GetBot from "@/lib/types/app.types";
import { formatDistance } from "date-fns";

interface Props {
  notification: GetBot.Notification;
}

function NotificationItem({ notification }: Props) {
  return (
    <div className="w-full p-2 pb-4 text-sm border-b border-b-border">
      <div className="flex flex-col gap-1">
        <Markdown text={notification.text} />
      </div>
      <span className="block text-xs text-right font-medium text-text-muted mt-2">
        {formatDistance(notification.created_at, new Date(), {
          addSuffix: true,
          includeSeconds: true,
        })}
      </span>
    </div>
  );
}

export default NotificationItem;
