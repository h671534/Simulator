import cn from "@/lib/utils/clsx";
import { forwardRef } from "react";

const Textarea = forwardRef<
  HTMLTextAreaElement,
  JSX.IntrinsicElements["textarea"]
>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        "rounded-md text-sm border border-muted outline-none px-3",
        className
      )}
      {...props}
    />
  );
});

export default Textarea;
