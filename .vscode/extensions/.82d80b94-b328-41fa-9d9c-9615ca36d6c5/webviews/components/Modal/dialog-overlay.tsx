import { useModalStore } from "@/lib/store/modalStore";
import { Variants, motion } from "framer-motion";
import { MouseEvent, PropsWithChildren, useRef } from "react";

const variants: Variants = {
  visible: {
    opacity: 1,
    pointerEvents: "auto",
  },
  hidden: {
    opacity: 0,
    pointerEvents: "none",
  },
};

interface Props extends PropsWithChildren {}

function DialogOverlay({ children }: Props) {
  const isOpen = useModalStore((state) => state.isOpen);
  const closeModal = useModalStore((state) => state.onClose);

  const backdropRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef<HTMLElement | null>(null);

  function onMouseDown(e: MouseEvent) {
    targetRef.current = e.target as HTMLElement;
  }

  function onMouseUp(e: MouseEvent) {
    if (backdropRef.current !== e.target) return;
    if (backdropRef.current !== targetRef.current) return;

    closeModal();
  }

  return (
    <motion.div
      ref={backdropRef}
      variants={variants}
      aria-label="backdrop"
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      className="w-full h-full fixed left-0 top-0 bg-surface-overlay z-10"
      initial="hidden"
      animate={isOpen ? "visible" : "hidden"}
      transition={{
        duration: 0.2,
      }}
      exit="hidden"
    >
      {children}
    </motion.div>
  );
}

export default DialogOverlay;
