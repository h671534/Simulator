import cn from "../../../../../utils/clsx";

interface Props {
  title: string;
  className: string;
}

function ConversationTitle({ className, title }: Props) {
  return (
    <div className="relative flex-1 break-all truncate">
      <p className="truncate text-xs">{title}</p>
      <div
        className={cn(
          "absolute right-0 top-0 bottom-0 w-12",
          "bg-gradient-to-l to-transparent group-hover:from-transparent",
          className
        )}
      />
    </div>
  );
}

export default ConversationTitle;
