import clsx from "@/utils/clsx";

interface Props {
  onStop(reason?: string): void;
}

function StopGeneratingButton({ onStop }: Props) {
  return (
    <button
      onClick={() => onStop("stopped generating")}
      className={clsx(
        "text-sm py-1 px-2 duration-150",
        "bg-gray-800 border border-gray-500 text-gray-100 rounded",
        "hover:bg-gray-900 hover:shadow-lg active:shadow-md"
      )}
    >
      Stop Generating
    </button>
  );
}

export default StopGeneratingButton;
