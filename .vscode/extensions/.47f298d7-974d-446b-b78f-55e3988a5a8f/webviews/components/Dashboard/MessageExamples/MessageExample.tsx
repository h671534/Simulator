import cn from "@/utils/clsx";
import { motion } from "framer-motion";
import { IoIosArrowRoundForward } from "react-icons/io";

interface Props {
  text: string;
  onMessage(prompt: string): void;
  index: number;
}

function MessageExample({ text, index, onMessage }: Props) {
  function onClick() {
    onMessage(text);
  }

  const delay = index * 0.1;

  return (
    <motion.button
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        delay,
        type: "spring",
        damping: 20,
        stiffness: 600,
        restDelta: 0.0001,
        restSpeed: 0.0001,
      }}
      className={cn(
        "block cursor-pointer rounded-xl p-2",
        "border-none bg-quinary",
        "text-[13px] outline-none duration-200 text-secondary",
        "hover:bg-hover sm:py-4 duration-200"
      )}
      onClick={onClick}
    >
      <span>{text}</span>
      <span className="float-right mt-0.5 ml-1">
        <IoIosArrowRoundForward className="size-4" />
      </span>
    </motion.button>
  );
}

export default MessageExample;
