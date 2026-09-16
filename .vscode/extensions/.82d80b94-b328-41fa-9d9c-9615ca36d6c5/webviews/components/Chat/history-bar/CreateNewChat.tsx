import { useChatStore } from "@/lib/store/chat/useChatStore";
import useRouterStore from "@/lib/store/routerStore";
import useHistoryBar from "@/lib/store/sidebar/historyBarStore";
import { BsPlusLg } from "react-icons/bs";

function CreateNewChat() {
  const onClose = useHistoryBar((state) => state.onClose);
  const setView = useRouterStore((state) => state.setView);
  const resetState = useChatStore((state) => state.reset);

  const handleClick = () => {
    setView("chatView", {});
    resetState();
    onClose();
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-3 h-10 truncate text-text-primary text-sm px-4
      hover:bg-interactive-secondary-hover rounded-lg shrink-0"
    >
      <BsPlusLg className="size-4 shrink-0" />
      <span className="font-medium block">New Chat</span>
    </button>
  );
}

export default CreateNewChat;
