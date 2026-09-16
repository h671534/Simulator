import { useModalStore } from "@/lib/store/modalStore";
import { Variants, motion } from "framer-motion";
import { PropsWithChildren } from "react";

const variants: Variants = {
  visible: {
    opacity: 1,
    scale: 1,
    pointerEvents: "auto",
  },
  hidden: {
    opacity: 0,
    scale: 0.9,
    pointerEvents: "none",
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    pointerEvents: "none",
  },
};

interface Props extends PropsWithChildren {}

function DialogContent({ children }: Props) {
  const isOpen = useModalStore((state) => state.isOpen);

  return (
    <motion.div
      onClick={(e) => e.stopPropagation()}
      variants={variants}
      initial="hidden"
      animate={isOpen ? "visible" : "hidden"}
      exit="exit"
      transition={{
        type: "spring",
        stiffness: 1000,
        damping: 80,
        restSpeed: 0.0001,
        restDelta: 0.0001,
      }}
      className="isolate z-20"
    >
      {children}
    </motion.div>
  );
}

export default DialogContent;
