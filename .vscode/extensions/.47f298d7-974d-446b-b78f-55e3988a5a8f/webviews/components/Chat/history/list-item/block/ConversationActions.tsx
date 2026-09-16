import { FormEvent } from "react";
import { BiEditAlt, BiTrash } from "react-icons/bi";

interface Props {
  onDelete: (e: FormEvent) => void;
  onEdit: (e: FormEvent) => void;
}

function ConversationActions({ onDelete, onEdit }: Props) {
  return (
    <div className="opacity-0 w-0 h-max group-hover:opacity-100 group-hover:w-max flex items-center gap-1">
      <button
        className="cursor-pointer rounded p-1 text-gray-400 duration-100 hover:bg-quinary 
            hover:text-secondary"
        onClick={onEdit}
      >
        <BiEditAlt className="size-4" />
      </button>
      <button
        className="cursor-pointer rounded p-1 text-gray-400 duration-100 hover:bg-quinary 
            hover:text-secondary"
        onClick={onDelete}
      >
        <BiTrash className="size-4" />
      </button>
    </div>
  );
}

export default ConversationActions;
