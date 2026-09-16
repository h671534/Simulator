import { Tooltip } from "antd";
import { MdHistory } from "react-icons/md";
import { useHistoryDisplayContext } from "../../context/HistoryDisplayContext";
import clsx from "../../utils/clsx";

function HistoryTogglerButton() {
  const { onClose, onOpen, isOpen } = useHistoryDisplayContext();

  function onClick() {
    if (isOpen) onClose();
    else onOpen();
  }

  return (
    <Tooltip title={isOpen ? "Hide history" : "Show history"}>
      <button
        className={clsx(
          "shrink-0 rounded-lg p-1 duration-200 text-primary",
          "hover:scale-105 active:scale-95",
          "hover:bg-hover"
        )}
        onClick={onClick}
      >
        <MdHistory className="w-4 h-4" />
      </button>
    </Tooltip>
  );
}

export default HistoryTogglerButton;
