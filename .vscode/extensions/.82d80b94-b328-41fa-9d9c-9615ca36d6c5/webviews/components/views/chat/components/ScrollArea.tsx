/**
 * Scroll to the bottom of the container during the AI responding
 * Flow is like this:
 * auto -> idle -> auto -> auto -> user (if user scrolls up, and then it disables auto-scrolling)
 *
 * When user scrolls up, lastScrolledBy is set to "user"
 * When user scrolls down and is at the bottom, lastScrolledBy is set to "auto" again
 *
 * If lastScrolledBy is "user", it means the scroll was triggered by user
 * If lastScrolledBy is "auto", it means the scroll was triggered by auto-scrolling
 *
 */

import InfiniteScroll from "@/components/ui/infinite-scroll";
import {
  ForwardedRef,
  forwardRef,
  ReactNode,
  UIEvent,
  useImperativeHandle,
  useRef,
} from "react";

type Props = JSX.IntrinsicElements["div"] & {
  next(): void;
  height: number;
  hasMore: boolean;

  endMessage?: ReactNode;
  loader?: ReactNode;
  isFetching: boolean;
  deps: any[];
};

type ScrollAreaRef = { scrollEnd(smooth: boolean): void; reset(): void };

type LastScrolledBy = "idle" | "smooth" | "user" | "auto";

const SCROLL_THRESHOLD = 50;

function ScrollArea(
  {
    next,
    height,
    hasMore,
    endMessage,
    isFetching,
    deps,
    loader,
    ...props
  }: Props,
  ref: ForwardedRef<ScrollAreaRef>
) {
  const containerRef = useRef<HTMLDivElement>(null);

  const lastScrollPosition = useRef(0);
  const lastScrolledBy = useRef<LastScrolledBy>("auto");

  const t = useRef<NodeJS.Timeout | null>(null);

  function onScroll(e: UIEvent) {
    // If the last scroll was "smooth" (means scroll is still happening smoothly), set the lastScrolledBy to "auto" after 20ms
    if (lastScrolledBy.current === "smooth") {
      // If the timeout is already set, clear it
      if (t.current) clearTimeout(t.current);
      t.current = setTimeout(() => (lastScrolledBy.current = "auto"), 20);
      return;
    }

    if (lastScrolledBy.current === "auto") {
      // Reset the lastScrolledBy to idle
      lastScrolledBy.current = "idle";
      return;
    }

    const lastScrollDirection =
      e.currentTarget.scrollTop > lastScrollPosition.current ? "down" : "up";

    lastScrollPosition.current = e.currentTarget.scrollTop;

    // If user scrolls back to the bottom, set lastScrolledBy to "auto" to allow auto-scrolling
    if (lastScrolledBy.current === "user" && lastScrollDirection === "down") {
      const el = e.currentTarget as HTMLDivElement;
      const atBottom =
        el.scrollHeight - (el.clientHeight + el.scrollTop) <= SCROLL_THRESHOLD;

      if (atBottom) {
        lastScrolledBy.current = "auto";
        return;
      }
    }

    lastScrolledBy.current = "user";
  }

  useImperativeHandle(
    ref,
    () => ({
      reset() {
        lastScrolledBy.current = "auto";
      },
      scrollEnd(smooth: boolean) {
        // Don't auto-scroll if user has manually scrolled up
        if (lastScrolledBy.current === "user") return;

        // Mark the scroll was triggered by auto-scroll
        lastScrolledBy.current = smooth ? "smooth" : "auto";

        containerRef.current?.scrollTo({
          behavior: smooth ? "smooth" : "auto",
          top: containerRef.current.scrollHeight,
        });
      },
    }),
    []
  );

  return (
    <InfiniteScroll
      ref={containerRef as any}
      hasMore={hasMore}
      height={height}
      endMessage={endMessage}
      loader={loader}
      onScroll={onScroll}
      next={next}
      deps={deps}
      placement="top"
      className="![scrollbar-gutter:stable]"
      {...props}
    />
  );
}

export default forwardRef(ScrollArea);
