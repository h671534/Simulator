import useHistoryBar from "@/lib/store/sidebar/historyBarStore";
import cn from "@/lib/utils/clsx";
import { motion, Variants } from "framer-motion";

type Props = Pick<JSX.IntrinsicElements["div"], "children" | "className">;

const variants: Variants = {
  hidden: {
    y: "100%",
  },
  visible: {
    y: 0,
  },
};

function HistoryBarContainer({ children, className }: Props) {
  const { isOpen, onClose } = useHistoryBar();

  return (
    <>
      <motion.div
        variants={variants}
        initial="hidden"
        animate={isOpen ? "visible" : "hidden"}
        transition={{
          type: "spring",
          stiffness: 1000,
          damping: 80,
          restSpeed: 0.0001,
          restDelta: 0.0001,
        }}
        exit="hidden"
        className={cn(
          "fixed h-[75vh] right-0 left-0 bottom-0 bg-surface-elevated rounded-t-2xl shadow-md z-[25000] overflow-clip",
          isOpen ? "pointer-events-auto" : "pointer-events-none",
          className
        )}
      >
        {children}
      </motion.div>
      <motion.div
        onClick={onClose}
        className={cn(
          "fixed z-[22000] duration-200 inset-0 cursor-pointer bg-black/70",
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: isOpen ? 1 : 0,
        }}
      />
    </>
  );
}

export default HistoryBarContainer;
