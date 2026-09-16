import cn from "@/lib/utils/clsx";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2 } from "lucide-react";

interface Props {
  className?: string;
  visible?: boolean;
  size?: "sm" | "md" | "lg";
}

function UploadPlaceholder({ size = "md", className, visible }: Props) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={cn(
            "absolute grid place-items-center top-0 left-0 w-full h-full bg-black/40 rounded-lg z-50",
            className
          )}
        >
          <Loader2
            className={cn(
              "size-3 text-white animate-spin",
              size === "sm" && "size-3",
              size === "md" && "size-4",
              size === "lg" && "size-5"
            )}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default UploadPlaceholder;
