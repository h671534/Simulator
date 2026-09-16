import clsx from "@/lib/utils/clsx";
import { Ref, forwardRef } from "react";

type Props = JSX.IntrinsicElements["input"] & {
  className?: string;
};

function Input(
  { className, ...props }: Props,
  ref: Ref<JSX.IntrinsicElements["input"]>
) {
  return (
    <input
      ref={ref as any}
      className={clsx(
        "h-full w-full p-3 text-sm outline-none duration-200",
        "placeholder:text-sm placeholder:duration-200 rounded-md",
        "ring-1 ring-border-muted bg-surface-primary text-text-primary",
        "focus:ring-border-primary focus:ring-2",
        "placeholder:text-text-muted",
        className
      )}
      {...props}
    />
  );
}

export default forwardRef(Input);
