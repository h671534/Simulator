import { useDashboardPageContext } from "@/context/DashboardPageContext";
import { Tooltip } from "antd";
import { FaWandMagicSparkles } from "react-icons/fa6";
import { useMessageInputContext } from "../../context/MessageInputContext";

function PromptHelperButton() {
  const { setMessageText, messageText } = useMessageInputContext();
  const { dashboardPage } = useDashboardPageContext();
  const enablePromptLibrary = dashboardPage.page === "chatWithAI";

  function onClick() {
    if (messageText.endsWith("/")) {
      return setMessageText(messageText.slice(0, -1));
    }

    if (messageText.length === 0) {
      setMessageText("/");
      return;
    }

    setMessageText(messageText + " /");
  }

  if (!enablePromptLibrary) return null;

  return (
    <Tooltip title="Prompts" placement="topLeft">
      <button
        id="prompts-display-button"
        className="p-1 hover:bg-hover rounded-md"
        onClick={onClick}
      >
        <FaWandMagicSparkles className="w-4 h-4 text-violet-400" />
      </button>
    </Tooltip>
  );
}

export default PromptHelperButton;
