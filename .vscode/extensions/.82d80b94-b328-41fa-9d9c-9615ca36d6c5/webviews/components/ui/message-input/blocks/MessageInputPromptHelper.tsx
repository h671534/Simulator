import { Popover, Tooltip } from "antd";
import { useState } from "react";
import { FaWandMagicSparkles } from "react-icons/fa6";
import PromptsPopover from "./prompt-helper/PromptsPopover";

function MessageInputPromptHelper() {
  const [open, setOpen] = useState(false);

  function onClick() {
    setOpen(!open);
  }

  function onClose() {
    setOpen(false);
  }

  return (
    <Popover
      content={<PromptsPopover onClose={onClose} />}
      open={open}
      onOpenChange={setOpen}
      placement="topLeft"
      trigger="click"
    >
      <Tooltip title="Prompts" placement="topLeft">
        <button
          id="prompts-display-button"
          className="shrink-0 rounded-md text-text-primary flex items-center justify-center gap-1.5 p-1 
          px-2 cursor-pointer border border-border-primary outline-none hover:bg-interactive-secondary-hover"
          onClick={onClick}
        >
          <FaWandMagicSparkles className="size-3" />
          <span className="block text-[11px] font-semibold truncate">
            Prompts
          </span>
        </button>
      </Tooltip>
    </Popover>
  );
}

export default MessageInputPromptHelper;
