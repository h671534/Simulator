import { quotaHeaderMap, quotaIconMap } from "@/core/data/models";
import { OpenAIModels } from "@/lib/types/app.types";
import clsx from "@/lib/utils/clsx";
import { motion, Variants } from "framer-motion";
import { RiStarFill } from "react-icons/ri";

interface Props {
  model: OpenAIModels;
  isSelected: boolean;
  description: string;
  cost: number;
  onClose(): void;
  onModelChange(model: OpenAIModels): void;
}

const variants: Variants = {
  hidden: {
    x: -10,
    opacity: 0,
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      delay: 0.1,
    },
  },
};

function OpenAIModelItem({
  model,
  description,
  isSelected,
  cost,
  onClose,
  onModelChange,
}: Props) {
  function onClick() {
    onClose();
    onModelChange(model);
  }

  return (
    <motion.button
      variants={variants}
      initial="hidden"
      animate="visible"
      whileTap={{ scale: 0.98 }}
      className={clsx(
        "inline-flex items-center gap-2 px-2 h-8 text-xs text-left w-full",
        "rounded-lg shrink-0 hover:bg-interactive-secondary-hover active:bg-interactive-secondary-active",
        isSelected && "bg-interactive-secondary-active"
      )}
      onClick={onClick}
    >
      <img
        src={quotaIconMap[model]}
        alt={`${quotaHeaderMap[model]} icon`}
        width={12}
        height={12}
        className="size-3 rounded-full"
      />

      <span className="truncate">{quotaHeaderMap[model]}</span>

      <span className="inline-flex items-center gap-1 ml-auto text-xs font-medium text-text-primary">
        {cost} <RiStarFill className="size-3" />
      </span>
    </motion.button>
  );
}

export default OpenAIModelItem;
