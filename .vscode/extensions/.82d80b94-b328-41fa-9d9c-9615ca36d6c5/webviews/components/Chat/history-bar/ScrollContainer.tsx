import cn from "@/lib/utils/clsx";
import {
  ElementRef,
  PropsWithChildren,
  UIEvent,
  useEffect,
  useRef,
  useState,
} from "react";

function ScrollContainer({ children }: PropsWithChildren) {
  const ref = useRef<ElementRef<"div">>(null);
  const [isVisible, setVisible] = useState(false);

  function onScroll(e: UIEvent) {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    setVisible(scrollHeight - (scrollTop + clientHeight) > 10);
  }

  useEffect(() => {
    if (ref.current) {
      setVisible(ref.current.scrollHeight > ref.current.clientHeight);
    }
  }, []);

  return (
    <div className="relative h-full flex flex-col min-h-0">
      <div
        ref={ref}
        className="flex-1 flex flex-col min-h-0 overflow-auto thin-scrollbar bg-surface-primary"
        onScroll={onScroll}
      >
        {children}
      </div>

      <div
        className={cn(
          "absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-app-background to-transparent",
          "pointer-events-none duration-200",
          isVisible ? "opacity-100" : "opacity-0"
        )}
      />
    </div>
  );
}

export default ScrollContainer;
