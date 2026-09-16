import cn from "@/utils/clsx";
import { motion } from "framer-motion";
import { PropsWithChildren } from "react";

interface Props {
  isSelected: boolean;
  className?: any;
  onClick: (e: any) => void;
}

function ListItemContainer({
  isSelected,
  className,
  children,
  onClick,
}: PropsWithChildren<Props>) {
  return (
    <motion.li
      transition={{ duration: 0.3 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 100 }}
      onClick={onClick}
    >
      <div
        className={cn(
          "group flex items-center gap-2 p-3 duration-100",
          "text-md rounded-lg cursor-pointer hover:bg-hover",
          isSelected ? "bg-primary" : "bg-quinary",
          className
        )}
      >
        {children}
      </div>
    </motion.li>
  );
}

export default ListItemContainer;
