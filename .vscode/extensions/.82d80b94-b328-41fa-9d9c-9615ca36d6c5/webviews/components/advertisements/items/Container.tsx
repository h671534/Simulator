import cn from "@/lib/utils/clsx";
import { Variants, motion } from "framer-motion";
import { PropsWithChildren } from "react";

const variants: Variants = {
  initial: { opacity: 0, y: -20, scale: 0.95, transition: { delay: 1 } },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, scale: 0.95, y: -10 },
};

function Container({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <motion.div
      key="claude"
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{
        type: "spring",
        damping: 31.5,
        stiffness: 330,
        restSpeed: 0.001,
        restDelta: 0.001,
        duration: 0.2,
      }}
      className={cn(
        "flex flex-col gap-3 rounded-lg py-2 px-3 relative",
        "bg-gradient-to-br shadow-lg",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export default Container;
