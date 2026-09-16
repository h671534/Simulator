import { useModalStore } from "@/store/modalStore";
import { Variants, motion } from "framer-motion";
import { MouseEvent, PropsWithChildren, useRef } from "react";

const variants: Variants = {
  visible: {
    opacity: 1,
  },
  hidden: {
    opacity: 0,
  },
};

interface Props extends PropsWithChildren {}

function ModalBackdrop({ children }: Props) {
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
      className="w-screen h-screen absolute duration-200 bg-black/30 grid place-items-center"
      initial="hidden"
      animate={isOpen ? "visible" : "hidden"}
      exit="hidden"
    >
      {children}
    </motion.div>
  );
}

export default ModalBackdrop;
