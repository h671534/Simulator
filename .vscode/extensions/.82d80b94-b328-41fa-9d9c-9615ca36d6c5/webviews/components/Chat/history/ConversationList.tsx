import {
  deleteConversationApi,
  editConversationTitleApi,
} from "@/api/conversations";
import { quotaHeaderMap } from "@/core/data/models";
import { useChatStore } from "@/lib/store/chat/useChatStore";
import { useModalStore } from "@/lib/store/modalStore";
import useRouterStore from "@/lib/store/routerStore";
import useHistoryBar from "@/lib/store/sidebar/historyBarStore";
import { useToastStore } from "@/lib/store/toastStore";
import GetBot from "@/lib/types/app.types";
import cn from "@/lib/utils/clsx";
import { formatErrorMessage } from "@/lib/utils/format-error-message";
import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Edit2, Trash } from "lucide-react";
import { memo } from "react";

export enum EditState {
  EDIT = "EDIT",
  DELETE = "DELETE",
  IDLE = "IDLE",
}

interface Props {
  conversations: GetBot.ConversationWithLastMessage[];
  onOptimisticDelete(conId: string): void;
  onOptimisticEdit(conId: string, title: string): void;
}

function ConversationsList({
  conversations,
  onOptimisticDelete,
  onOptimisticEdit,
}: Props) {
  const chatId = useChatStore((state) => state.conversation?.id);

  const onCloseHistoryBar = useHistoryBar((state) => state.onClose);

  const setView = useRouterStore((state) => state.setView);

  const toastError = useToastStore((state) => state.error);

  const openModal = useModalStore((state) => state.onOpen);

  const conversationDelete = useMutation({
    mutationFn: deleteConversationApi,
    onError(error: any) {
      toastError({
        message: error.message || "Something went wrong, please try again ..",
      });
    },
    onSuccess(_, con_id) {
      if (chatId === con_id) {
        setView("chatView", {});
      }

      onOptimisticDelete(con_id);
    },
  });

  const conversationUpdate = useMutation({
    mutationFn: editConversationTitleApi,
    onSuccess(_, { con_id, title }) {
      onOptimisticEdit(con_id, title);
    },
    onError(err) {
      toastError({
        message: formatErrorMessage(err.message),
      });
    },
  });

  function onEdit(conId: string, conTitle: string) {
    openModal({
      type: "editConversationTitle",
      data: {
        title: conTitle,
      },
      async onSuccess(title) {
        await conversationUpdate.mutateAsync({ con_id: conId, title });
      },
    });
  }

  function onDelete(conId: string) {
    openModal({
      type: "confirm",
      title: "Are you sure to delete conversation ?",
      async onSuccess() {
        await conversationDelete.mutateAsync(conId);
      },
    });
  }

  function onClick(id: string) {
    setView("chatView", { chatId: id });
    onCloseHistoryBar();
  }

  return (
    <>
      {conversations.map((con) => (
        <motion.div
          key={con.id}
          role="navigation"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          onClick={() => onClick(con.id)}
          className={cn(
            "group flex gap-2 cursor-pointer hover:bg-interactive-secondary-hover p-2 rounded-lg bg-surface-primary",
            con.id === chatId && "bg-interactive-secondary-active"
          )}
        >
          <div className="flex flex-col gap-1 grow min-w-0">
            <p className="text-xs text-text-muted">
              {quotaHeaderMap[con.model]}
            </p>
            <p className="text-sm font-medium truncate text-text-primary">
              {con.title}
            </p>
            <p className="line-clamp-2 text-xs text-text-muted">
              {con.last_message.prompt}
            </p>
          </div>

          <div className="flex ml-auto h-max shrink-0 gap-2 opacity-0 group-hover:opacity-100">
            <button
              className="h-max text-text-muted hover:text-text-primary"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(con.id, con.title);
              }}
            >
              <Edit2 className="size-4" />
            </button>
            <button
              className="h-max text-text-muted hover:text-text-error"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(con.id);
              }}
            >
              <Trash className="size-4" />
            </button>
          </div>
        </motion.div>
      ))}
    </>
  );
}

export default memo(ConversationsList);
