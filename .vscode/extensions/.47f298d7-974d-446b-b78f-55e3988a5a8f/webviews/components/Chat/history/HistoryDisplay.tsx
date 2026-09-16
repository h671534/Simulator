import { useQuery } from "@tanstack/react-query";
import { Variants, motion } from "framer-motion";
import { MouseEvent, useEffect, useRef, useState } from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { VscEyeClosed } from "react-icons/vsc";
import { getConversations } from "../../../api/conversations";
import { quotaIconMap } from "../../../constants";
import { useDashboardPageContext } from "../../../context/DashboardPageContext";
import { useHistoryDisplayContext } from "../../../context/HistoryDisplayContext";
import useUserQuery from "../../../hooks/useUserQuery";
import { Conversation } from "../../../types";
import clsx from "../../../utils/clsx";
import HistoryContainer from "./HistoryContainer";
import ListItem from "./list-item/ListItem";

const variants: Variants = {
  visible: {
    y: 0,
    transition: {
      duration: 0.25,
    },
  },
  hidden: {
    y: "101%",
    transition: {
      duration: 0.25,
    },
  },
};

function HistoryDisplay() {
  const { isOpen, onClose } = useHistoryDisplayContext();

  const domNode = useRef<HTMLDivElement | null>(null);

  function onClick(e: MouseEvent) {
    if ((domNode.current as any).contains(e.target as any)) return;

    onClose();
  }

  const [conversations, setConversations] = useState<Conversation[]>([]);

  const userQuery = useUserQuery();

  const { dashboardPage, onPageChange } = useDashboardPageContext();

  const conversationsQuery = useQuery({
    queryKey: ["conversations"],
    queryFn: getConversations,
    enabled: !userQuery.isLoading && !!userQuery.data,
  });

  function onDeleteConversation(conId: string) {
    setConversations((prev) => prev.filter((c) => c.id !== conId));

    if (conId === dashboardPage.payload?.chatId) {
      onPageChange("chatWithAI", null);
    }
  }

  function onUpdateConversation(conId: string, title: string) {
    setConversations((prev) => {
      return prev.map((c) => {
        if (c.id === conId) return { ...c, title };
        return c;
      });
    });
  }

  useEffect(() => {
    setConversations(conversationsQuery.data ?? []);
  }, [conversationsQuery.data]);

  return (
    <div
      onClick={onClick}
      className={clsx(
        "fixed inset-0 bg-black/40 z-[20000] duration-200",
        isOpen
          ? "pointer-events-auto opacity-100 backdrop-blur-sm"
          : "pointer-events-none opacity-0"
      )}
    >
      <motion.div
        className="fixed bottom-0 left-0 w-full"
        variants={variants}
        initial="hidden"
        animate={isOpen ? "visible" : "hidden"}
      >
        <div
          ref={domNode}
          className="w-full h-[500px] rounded-t-2xl bg-quinary"
        >
          {conversationsQuery.isLoading ? (
            <div className="w-full h-full grid place-items-center">
              <div className="flex flex-col items-center gap-2 text-secondary">
                <p className="font-medium">Searching for history</p>
                <AiOutlineLoading3Quarters className="size-4 animate-spin" />
              </div>
            </div>
          ) : conversations.length === 0 ? (
            <div className="w-full h-full grid place-items-center">
              <div className="flex items-center gap-2 text-secondary">
                <VscEyeClosed className="w-5 h-5" />
                <p className="font-medium">No history found</p>
              </div>
            </div>
          ) : (
            <HistoryContainer>
              {conversations.map((con) => (
                <ListItem
                  key={con.id}
                  conversation={con}
                  isSelected={dashboardPage.payload?.chatId === con.id}
                  onDeleteConversation={onDeleteConversation}
                  onUpdateConversation={onUpdateConversation}
                  conversationItemIcon={
                    <img
                      src={quotaIconMap[con.model]}
                      alt={con.model}
                      loading="lazy"
                      decoding="async"
                      className="w-5 h-5 rounded-full"
                    />
                  }
                />
              ))}
            </HistoryContainer>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default HistoryDisplay;
