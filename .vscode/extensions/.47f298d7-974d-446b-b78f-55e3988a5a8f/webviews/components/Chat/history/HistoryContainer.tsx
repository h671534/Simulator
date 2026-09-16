import { Tooltip } from "antd";
import { PropsWithChildren } from "react";
import { CgClose } from "react-icons/cg";
import { useHistoryDisplayContext } from "../../../context/HistoryDisplayContext";

function HistoryContainer({ children }: PropsWithChildren) {
  const { onClose } = useHistoryDisplayContext();

  return (
    <div className="flex flex-col h-full px-2">
      <div className="flex items-center justify-between p-2">
        <p className="font-medium text-lg text-gray-100">History</p>
        <Tooltip title="Close">
          <button
            onClick={onClose}
            className="cursor-pointer duration-200 hover:bg-hover rounded-full p-2"
          >
            <CgClose className="size-5" />
          </button>
        </Tooltip>
      </div>
      <ul className="flex flex-col gap-1 flex-1 min-h-0 overflow-y-auto scrollbar-none py-2">
        {children}
      </ul>
    </div>
  );
}

export default HistoryContainer;
