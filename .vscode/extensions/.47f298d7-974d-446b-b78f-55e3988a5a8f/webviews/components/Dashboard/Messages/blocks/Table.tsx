import { MouseEvent, PropsWithChildren, useEffect, useRef } from "react";
import clsx from "../../../../utils/clsx";

function Table({ children }: PropsWithChildren) {
  const ref = useRef<HTMLDivElement>(null);

  function call(c: "grab" | "grabbing") {
    const el = ref.current as HTMLDivElement;
    if (!isScrollable(el)) return;
    el.style.cursor = c;
  }

  const reset = (el: HTMLDivElement) => (el.style.cursor = "grab");
  const onMouseUp = () => call("grab");
  const onMouseDown = () => call("grabbing");
  const isScrollable = (el: HTMLDivElement) => el.clientWidth < el.scrollWidth;

  function onMouseMove(e: MouseEvent) {
    const el = ref.current as HTMLDivElement;
    if (!isScrollable(el)) return;
    const isPressed = e.buttons > 0;
    if (!isPressed) return reset(el);
    el.style.cursor = "grabbing";
    document.body.style.userSelect = "none";
    el.scrollLeft += e.movementX * -1;
  }

  useEffect(() => {
    const el = ref.current as HTMLDivElement;
    if (isScrollable(el)) reset(el);
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      className={clsx(
        "w-full overflow-auto scrollbar scrollbar-w-4 scrollbar-bordered-2",
        "scrollbar-track-transparent scrollbar-track-rounded-full",
        "scrollbar-thumb-gray-800 scrollbar-thumb-rounded-full"
      )}
    >
      <table
        className={clsx(
          "[&_th]:border [&_th]:border-gray-800 [&_th]:p-2",
          "[&_td]:border [&_td]:border-gray-800 [&_td]:p-2"
        )}
      >
        {children}
      </table>
    </div>
  );
}

export default Table;
