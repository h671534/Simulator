import { quotaIconMap } from "@/core/data/models";
import { useChatSettings } from "@/lib/store/chat/useChatSettingsStore";
import { motion } from "framer-motion";
import React from "react";
import MessageExample from "./MessageExample";

const examples = [
  "Explain quantum computing in simple terms",
  "Got any creative ideas for a birthday?",
  "How do I make an HTTP request in Javascript?",
  "How can I solve difficult problems ?",
];

interface Props {
  onMessage(prompt: string): void;
}

function MessageExamples({ onMessage }: Props) {
  const model = useChatSettings((state) => state.model);

  return (
    <div className="grow shrink-0 py-4 max-w-[700px] mx-auto grid place-content-center min-h-0">
      <div className="flex flex-col items-center gap-2">
        <motion.img
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          src={quotaIconMap[model]}
          alt={model}
          className="size-10 rounded-full"
        />
        <p className="text-text-muted text-xl text-center font-medium mb-2">
          How can I assist you today ?
        </p>
      </div>
      <div className="w-full flex flex-col items-center gap-3 p-2 md:p-4">
        {examples.map((text, i) => (
          <MessageExample key={i} onMessage={onMessage} text={text} index={i} />
        ))}
      </div>
    </div>
  );
}

export default React.memo(MessageExamples);
