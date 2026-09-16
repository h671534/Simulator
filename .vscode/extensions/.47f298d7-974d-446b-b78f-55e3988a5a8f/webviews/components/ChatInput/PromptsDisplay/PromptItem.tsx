import { Tooltip } from "antd";
import { GrFormClose } from "react-icons/gr";
import { PromptItem as PromptItemType } from "../../../context/PromptLibraryContext";
import { usePromptsDropdown } from "../../../context/PromptsDropdownContext";
import { prompts } from "../../../data/prompts";
import PromptItemLanguages from "./PromptItemLanguages";

interface Props {
  prompt: (typeof prompts)[number];
  onSubmit: (item: PromptItemType) => void;
}

function PromptItem({ prompt, onSubmit }: Props) {
  const promptsDropdown = usePromptsDropdown();

  function onClick(item: { value: string }) {
    let message = prompt.prompt;
    message = message.replaceAll("$[{selectedItem}]", item.value);
    onSubmit({
      name: prompt.name,
      prompt: message,
      id: prompt.id,
    });
  }

  const params = prompt.params;

  if (params == null) return null;

  return (
    <div
      onMouseDown={(e) => e.stopPropagation()}
      className="flex flex-col gap-2 max-w-[170px] max-h-[200px] rounded-lg shadow-all py-2 px-1 bg-tertiary"
    >
      <div className="flex items-center justify-between px-2">
        <h4 className="text-sm font-semibold text-secondary">
          {prompt.params?.title}
        </h4>
        <Tooltip title="Close" placement="top">
          <button
            className="text-secondary p-1 hover:bg-hover rounded-md"
            onClick={promptsDropdown.onChildClose}
          >
            <GrFormClose className="w-4 h-4" />
          </button>
        </Tooltip>
      </div>
      {params.type === "languages" ? (
        <PromptItemLanguages onClickItem={onClick} />
      ) : (
        <div className="flex-1 flex flex-col gap-1 overflow-y-auto">
          {params.items.map((item) => (
            <div
              key={prompt.name + item.value}
              onClick={() => onClick(item)}
              className="flex items-center gap-2 px-2 py-2 text-secondary hover:bg-hover rounded cursor-pointer"
            >
              <p className="text-xs font-semibold">{item.value}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PromptItem;
