import { useModalStore } from "@/store/modalStore";
import cn from "@/utils/clsx";
import { PropsWithChildren } from "react";

interface Props extends PropsWithChildren {}

function ModalContainer({ children }: Props) {
  const isOpen = useModalStore((state) => state.isOpen);

  return (
    <div
      aria-label="modal"
      className={cn(
        "fixed inset-0 w-screen h-screen z-[30000]",
        isOpen ? "pointer-events-auto" : "pointer-events-none"
      )}
    >
      {children}
    </div>
  );
}

export default ModalContainer;
