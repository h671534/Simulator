import { Variants, motion } from "framer-motion";
import type { PropsWithChildren } from "react";

const variants: Variants = {
  visible: {
    scale: 1,
    opacity: 1,
  },
  hidden: {
    scale: 0.9,
    opacity: 0,
  },
};

function AuthContainer({ children }: PropsWithChildren) {
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      animate="visible"
      transition={{
        type: "spring",
        damping: 20,
        stiffness: 300,
        restDelta: 0.001,
        restSpeed: 0.001,
      }}
      className="w-[clamp(300px,90%,500px)] overflow-hidden rounded-xl p-4 sm:p-6 z-10 
      border border-border-muted bg-surface-secondary"
    >
      {children}
    </motion.div>
  );
}

export default AuthContainer;
