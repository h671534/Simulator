import { FormEvent, PropsWithChildren } from "react";
import { useMessageInputContext } from "../../context/MessageInputContext";
import SendButton from "./SendButton";
import TextInput from "./TextInput";

interface Props extends PropsWithChildren {
  onMessage: (message: string) => void;
  onStopGenerating(): void;
  onPaste?: (e: ClipboardEvent) => void;

  canBeStopped: boolean;
  placeHolder: string;
  isLoading: boolean;
}

export const inputMaxLength = 200000;

export default function SendMessageInput({
  onMessage,
  placeHolder,
  isLoading,
  onStopGenerating,
  canBeStopped,
}: Props) {
  const { messageText, setMessageText } = useMessageInputContext();

  const isDisabled =
    messageText.length >= inputMaxLength ||
    messageText.replace(/\n/gi, "") === "";

  const onSubmit = () => {
    if (isLoading || isDisabled) return;
    onMessage(messageText);
    setMessageText("");
  };

  const handleFormSubmit = (e: FormEvent) => {
    if (messageText.replace(/\n/gi, "") === "") return;
    e.preventDefault();
    onSubmit();
  };

  return (
    <form className="w-full h-full" onSubmit={handleFormSubmit}>
      <div className="flex items-end gap-1">
        <TextInput onSubmit={onSubmit} placeholder={placeHolder} />
        <SendButton
          onStopGenerating={onStopGenerating}
          canBeStopped={canBeStopped}
          isLoading={isLoading}
        />
      </div>
    </form>
  );
}
