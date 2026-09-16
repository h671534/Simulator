import { Tooltip } from "antd";
import { GrFormClose } from "react-icons/gr";
import { usePromptsDropdown } from "../../../context/PromptsDropdownContext";
import { prompts } from "../../../data/prompts";
import useClickOutside from "../../../hooks/useClickOutside";
import clsx from "../../../utils/clsx";
import Prompt from "./Prompt";

interface Props {
  onClose: () => void;
}

function Prompts({ onClose }: Props) {
  const promptsDropdown = usePromptsDropdown();

  const [container] = useClickOutside<HTMLDivElement>(() => {
    if (promptsDropdown.mainOpen) onClose();
  }, [promptsDropdown.mainOpen]);

  return (
    <div
      ref={container}
      className={clsx(
        "flex flex-col gap-2 bg-quinary max-w-[220px]",
        "rounded-lg shadow-all max-h-[250px] py-2 px-1 border border-gray-700"
      )}
    >
      <div className="flex items-center justify-between px-2">
        <h3 className="text-secondary text-sm font-semibold">Prompts</h3>
        <Tooltip title="Close" placement="top">
          <button
            className="text-secondary p-1 hover:bg-hover rounded-md"
            onClick={onClose}
          >
            <GrFormClose className="w-4 h-4" />
          </button>
        </Tooltip>
      </div>
      <div
        className={clsx(
          "flex-1 flex flex-col gap-1",
          "overflow-y-auto scrollbar scrollbar-w-1"
        )}
      >
        {prompts.map((prompt) => (
          <Prompt key={prompt.name} onCloseMain={onClose} prompt={prompt} />
        ))}
      </div>
    </div>
  );
}

export default Prompts;
