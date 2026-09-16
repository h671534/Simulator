import { useModalStore } from "@/lib/store/modalStore";
import cn from "@/lib/utils/clsx";
import { PropsWithChildren } from "react";

interface Props extends PropsWithChildren {}

function DialogContainer({ children }: Props) {
  const isOpen = useModalStore((state) => state.isOpen);

  return (
    <div
      aria-label="modal"
      className={cn(
        "fixed left-0 top-0 w-full h-full z-[30000] grid place-items-center",
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      )}
    >
      {children}
    </div>
  );
}

export default DialogContainer;
