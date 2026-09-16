import { memo } from "react";
import { AiOutlineLoading } from "react-icons/ai";
import { FiSend } from "react-icons/fi";

interface Props {
  isLoading: boolean;
  isDisabled: boolean;
}

function SendButton({ isLoading, isDisabled }: Props) {
  return (
    <button
      disabled={isDisabled || isLoading}
      type="submit"
      className="rounded-md p-1 duration-200 enabled:text-text-primary enabled:bg-surface-secondary 
      disabled:cursor-not-allowed"
    >
      {isLoading ? (
        <AiOutlineLoading className="size-4 animate-spin" />
      ) : (
        <FiSend className="size-4" />
      )}
    </button>
  );
}

export default memo(SendButton);
