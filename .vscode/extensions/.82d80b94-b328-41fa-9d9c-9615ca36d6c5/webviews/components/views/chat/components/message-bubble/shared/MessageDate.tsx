import { formatDate } from "date-fns";

interface Props {
  date: string;
}

function MessageDate({ date }: Props) {
  return (
    <p className="text-xs ml-auto text-text-muted opacity-40">
      {formatDate(date, "dd MMM, yyyy HH:mm")}
    </p>
  );
}

export default MessageDate;
