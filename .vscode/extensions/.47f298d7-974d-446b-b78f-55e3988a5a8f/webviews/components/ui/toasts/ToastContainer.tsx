import { useToastStore } from "@/store/toastStore";
import cn from "@/utils/clsx";
import {
  AnimationDefinition,
  MotionProps,
  Variants,
  motion,
} from "framer-motion";
import { HTMLAttributes, useEffect, useState } from "react";
import { GrClose } from "react-icons/gr";

const variants: Variants = {
  visible: { x: 0, scale: 1, opacity: 1 },
  hidden: { x: 150, scale: 0.8, opacity: 0 },
  exit: {
    x: 75,
    scale: 0.6,
    opacity: 0,
    pointerEvents: "none",
  },
};

type Props = HTMLAttributes<HTMLDivElement> &
  MotionProps & {
    toastId: string;
    borderLeftClassname: string;
    duration: number;
    shouldExit: boolean;
  };

function ToastContainer({
  className,
  borderLeftClassname,
  toastId,
  duration,
  shouldExit,
  ...props
}: Props) {
  const [exit, setExit] = useState(false);

  const removeToast = useToastStore((state) => state.removeToast);

  useEffect(() => {
    const t = window.setTimeout(() => setExit(true), duration);
    return () => {
      window.clearTimeout(t);
    };
  }, []);

  const animateExit = exit || shouldExit;

  function onAnimationComplete(definition: AnimationDefinition) {
    if (definition === "exit") {
      removeToast(toastId);
    }
  }

  return (
    <motion.div
      layout="position"
      variants={variants}
      initial="hidden"
      animate={animateExit ? "exit" : "visible"}
      transition={{
        type: "spring",
        stiffness: 600,
        damping: 50,
        restDelta: 0.02,
        restSpeed: 0.02,
      }}
      onAnimationComplete={onAnimationComplete}
      className={cn(
        "relative max-w-[min(90vw,300px)] flex items-start gap-4 px-4 py-5 text-gray-800",
        "rounded-2xl overflow-hidden",
        className
      )}
      {...props}
    >
      {props.children}
      <span
        className={cn(
          "absolute left-0 top-0 bottom-0 w-2",
          borderLeftClassname
        )}
      />
    </motion.div>
  );
}

ToastContainer.Icon = function ({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "p-1 rounded-tr-[18px_15px] rounded-tl-[18px_15px] rounded-br-[18px_15px] rounded-b-[18px_15px]",
        className
      )}
    >
      {props.children}
    </span>
  );
};

ToastContainer.Message = function ({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn("text-sm w-full break-words", className)}>
      {props.children}
    </p>
  );
};

ToastContainer.CloseButton = function ({
  className,
  ...props
}: HTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn("p-1 transition-colors duration-200 rounded-lg", className)}
      {...props}
    >
      <GrClose className="w-3 h-3" />
    </button>
  );
};

export default ToastContainer;
