import { quotaHeaderMap, quotaIconMap } from "@/constants";
import { useSelectedModelStore } from "@/store/chatInput/selectedModelStore";
import { Variants, motion } from "framer-motion";
import { OpenAIModels } from "../../../types";
import clsx from "../../../utils/clsx";

interface Props {
  model: OpenAIModels;
  isSelected: boolean;
  onClose(): void;
}

const variants: Variants = {
  hidden: {
    y: 10,
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.1,
    },
  },
};

function OpenAIModelItem({ model, isSelected, onClose }: Props) {
  const selectModel = useSelectedModelStore((state) => state.selectModel);

  function onClick() {
    onClose();
    selectModel(model);
  }

  return (
    <motion.button
      variants={variants}
      className={clsx(
        "flex items-center gap-2 px-2 py-2 rounded-md",
        "cursor-pointer duration-100 hover:bg-hover",
        isSelected ? "bg-hover text-primary" : "text-primary"
      )}
      onClick={onClick}
    >
      <img
        src={quotaIconMap[model]}
        alt={`${quotaHeaderMap[model]} icon`}
        className="w-4 h-4 rounded-full"
      />
      <span className="text-xs font-semibold">{quotaHeaderMap[model]}</span>
    </motion.button>
  );
}

export default OpenAIModelItem;
