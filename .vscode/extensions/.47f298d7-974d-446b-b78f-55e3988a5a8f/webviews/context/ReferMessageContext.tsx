import React, {
  PropsWithChildren,
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";
import { Message } from "../types";

interface ReferMessageContext {
  referMessage: Message | null;
  setReferMessage: React.Dispatch<React.SetStateAction<Message | null>>;
}

const ReferMessageContext = createContext<ReferMessageContext>({
  referMessage: null,
  setReferMessage: () => null,
});

const ReferMessageProvider = ({ children }: PropsWithChildren) => {
  const [referMessage, setReferMessage] = useState<Message | null>(null);

  const value = useMemo(
    () => ({ setReferMessage, referMessage }),
    [referMessage]
  );

  return (
    <ReferMessageContext.Provider value={value}>
      {children}
    </ReferMessageContext.Provider>
  );
};

export const useReferMessageContext = () => useContext(ReferMessageContext);
export default ReferMessageProvider;
