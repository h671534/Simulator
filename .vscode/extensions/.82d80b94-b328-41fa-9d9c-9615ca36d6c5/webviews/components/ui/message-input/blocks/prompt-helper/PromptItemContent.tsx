import { prompts } from "@/core/data/prompts";
import { PromptItemType } from "@/lib/store/chat/useChatSettingsStore";
import { GrFormClose } from "react-icons/gr";
import PromptItemLanguages from "./PromptItemLanguages";

interface PromptItemProps {
  prompt: (typeof prompts)[number];
  onSubmit: (item: PromptItemType) => void;
  onClose: () => void;
}

function PromptItemContent({ prompt, onSubmit, onClose }: PromptItemProps) {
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

  if (!params) return null;

  return (
    <div
      onMouseDown={(e) => e.stopPropagation()}
      className="flex flex-col gap-2 max-w-[170px] max-h-[200px] rounded-lg py-2 px-1 bg-surface-primary"
    >
      <div className="flex items-center justify-between px-1">
        <h4 className="text-sm font-semibold text-text-primary">
          {prompt.params?.title}
        </h4>
        <button
          className="text-text-primary p-1 hover:bg-interactive-secondary-hover rounded-md"
          onClick={onClose}
        >
          <GrFormClose className="size-4" />
        </button>
      </div>
      {params.type === "languages" ? (
        <PromptItemLanguages onClickItem={onClick} />
      ) : (
        <div className="flex-1 flex flex-col gap-1 overflow-y-auto pr-1 thin-scrollbar">
          {params.items.map((item) => (
            <div
              key={prompt.name + item.value}
              onClick={() => onClick(item)}
              className="flex items-center gap-2 p-2 text-text-primary hover:bg-interactive-secondary-hover rounded cursor-pointer"
            >
              <p className="text-xs font-semibold">{item.value}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PromptItemContent;
