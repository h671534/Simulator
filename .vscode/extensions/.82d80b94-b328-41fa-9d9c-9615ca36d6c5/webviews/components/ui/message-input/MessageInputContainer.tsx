import cn from "@/lib/utils/clsx";
import { PropsWithChildren } from "react";

function MessageInputContainer({
  children,
  className,
}: PropsWithChildren & { className?: string }) {
  return (
    <div
      className={cn(
        "w-full sticky z-50 bottom-0 bg-surface-primary mt-auto pb-2",
        className
      )}
    >
      <div className="w-[clamp(45%,800px,98%)] pl-1 mx-auto flex flex-col gap-2">
        {children}
      </div>
    </div>
  );
}

export default MessageInputContainer;
