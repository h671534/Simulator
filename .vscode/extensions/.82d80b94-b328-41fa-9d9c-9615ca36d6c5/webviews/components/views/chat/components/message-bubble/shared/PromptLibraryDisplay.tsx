import { prompts } from "@/core/data/prompts";
import GetBot from "@/lib/types/app.types";
import { FaWandMagicSparkles } from "react-icons/fa6";

interface Props {
  msg: GetBot.Message;
}

function PromptLibraryDisplay({ msg }: Props) {
  function getMeta() {
    if (!msg.meta) return null;

    try {
      return JSON.parse(msg.meta) as GetBot.MessageMeta;
    } catch (error) {
      return null;
    }
  }

  const meta = getMeta();

  if (meta == null) return null;

  let item: { name: string; key?: string; id: string } | null = null;

  if (meta.promptLibraryItemId) {
    item = prompts.find((item) => item.id === meta.promptLibraryItemId) ?? null;
  }

  item = item ?? meta.attachmentPrompt ?? null;

  if (!item) return null;

  return (
    <div
      className="group flex items-center gap-1 rounded-full py-1.5 px-3
      w-max cursor-pointer select-none bg-indigo-500 font-semibold"
    >
      <FaWandMagicSparkles className="size-3 text-gray-100 shrink-0" />
      <p className="text-gray-100 font-semibold block text-xs">
        {"key" in item ? item.key : item.name}
      </p>
    </div>
  );
}

export default PromptLibraryDisplay;
