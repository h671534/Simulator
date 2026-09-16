import useAutosizeTextArea from "@/hooks/useAutoSizeTextArea";
import React, { TextareaHTMLAttributes, useRef } from "react";
import { useMessageInputContext } from "../../context/MessageInputContext";
import clsx from "../../utils/clsx";

interface Props
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "onSubmit"> {
  onSubmit: (value: string) => void;
}

const constants = {
  maxHeight: 160,
  lineHeight: 24,
};

function MessageInput({ onSubmit, className, ...props }: Props) {
  const { messageText, setMessageText } = useMessageInputContext();

  const textarea = useRef<null | HTMLTextAreaElement>(null);
  const isSubmitting = useRef(false);

  const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    if (isSubmitting.current) return (isSubmitting.current = false);
    setMessageText(e.target.value);
  };

  function canSubmit(e: React.KeyboardEvent) {
    if (e.altKey || e.ctrlKey || e.shiftKey || e.metaKey) return false;
    if (e.key !== "Enter") return false;
    if (messageText.replace(/\n/gi, "") === "") return false;
    return true;
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (canSubmit(e)) {
      isSubmitting.current = true;
      onSubmit(messageText);
    }
  };

  useAutosizeTextArea(textarea.current, messageText);

  return (
    <textarea
      id="chatbox-message-input"
      ref={textarea}
      className={clsx(
        "font-sans text-primary outline-none border-none",
        "[word-wrap:break-word] w-full resize-none text-sm leading-6 max-h-[120px]",
        "overflow-x-hidden shadow-none bg-transparent",
        "scrollbar scrollbar-w-1",
        "scrollbar-track-transparent scrollbar-track-rounded-full",
        "scrollbar-thumb-quinary scrollbar-thumb-rounded-full disabled:bg-gray-700",
        className
      )}
      value={messageText}
      onChange={onChange}
      onKeyDown={onKeyDown}
      rows={1}
      {...props}
    />
  );
}

export default MessageInput;
