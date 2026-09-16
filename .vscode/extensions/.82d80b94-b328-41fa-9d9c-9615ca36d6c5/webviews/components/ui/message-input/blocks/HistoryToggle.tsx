import useHistoryBar from "@/lib/store/sidebar/historyBarStore";
import { Tooltip } from "antd";
import { MdHistory } from "react-icons/md";

function HistoryToggle() {
  const { onClose, onOpen, isOpen } = useHistoryBar();

  function onClick() {
    if (isOpen) onClose();
    else onOpen();
  }

  return (
    <Tooltip title={isOpen ? "Hide history" : "Show history"}>
      <button
        className="shrink-0 rounded-lg p-1 duration-200 hover:bg-interactive-secondary-hover
        hover:scale-105 active:scale-95 text-text-primary"
        onClick={onClick}
      >
        <MdHistory className="size-4" />
      </button>
    </Tooltip>
  );
}

export default HistoryToggle;
