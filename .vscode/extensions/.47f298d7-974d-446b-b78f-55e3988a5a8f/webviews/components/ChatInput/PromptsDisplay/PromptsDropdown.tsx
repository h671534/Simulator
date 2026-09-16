import { useDashboardPageContext } from "@/context/DashboardPageContext";
import { Dropdown } from "antd";
import { PropsWithChildren, useEffect } from "react";
import { useMessageInputContext } from "../../../context/MessageInputContext";
import { usePromptsDropdown } from "../../../context/PromptsDropdownContext";
import Prompts from "./Prompts";

function PromptsDropdown({ children }: PropsWithChildren) {
  const promptsDropdown = usePromptsDropdown();
  const { messageText, setMessageText } = useMessageInputContext();
  const { dashboardPage } = useDashboardPageContext();
  const enablePromptLibrary = dashboardPage.page === "chatWithAI";

  useEffect(() => {
    if (!enablePromptLibrary) return;

    const shouldDisplayPrompts =
      messageText.endsWith(" /") ||
      (messageText.length === 1 && messageText === "/");

    if (shouldDisplayPrompts) promptsDropdown.onMainOpen();
    else promptsDropdown.onMainClose();
  }, [messageText]);

  const onClose = () => {
    if (messageText.endsWith("/")) {
      setMessageText((prev) => prev.slice(0, -1));
    }
    promptsDropdown.onMainClose();
    promptsDropdown.onChildClose();
  };

  return (
    <Dropdown
      open={promptsDropdown.mainOpen}
      className="prompts-dropdown"
      placement="top"
      arrow={{ pointAtCenter: true }}
      align={{
        offset: [0, -12],
      }}
      dropdownRender={() => <Prompts onClose={onClose} />}
    >
      <div className="relative flex-1">{children}</div>
    </Dropdown>
  );
}

export default PromptsDropdown;
