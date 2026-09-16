import { MdClose } from "react-icons/md";
import { useReferMessageContext } from "../../context/ReferMessageContext";
import clsx from "../../utils/clsx";

function PromptTitleDisplay() {
  const { referMessage, setReferMessage } = useReferMessageContext();

  function onClose() {
    setReferMessage(null);
  }

  if (!referMessage) return null;

  return (
    <div className="w-full flex items-center gap-2">
      <div
        className={clsx(
          "py-1 px-2 max-h-[42px] line-clamp-2 flex-1 select-none border border-gray-700",
          "bg-tertiary text-secondary overflow-hidden rounded-lg"
        )}
        style={{ maxWidth: "min(100%, 400px)" }}
      >
        <p className="text-ellipsis text-xs">{referMessage.prompt}</p>
      </div>
      <button
        onClick={onClose}
        className={clsx(
          "text-secondary bg-tertiary duration-200 rounded-full p-0.5",
          "hover:bg-hover flex-shrink-0"
        )}
      >
        <MdClose className="w-4 h-4" />
      </button>
    </div>
  );
}

export default PromptTitleDisplay;
