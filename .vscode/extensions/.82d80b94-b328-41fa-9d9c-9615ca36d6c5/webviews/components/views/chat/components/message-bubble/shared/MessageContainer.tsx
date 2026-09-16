import GetBot from "@/lib/types/app.types";
import cn from "@/lib/utils/clsx";
import React, { ElementRef, useRef } from "react";

interface Props {
  msg: GetBot.Message;
  children: React.ReactNode;
}

function MessageContainer({ msg, children }: Props) {
  const containerRef = useRef<ElementRef<"div">>(null);

  return (
    <div
      ref={containerRef}
      data-row-id={msg.id}
      className={cn(
        "flex flex-col gap-2 overflow-hidden w-max max-w-[98%]",
        msg.role_type === "USER" &&
          "py-2 px-3 rounded-l-2xl rounded-tr-2xl bg-surface-secondary"
      )}
    >
      {children}
    </div>
  );
}

export default MessageContainer;
