import { inputMaxLength } from "@/lib/constants";
import { useMessageInputStore } from "@/lib/store/messageInputStore";
import cn from "@/lib/utils/clsx";

function InputQuota({ className }: { className?: string }) {
  const input = useMessageInputStore((state) => state.input);

  return (
    <div
      className={cn(
        "flex items-center gap-0.5 text-[11px] px-2 py-1 opacity-80",
        "font-medium duration-200",
        input.length >= inputMaxLength ? "text-text-error" : "text-text-muted",
        className
      )}
    >
      <span>{input.length}</span>
    </div>
  );
}

export default InputQuota;
