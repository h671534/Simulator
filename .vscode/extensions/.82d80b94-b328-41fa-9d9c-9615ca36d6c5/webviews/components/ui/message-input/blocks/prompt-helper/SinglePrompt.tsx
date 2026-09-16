import { prompts } from "@/core/data/prompts";
import {
  PromptItemType,
  useChatSettings,
} from "@/lib/store/chat/useChatSettingsStore";
import clsx from "@/lib/utils/clsx";
import { Dropdown } from "antd";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { BsStars } from "react-icons/bs";
import PromptItemContent from "./PromptItemContent";

interface SinglePromptProps {
  prompt: (typeof prompts)[number];
  onCloseMain: () => void;
}

function SinglePrompt({ prompt, onCloseMain }: SinglePromptProps) {
  const [childOpen, setChildOpen] = useState("");
  const promptItem = useChatSettings((state) => state.promptItem);
  const setChatSettings = useChatSettings((state) => state.setChatSettings);

  const isExtensible = prompt.params != null;

  function onClick() {
    if (isExtensible) {
      setChildOpen(childOpen === prompt.name ? "" : prompt.name);
      return;
    }

    onSubmit({ name: prompt.name, prompt: prompt.prompt, id: prompt.id });
  }

  function onSubmit(promptItem: PromptItemType) {
    setChatSettings({ promptItem });
    onCloseMain();
    setChildOpen("");
  }

  const isSelected = prompt.name === promptItem?.name;

  const content = (
    <div
      onClick={onClick}
      className={clsx(
        "flex items-center gap-2 cursor-pointer text-text-primary p-2 hover:bg-interactive-secondary-hover rounded",
        isSelected && "bg-interactive-secondary-active"
      )}
    >
      <BsStars className="size-4" />
      <p className="text-xs font-semibold text-text-primary">{prompt.name}</p>
      {isExtensible && (
        <ChevronRight className="ml-auto size-3.5 text-text-primary" />
      )}
    </div>
  );

  const isOpen = childOpen === prompt.name;

  if (isExtensible) {
    return (
      <Dropdown
        placement="bottomRight"
        destroyPopupOnHide
        open={isOpen}
        dropdownRender={() => (
          <PromptItemContent
            prompt={prompt}
            onSubmit={onSubmit}
            onClose={() => setChildOpen("")}
          />
        )}
      >
        {content}
      </Dropdown>
    );
  }

  return content;
}

export default SinglePrompt;
