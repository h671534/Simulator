import { Tooltip } from "antd";
import React from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { BsSend } from "react-icons/bs";
import { FaRegStopCircle } from "react-icons/fa";
import { useMessageInputContext } from "../../context/MessageInputContext";
import { inputMaxLength } from "./SendMessageInput";

interface Props {
  isLoading: boolean;
  canBeStopped: boolean;
  onStopGenerating(): void;
}

function SendButton({ isLoading, canBeStopped, onStopGenerating }: Props) {
  const { messageText } = useMessageInputContext();

  const isDisabled =
    messageText.length >= inputMaxLength ||
    messageText.replace(/\n/gi, "") === "";

  return canBeStopped ? (
    <Tooltip title="Stop generating" placement="topRight">
      <button
        onClick={onStopGenerating}
        className="rounded-md p-1 text-red-600 hover:text-red-800 cursor-pointer animate-pulse active:scale-95"
      >
        <FaRegStopCircle className="size-5" />
      </button>
    </Tooltip>
  ) : isLoading ? (
    <AiOutlineLoading3Quarters className="size-5 animate-spin" />
  ) : (
    <button
      disabled={isDisabled}
      type="submit"
      className="rounded-md p-1 text-gray-200 enabled:bg-green-400 enabled:text-white 
      disabled:cursor-not-allowed disabled:text-gray-600"
    >
      <BsSend className="size-5" />
    </button>
  );
}

export default React.memo(SendButton);
