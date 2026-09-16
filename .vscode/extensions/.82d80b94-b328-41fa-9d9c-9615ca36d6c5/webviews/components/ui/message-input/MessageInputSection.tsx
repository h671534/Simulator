import cn from "@/lib/utils/clsx";

function MessageInputSection({
  children,
  className,
}: JSX.IntrinsicElements["div"]) {
  return (
    <div className={cn("flex items-center gap-1", className)}>{children}</div>
  );
}

export default MessageInputSection;
