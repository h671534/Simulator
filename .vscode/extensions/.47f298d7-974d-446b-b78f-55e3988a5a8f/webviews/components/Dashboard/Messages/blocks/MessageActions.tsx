import { PropsWithChildren, useEffect, useState } from "react";
import { BsArrowsCollapse, BsArrowsExpand } from "react-icons/bs";
import { GoCopy } from "react-icons/go";
import { IoCheckmarkDone } from "react-icons/io5";
import Message from "../Message";

function MessageActions({ children }: PropsWithChildren) {
  return <div className="flex items-center gap-1.5 self-end">{children}</div>;
}

interface CopyProps {
  prompt: string;
}

MessageActions.Copy = function ({ prompt }: CopyProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (copied) return;
    navigator.clipboard.writeText(prompt);
    setCopied(true);
  };

  useEffect(() => {
    let time: any;
    if (copied) time = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(time);
  }, [copied]);

  return (
    <Message.ActionButton onClick={handleCopy} title="Copy">
      {copied ? (
        <IoCheckmarkDone className="w-4 h-4" />
      ) : (
        <GoCopy className="w-4 h-4" />
      )}
    </Message.ActionButton>
  );
};

interface CollapseProps {
  isCollabsable: boolean;
  isCollapsed: boolean;
  onToggleCollapse(): void;
}

MessageActions.Collapse = function ({
  isCollabsable,
  isCollapsed,
  onToggleCollapse,
}: CollapseProps) {
  if (!isCollabsable) return null;

  return (
    <Message.ActionButton
      onClick={onToggleCollapse}
      title={isCollapsed ? "Expand" : "Collapse"}
    >
      {isCollapsed ? (
        <BsArrowsExpand className="w-4 h-4" />
      ) : (
        <BsArrowsCollapse className="w-4 h-4" />
      )}
    </Message.ActionButton>
  );
};

export default MessageActions;
