import Markdown from "@/features/shared/components/markdown/Markdown";
import GetBot from "@/lib/types/app.types";
import cn from "@/lib/utils/clsx";
import { useState } from "react";

interface Props {
  msg: GetBot.Message;
}

function ReferredMessage({ msg }: Props) {
  const [expand, setExpand] = useState(false);

  if (!msg.title) return null;

  return (
    <div
      onClick={() => setExpand(!expand)}
      aria-expanded={expand}
      className={cn(
        "cursor-pointer border border-border bg-surface-primary overflow-hidden rounded-lg duration-300",
        expand ? "opacity-100" : "opacity-40 hover:opacity-60"
      )}
    >
      <div className="p-2">
        {expand ? (
          <Markdown text={msg.title as string} />
        ) : (
          <p className="text-sm line-clamp-2 select-">{msg.title}</p>
        )}
      </div>
    </div>
  );
}

export default ReferredMessage;
