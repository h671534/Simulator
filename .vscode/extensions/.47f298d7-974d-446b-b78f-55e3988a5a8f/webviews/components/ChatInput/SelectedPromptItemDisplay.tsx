import { BsStars } from "react-icons/bs";
import { MdClose } from "react-icons/md";
import { usePromptLibrary } from "../../context/PromptLibraryContext";
import clsx from "../../utils/clsx";

function SelectedPromptItemDisplay() {
  const { item, onPromptItemChange } = usePromptLibrary();

  if (!item) return null;

  return (
    <div className="flex items-center gap-2">
      <div
        className={clsx(
          "group flex items-center gap-1 rounded-full p-1 px-3 border border-gray-700",
          "w-max cursor-pointer select-none bg-tertiary text-secondary"
        )}
      >
        <BsStars className="w-3 h-3" />
        <span className="font-semibold text-xs">{item.name}</span>
      </div>
      <button
        onClick={() => onPromptItemChange(null)}
        className={clsx(
          "bg-tertiary duration-200 rounded-full p-0.5",
          "hover:bg-hover flex-shrink-0"
        )}
      >
        <MdClose className="w-4 h-4" />
      </button>
    </div>
  );
}

export default SelectedPromptItemDisplay;
