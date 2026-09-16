import { attachmentLabelMap } from "@/lib/constants";
import GetBot from "@/lib/types/app.types";
import { DocType } from "@/lib/utils/fileValidation";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { ReactNode } from "react";
import { PromptHelper } from "./types";

interface Props {
  onClear(): void;
  media: GetBot.Media;
  icon: ReactNode;
  promptHelpers: PromptHelper[];
}

function DocumentAttachment({ onClear, media, icon, promptHelpers }: Props) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <motion.div
          initial={{
            opacity: 0,
            x: -10,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          className="bg-surface-secondary py-2 px-4 rounded-lg flex gap-2 w-max max-w-[min(400px,100%)]"
        >
          {icon}
          <div className="flex flex-col gap-1 truncate">
            <p className="font-medium text-text-primary text-xs truncate">
              {media.name}
            </p>
            <p className="text-[10px] text-text-muted">
              {attachmentLabelMap[media.mimeType as DocType] ?? "Attachment"}
            </p>
          </div>
        </motion.div>
        <button
          className="p-0.5 rounded-full h-max bg-red-400 text-gray-50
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
            className="flex items-center gap-1 text-xs py-1 px-2 rounded-md hover:bg-interactive-secondary-hover"
          >
            {promptHelper.icon}
            <span>{promptHelper.name}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
}

export default DocumentAttachment;
