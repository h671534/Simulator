import { Variants, motion } from "framer-motion";
import { AiOutlineLoading } from "react-icons/ai";

const variants: Variants = {
  hidden: {
    scale: 0,
  },
  visible: {
    scale: 1,
  },
};

interface Props {
  title: string;
}

function ScreenLoadingDisplay({ title }: Props) {
  return (
    <motion.div
      className="grid h-full w-full place-items-center"
      variants={variants}
      initial="hidden"
      animate="visible"
    >
      <div className="flex flex-col items-center gap-3 text-text-primary">
        <p className="font-medium">{title}</p>
        <AiOutlineLoading className="size-5 animate-spin" />
      </div>
    </motion.div>
  );
}

export default ScreenLoadingDisplay;
