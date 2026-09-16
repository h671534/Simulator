import { motion } from "framer-motion";
import { IoIosArrowRoundForward } from "react-icons/io";

interface Props {
  text: string;
  onMessage(prompt: string): void;
  index: number;
}

function MessageExample({ text, index, onMessage }: Props) {
  const onClick = () => {
    onMessage(text);
  };

  const delay = index * 0.1;

  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay,
      }}
      className="flex items-center cursor-pointer rounded-xl px-4 text-[13px] outline-none 
      text-text-muted hover:bg-interactive-secondary-hover py-4"
      onClick={onClick}
    >
      <span>{text}</span>
      <span className="mt-0.5 ml-1">
        <IoIosArrowRoundForward className="size-4" />
      </span>
    </motion.button>
  );
}

export default MessageExample;
