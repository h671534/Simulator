import { Dropdown } from "antd";
import { BsStars } from "react-icons/bs";
import { MdKeyboardArrowRight } from "react-icons/md";
import { useMessageInputContext } from "../../../context/MessageInputContext";
import {
  PromptItem as PromptItemType,
  usePromptLibrary,
} from "../../../context/PromptLibraryContext";
import { usePromptsDropdown } from "../../../context/PromptsDropdownContext";
import { prompts } from "../../../data/prompts";
import clsx from "../../../utils/clsx";
import PromptItem from "./PromptItem";

interface Props {
  prompt: (typeof prompts)[number];
  onCloseMain: () => void;
}

function Prompt({ prompt, onCloseMain }: Props) {
  const promptsDropdown = usePromptsDropdown();
  const { item, onPromptItemChange } = usePromptLibrary();
  const { setMessageText, messageText } = useMessageInputContext();

  const isExtensible = prompt.params != null;

  function onClick() {
    if (isExtensible) {
      promptsDropdown.onChildToggle(prompt.name);
      return;
    }

    onSubmit({ name: prompt.name, prompt: prompt.prompt, id: prompt.id });
  }

  function onSubmit(promptItem: PromptItemType) {
    onPromptItemChange(promptItem);
    onCloseMain();
    promptsDropdown.onChildClose();

    // Remove slash from the end
    if (messageText.endsWith("/")) {
      setMessageText(messageText.slice(0, -1));
    }
  }

  const isSelected = prompt.name === item?.name;

  const children = (
    <div
      onClick={onClick}
      className={clsx(
        "flex items-center gap-2 cursor-pointer text-secondary px-2 py-2",
        "duration-100 rounded hover:bg-hover",
        isSelected && "bg-primary"
      )}
    >
      <BsStars className="w-4 h-4" />
      <p className="text-xs font-semibold">{prompt.name}</p>
      {isExtensible && <MdKeyboardArrowRight className="ml-auto w-4 h-4" />}
    </div>
  );

  const isOpen =
    promptsDropdown.mainOpen && promptsDropdown.isChildOpen(prompt.name);

  return (
    <>
      {isExtensible ? (
        <Dropdown
          placement="bottomRight"
          destroyPopupOnHide
          open={isOpen}
          dropdownRender={() => (
            <PromptItem prompt={prompt} onSubmit={onSubmit} />
          )}
        >
          {children}
        </Dropdown>
      ) : (
        children
      )}
    </>
  );
}

export default Prompt;
