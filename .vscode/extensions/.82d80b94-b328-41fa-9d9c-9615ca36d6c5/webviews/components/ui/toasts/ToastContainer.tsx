import { useToastStore } from "@/lib/store/toastStore";
import cn from "@/lib/utils/clsx";
import {
  AnimationDefinition,
  MotionProps,
  Variants,
  motion,
} from "framer-motion";
import { X } from "lucide-react";
import { HTMLAttributes, useEffect, useState } from "react";

const variants: Variants = {
  visible: { x: 0, scale: 1, opacity: 1 },
  hidden: { x: 150, opacity: 0 },
  exit: {
    x: 150,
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
    const t = setTimeout(() => setExit(true), duration);
    return () => {
      clearTimeout(t);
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
        "relative w-max max-w-[min(90vw,300px)] ml-auto flex items-start gap-3 pl-4 pr-2 py-3 text-gray-800",
        "rounded-xl overflow-hidden",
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
    <span className={cn("p-1 rounded-full", className)}>{props.children}</span>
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
      className={cn("p-1 transition-colors rounded-full", className)}
      {...props}
    >
      <X className="size-4" />
    </button>
  );
};

export default ToastContainer;
