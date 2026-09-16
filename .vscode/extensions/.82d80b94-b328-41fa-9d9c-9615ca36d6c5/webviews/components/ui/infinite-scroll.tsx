import { useInView } from "framer-motion";
import { ElementRef, forwardRef, ReactNode, useEffect, useRef } from "react";

type Props<T extends keyof JSX.IntrinsicElements> = {
  hasMore: boolean;
  loader?: ReactNode;
  endMessage?: ReactNode;
  height: number;
  next(): void;
  as?: T;
  placement: "top" | "bottom";
  deps?: any[];
} & JSX.IntrinsicElements[T];

const InfiniteScroll = forwardRef<HTMLDivElement, Props<"div">>(
  (
    {
      hasMore,
      endMessage,
      loader,
      height,
      next,
      children,
      placement = "bottom",
      as = "div",
      deps = [],
      ...props
    },
    ref
  ) => {
    function onViewChanged(inView: boolean) {
      if (!inView) return;
      next();
    }

    const Component = as;

    const content = (
      <>
        {hasMore && (
          <TriggerNode
            height={height}
            onInViewChanged={onViewChanged}
            deps={deps}
          >
            {loader}
          </TriggerNode>
        )}
        {!hasMore && endMessage}
      </>
    );

    return (
      <Component ref={ref} {...props}>
        {placement === "top" && content}
        {children}
        {placement === "bottom" && content}
      </Component>
    );
  }
);

type ViewElementProps = {
  onInViewChanged(inView: boolean): void;
  height: number;
  deps?: any[];
  children?: ReactNode;
};

function TriggerNode({
  onInViewChanged,
  height,
  deps = [],
  children,
}: ViewElementProps) {
  const viewElementRef = useRef<ElementRef<"div">>(null);

  const inView = useInView(viewElementRef);

  useEffect(() => {
    onInViewChanged(inView);
  }, [inView, ...deps]);

  return (
    <div
      ref={viewElementRef}
      className="w-full shrink-0"
      style={{ height: height + "px" }}
    >
      {children}
    </div>
  );
}

export default InfiniteScroll;
