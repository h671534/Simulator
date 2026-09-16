import { prompts } from "@/core/data/prompts";
import { Tooltip } from "antd";
import { GrFormClose } from "react-icons/gr";
import SinglePrompt from "./SinglePrompt";

interface PromptsPopoverProps {
  onClose: () => void;
}

function PromptsPopover({ onClose }: PromptsPopoverProps) {
  return (
    <div className="bg-surface-secondary rounded-lg overflow-clip w-max">
      <div className="max-h-64 max-w-64 overflow-y-auto thin-scrollbar">
        <div className="flex items-center justify-between py-2 pl-4 pr-3 sticky bg-surface-secondary">
          <h3 className="text-text-primary text-sm font-semibold">Prompts</h3>
          <Tooltip title="Close" placement="top">
            <button
              className="text-text-primary p-1 hover:bg-interactive-secondary-hover rounded-md"
              onClick={onClose}
            >
              <GrFormClose className="size-4" />
            </button>
          </Tooltip>
        </div>
        <div className="flex-1 flex flex-col gap-1 p-2 pt-0">
          {prompts.map((prompt) => (
            <SinglePrompt
              key={prompt.name}
              onCloseMain={onClose}
              prompt={prompt}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default PromptsPopover;
