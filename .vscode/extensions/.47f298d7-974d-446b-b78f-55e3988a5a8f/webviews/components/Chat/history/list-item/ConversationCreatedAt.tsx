import { format, formatDistance, isToday } from "date-fns";
import { useMemo } from "react";

interface Props {
  created_at: string;
}

function ConversationCreatedAt({ created_at }: Props) {
  const time = useMemo(() => {
    const distance = formatDistance(created_at, new Date(), {
      addSuffix: true,
    });

    if (isToday(created_at)) {
      return format(created_at, "HH:mm");
    }

    return distance;
  }, [created_at]);

  return <span className="text-xs text-gray-300">{time}</span>;
}

export default ConversationCreatedAt;
