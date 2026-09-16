import { FormEvent } from "react";
import { BiCheck, BiX } from "react-icons/bi";

interface Props {
  onCancel: (e: FormEvent) => void;
  onSave: (e: FormEvent) => void;
}

function CommitActions({ onCancel, onSave }: Props) {
  return (
    <div className="flex items-center h-max gap-1">
      <button
        className="cursor-pointer rounded p-1 text-gray-400 duration-100 hover:bg-quinary 
            hover:text-secondary"
        onClick={onSave}
      >
        <BiCheck className="size-4" />
      </button>
      <button
        className="cursor-pointer rounded p-1 text-gray-400 duration-100 hover:bg-quinary 
            hover:text-secondary"
        onClick={onCancel}
      >
        <BiX className="size-4" />
      </button>
    </div>
  );
}

export default CommitActions;
