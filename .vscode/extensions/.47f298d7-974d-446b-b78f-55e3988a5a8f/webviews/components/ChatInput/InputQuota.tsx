import { useMessageInputContext } from "../../context/MessageInputContext";
import clsx from "../../utils/clsx";
import { inputMaxLength } from "./SendMessageInput";

function InputQuota() {
  const { messageText } = useMessageInputContext();

  return (
    <div
      className={clsx(
        "flex items-center gap-0.5 text-xs px-2 py-1 opacity-80",
        "font-semibold duration-200",
        messageText.length >= inputMaxLength ? "text-red-800" : "text-gray-400"
      )}
    >
      <span>{messageText.length}</span>
    </div>
  );
}

export default InputQuota;
