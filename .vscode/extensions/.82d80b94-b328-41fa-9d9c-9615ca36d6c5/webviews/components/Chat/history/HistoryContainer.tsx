import InfiniteScroll from "@/components/ui/infinite-scroll";
import cn from "@/lib/utils/clsx";
import { ReactNode } from "react";

type Props = {
  hasMore: boolean;
  loader?: ReactNode;
  endMessage?: ReactNode;
  height: number;
  next(): void;
  deps?: any[];
} & JSX.IntrinsicElements["div"];

function HistoryContainer({
  children,
  className,
  hasMore,
  loader,
  endMessage,
  height,
  next,
  deps,
  ref,
  ...props
}: Props) {
  return (
    <div className="flex flex-col grow">
      <InfiniteScroll
        hasMore={hasMore}
        next={next}
        height={height}
        loader={loader}
        endMessage={endMessage}
        deps={deps}
        placement="bottom"
        className={cn(
          "flex flex-col h-full gap-1 px-2 pb-3 list-none",
          className
        )}
        {...props}
      >
        {children}
      </InfiniteScroll>
    </div>
  );
}

export default HistoryContainer;
