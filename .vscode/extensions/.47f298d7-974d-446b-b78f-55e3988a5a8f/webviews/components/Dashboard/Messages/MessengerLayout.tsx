import { PropsWithChildren, useEffect, useRef } from "react";
import { Conversation } from "../../../types";
import clsx from "../../../utils/clsx";

interface Props extends PropsWithChildren {
  conversation: Conversation | undefined;
  isStreamRunning: boolean;
  scrollbarNone?: boolean;
}

function MessengerLayout({
  children,
  isStreamRunning,
  scrollbarNone,
  conversation,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const userScroll = useRef(true);
  const programScroll = useRef(false);

  function onScroll() {
    if (isStreamRunning && programScroll.current === false) {
      return (userScroll.current = false);
    }

    if (programScroll.current) {
      programScroll.current = false;
    }
  }

  function resetScrollStatus() {
    userScroll.current = true;
    programScroll.current = false;
  }

  useEffect(() => {
    if (!userScroll.current) {
      if (!isStreamRunning) resetScrollStatus();
      return;
    }
    const el = ref.current as HTMLDivElement;
    programScroll.current = true;
    el.scrollTo({
      behavior: isStreamRunning ? "auto" : "smooth",
      top: el.scrollHeight,
    });
  }, [conversation, isStreamRunning]);

  return (
    <div
      ref={ref}
      onScroll={onScroll}
      className={clsx(
        "h-full w-full overflow-y-auto pb-5",
        scrollbarNone ? "scrollbar-none" : "scrollbar scrollbar-w-1",
        "scrollbar-track-transparent scrollbar-track-rounded-full",
        "scrollbar-thumb-quinary scrollbar-thumb-rounded-full"
      )}
    >
      <div className="w-full flex flex-col gap-2 p-2 max-w-[700px] mx-auto">
        {children}
      </div>
    </div>
  );
}

export default MessengerLayout;
