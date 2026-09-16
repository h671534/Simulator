import { IoClose } from "react-icons/io5";

function CloseButton({ onDisable }: { onDisable(): void }) {
  return (
    <span
      onClick={onDisable}
      className="absolute -right-1 -top-1 rounded-full p-0.5 bg-gray-50 cursor-pointer
              hover:bg-gray-200 duration-200 z-10"
    >
      <IoClose className="size-4 text-gray-700" />
    </span>
  );
}

export default CloseButton;
