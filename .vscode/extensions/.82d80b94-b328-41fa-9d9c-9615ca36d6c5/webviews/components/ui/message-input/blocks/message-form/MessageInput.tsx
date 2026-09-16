import useAutosizeTextArea from "@/hooks/useAutoSizeTextArea";
import { useMessageInputStore } from "@/lib/store/messageInputStore";
import clsx from "@/lib/utils/clsx";
import React, { TextareaHTMLAttributes, memo, useEffect, useRef } from "react";

interface Props
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "onSubmit"> {
  onSubmit: (value: string) => void;
}

function MessageInput({ onSubmit, onPaste, className, ...props }: Props) {
  const { input, onChange: setInput } = useMessageInputStore();

  const textarea = useRef<null | HTMLTextAreaElement>(null);
  const isSubmitting = useRef(false);

  useEffect(() => {
    // Focus the textarea when component mounts
    textarea.current?.focus();
  }, []);

  function onChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    if (isSubmitting.current) return (isSubmitting.current = false);
    setInput(e.target.value);
  }

  function canSubmit(e: React.KeyboardEvent) {
    if (e.altKey || e.ctrlKey || e.shiftKey || e.metaKey) return false;
    if (e.key !== "Enter") return false;
    if (input.replace(/\n/gi, "") === "") return false;
    return true;
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (canSubmit(e)) {
      isSubmitting.current = true;
      onSubmit(input);
    }
  };

  useAutosizeTextArea(textarea.current, input);

  return (
    <textarea
      id="chat-input"
      ref={textarea}
      className={clsx(
        "font-sans text-text-primary outline-none border-none thin-scrollbar",
        "[word-wrap:break-word] w-full resize-none text-sm leading-6 min-h-[50px] max-h-[120px]",
        "overflow-x-hidden bg-transparent disabled:bg-surface-secondary",
        className
      )}
      value={input}
      onPaste={onPaste}
      onChange={onChange}
      onKeyDown={onKeyDown}
      rows={1}
      {...props}
    />
  );
}

export default memo(MessageInput);
