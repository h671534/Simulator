import { useChatStore } from "@/lib/store/chat/useChatStore";
import useRouterStore from "@/lib/store/routerStore";
import { motion, Variants } from "framer-motion";
import { memo } from "react";
import RowItemElement from "./RowItemElement";

const variants: Variants = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: 1,
  },
};

function RowItems() {
  const conversation = useChatStore((state) => state.conversation);
  const rowItems = useChatStore((state) => state.rowItems);

  const { params } = useRouterStore();

  const chatId = params.chatId ?? null;

  return (
    <motion.div
      className="grow flex flex-col gap-4 p-4 pr-2 w-full min-w-0"
      variants={variants}
      initial="initial"
      animate="animate"
      key={chatId}
    >
      {conversation &&
        rowItems.map((rowItem) => (
          <RowItemElement
            key={rowItem.id}
            model={conversation?.model}
            rowItem={rowItem}
          />
        ))}
    </motion.div>
  );
}

export default memo(RowItems);
