import { FormEvent, ReactNode, useState } from "react";
import {
  deleteConversationApi,
  editConversationTitleApi,
} from "../../../../api/conversations";
import { Conversation } from "../../../../types";

import { quotaHeaderMap } from "../../../../constants";
import { useDashboardPageContext } from "../../../../context/DashboardPageContext";
import { useHistoryDisplayContext } from "../../../../context/HistoryDisplayContext";
import CommitActions from "./block/CommitActions";
import ConversationActions from "./block/ConversationActions";
import ConversationTitle from "./block/ConversationTitle";
import TitleInput from "./block/TitleInput";
import ConversationCreatedAt from "./ConversationCreatedAt";
import ListItemContainer from "./ListItemContainer";

interface Props {
  conversation: Conversation;
  isSelected: boolean;
  conversationItemIcon: ReactNode;
  onUpdateConversation(conId: string, title: string): void;
  onDeleteConversation(conId: string): void;
}

enum EditState {
  EDIT = "EDIT",
  DELETE = "DELETE",
  IDLE = "IDLE",
}

function ListItem({
  conversation,
  onDeleteConversation,
  onUpdateConversation,
  conversationItemIcon,
  isSelected,
}: Props) {
  const [editState, setEditState] = useState(EditState.IDLE);
  const [title, setTitle] = useState(conversation.title);

  const isEditMode = editState === EditState.EDIT;
  const isDeleteMode = editState === EditState.DELETE;
  const isIdle = !isEditMode && !isDeleteMode;

  function call(fn: Function) {
    return (e: React.FormEvent) => {
      e.stopPropagation();
      e.preventDefault();
      fn();
    };
  }

  function onEdit() {
    setEditState(EditState.EDIT);
  }

  function onDelete() {
    setEditState(EditState.DELETE);
  }

  function onCancel() {
    setEditState(EditState.IDLE);
  }

  function onCommit(conId: string, title: string) {
    if (editState === EditState.DELETE) {
      onDeleteConversation(conversation.id);
      deleteConversationApi(conId);
    }

    if (editState === EditState.EDIT) {
      setTitle(title);
      editConversationTitleApi({ conId, title })
        .then(() => onUpdateConversation(conId, title))
        .catch(() => setTitle(conversation.title)); // revert
    }
  }

  const onSave = (con_id: string, title: string) => {
    if (editState === EditState.EDIT) {
      if (title == conversation.title) return onCancel();
      if (title === "") return;
    }
    onCommit(con_id, title);
  };

  const handleCancel = () => {
    if (editState === EditState.EDIT) setTitle(conversation.title);
    onCancel();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(conversation.id, title);
  };

  const { onPageChange } = useDashboardPageContext();
  const historyDisplay = useHistoryDisplayContext();

  function onClick() {
    onPageChange("chatWithAI", { chatId: conversation.id });
    historyDisplay.onClose();
  }

  return (
    <ListItemContainer onClick={onClick} isSelected={isSelected}>
      <div className="flex gap-3 w-full truncate">
        {conversationItemIcon}
        <div className="flex-1 flex flex-col gap-1 truncate">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-medium truncate">
              {quotaHeaderMap[conversation.model]}
            </p>
            <ConversationCreatedAt created_at={conversation.created_at} />
          </div>
          {isEditMode ? (
            <TitleInput
              onSubmit={onSubmit}
              onChange={(e) => setTitle(e.target.value)}
              value={title}
            />
          ) : (
            <ConversationTitle
              className={isSelected ? "from-primary" : "from-quinary"}
              title={conversation.title}
            />
          )}
        </div>
        {!isIdle ? (
          <CommitActions
            onSave={call(() => onSave(conversation.id, title))}
            onCancel={call(() => handleCancel())}
          />
        ) : (
          <ConversationActions
            onDelete={call(onDelete)}
            onEdit={call(onEdit)}
          />
        )}
      </div>
    </ListItemContainer>
  );
}

export default ListItem;
