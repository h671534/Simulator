import React, {
  PropsWithChildren,
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

interface MessageInputContext {
  messageText: string;
  setMessageText: React.Dispatch<React.SetStateAction<string>>;
}

const MessageInputContext = createContext<MessageInputContext>({
  messageText: "",
  setMessageText: () => null,
});

const MessageInputProvider = ({ children }: PropsWithChildren) => {
  const [messageText, setMessageText] = useState("");

  const value = useMemo(() => ({ setMessageText, messageText }), [messageText]);

  return (
    <MessageInputContext.Provider value={value}>
      {children}
    </MessageInputContext.Provider>
  );
};

export const useMessageInputContext = () => useContext(MessageInputContext);
export default MessageInputProvider;
