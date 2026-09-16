import { quotaIconMap } from "@/constants";
import { useSelectedModelStore } from "@/store/chatInput/selectedModelStore";
import { motion } from "framer-motion";
import { memo } from "react";
import MessageExample from "./MessageExample";

const examples = [
  "Explain quantum computing in simple terms",
  "Got any creative ideas for a birthday?",
  "How do I make an HTTP request in Javascript?",
  "Advice me about healty daily routines",
];

interface Props {
  onMessage(prompt: string): void;
}

function MessageExamples({ onMessage }: Props) {
  const model = useSelectedModelStore((state) => state.model);

  return (
    <div className="h-full max-w-[700px] mx-auto grid place-content-center scrollbar-none min-h-0">
      <div className="flex flex-col items-center gap-2">
        <motion.img
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          exit={{ y: -10 }}
          transition={{ duration: 0.5 }}
          src={quotaIconMap[model]}
          alt={model}
          className="size-10 rounded-full"
        />
        <p className="text-secondary text-xl text-center font-medium mb-2">
          How can I assist you today ?
        </p>
      </div>
      <div className="w-full flex flex-col items-center gap-3 scrollbar-none p-2 md:p-4">
        {examples.map((text, i) => (
          <MessageExample key={i} onMessage={onMessage} text={text} index={i} />
        ))}
      </div>
    </div>
  );
}

export default memo(MessageExamples);
