import Link from "@/components/ui/link";
import GetBot from "@/lib/types/app.types";
import cn from "@/lib/utils/clsx";

interface Props {
  status: GetBot.UserSubscription["status"];
}

function SubscriptionStatus({ status }: Props) {
  return (
    <Link
      to="/subscriptions"
      className={cn(
        "cursor-pointer text-xs text-gray-500 bg-gray-100 hover:bg-gray-200 rounded-full px-2 py-1",
        status === "ACTIVE" && "bg-green-100 text-green-500 hover:bg-green-200",
        status === "CANCELED" && "bg-red-100 text-red-500 hover:bg-red-200"
      )}
    >
      {status === "ACTIVE" ? "Active" : "Canceled"}
    </Link>
  );
}

export default SubscriptionStatus;
