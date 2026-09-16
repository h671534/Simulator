import { useModalStore } from "@/store/modalStore";
import { Variants, motion } from "framer-motion";
import { PropsWithChildren } from "react";

const variants: Variants = {
  visible: {
    opacity: 1,
    scale: 1,
  },
  hidden: {
    opacity: 0,
    scale: 0.3,
  },
  exit: {
    opacity: 0,
    scale: 0.7,
    y: 20,
  },
};

interface Props extends PropsWithChildren {}

function ModalDialog({ children }: Props) {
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
        stiffness: 600,
        damping: 80,
        restSpeed: 0.0001,
        restDelta: 0.0001,
      }}
    >
      {children}
    </motion.div>
  );
}

export default ModalDialog;
