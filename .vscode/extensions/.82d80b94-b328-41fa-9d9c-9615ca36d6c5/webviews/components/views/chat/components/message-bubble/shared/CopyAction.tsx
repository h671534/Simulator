import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import MessageAction from "./MessageAction";

interface Props {
  prompt: string;
}

function CopyAction({ prompt }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (copied) return;
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
  };

  useEffect(() => {
    let timerId: NodeJS.Timeout;
    if (copied) timerId = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timerId);
  }, [copied]);

  return (
    <MessageAction onClick={handleCopy} title="Copy">
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
    </MessageAction>
  );
}

export default CopyAction;
