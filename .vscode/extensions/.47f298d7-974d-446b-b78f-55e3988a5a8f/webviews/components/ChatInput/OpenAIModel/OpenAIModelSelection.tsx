import { quotaHeaderMap, quotaIconMap } from "@/constants";
import { useSelectedModelStore } from "@/store/chatInput/selectedModelStore";
import { Popover } from "antd";
import { Variants, motion } from "framer-motion";
import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { OpenAIModels } from "../../../types";
import clsx from "../../../utils/clsx";
import OpenAIModelItem from "./OpenAIModelItem";

const models: OpenAIModels[] = [
  "gpt-3.5",
  "gpt-4",
  "gpt-4-vision",
  "gemini-pro-vision",
  "gemini-pro",
  "claude-3-opus",
  "claude-3-sonnet",
];

const variants: Variants = {
  hidden: {
    scale: 0,
  },
  visible: {
    scale: 1,
    transition: {
      delayChildren: 0.2,
      staggerChildren: 0.1,
    },
  },
};

function OpenAIModelSelection() {
  const [open, setOpen] = useState(false);

  const selectedModel = useSelectedModelStore((state) => state.model);

  const onToggle = () => setOpen(!open);
  const onClose = () => setOpen(false);

  return (
    <Popover
      showArrow={false}
      open={open}
      trigger="click"
      placement="topLeft"
      onOpenChange={setOpen}
      destroyTooltipOnHide
      content={
        <div className="bg-primary rounded-lg max-w-200 overflow-hidden">
          <motion.div
            variants={variants}
            initial="hidden"
            animate="visible"
            className="p-1 w-full bg-quinary"
          >
            <div
              className={clsx(
                "flex flex-col gap-1 p-1 w-full max-h-48 overflow-y-auto",
                "scrollbar-none"
              )}
            >
              {models.map((model) => (
                <OpenAIModelItem
                  key={model}
                  model={model}
                  onClose={onClose}
                  isSelected={selectedModel === model}
                />
              ))}
            </div>
          </motion.div>
        </div>
      }
    >
      <motion.button
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.1 }}
        onClick={onToggle}
        className={clsx(
          "flex items-center justify-center gap-1 p-1 rounded-full cursor-pointer border border-transparent",
          "bg-quinary text-primary duration-200 outline-none w-32",
          "hover:bg-tertiary"
        )}
      >
        <img
          src={quotaIconMap[selectedModel]}
          alt={`${quotaHeaderMap[selectedModel]} icon`}
          className="w-4 h-4 rounded-full"
        />
        <span className="block text-xs font-semibold truncate">
          {quotaHeaderMap[selectedModel]}
        </span>
        <IoIosArrowDown className="self-end w-3 h-3" />
      </motion.button>
    </Popover>
  );
}

export default OpenAIModelSelection;
