import Video from "@/components/ui/Video";
import GetBot from "@/lib/types/app.types";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { PromptHelper } from "./types";

interface Props {
  media: GetBot.Media;
  promptHelpers: PromptHelper[];
  onClear(): void;
}

function VideoAttachment({ media, promptHelpers, onClear }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <div className="py-2 rounded-lg flex gap-2 w-max max-w-[min(400px,100%)]">
        <motion.div
          initial={{
            opacity: 0,
            x: -10,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          className="flex flex-col gap-2 truncate"
        >
          <Video name={media.name} src={media.url} key={media.size} />
        </motion.div>
        <button
          className="p-0.5 rounded-full bg-red-400 text-gray-50 h-max
hover:bg-red-500 duration-200 cursor-pointer"
          onClick={onClear}
        >
          <X className="size-3" />
        </button>
      </div>
      <div className="flex items-center gap-2">
        {promptHelpers.map((promptHelper, i) => (
          <motion.button
            key={promptHelper.name}
            onClick={promptHelper.onClick}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.2 }}
            className="flex items-center gap-1 text-xs py-1 px-2 rounded-md hover:bg-accent"
          >
            {promptHelper.icon}
            <span>{promptHelper.name}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export default VideoAttachment;
