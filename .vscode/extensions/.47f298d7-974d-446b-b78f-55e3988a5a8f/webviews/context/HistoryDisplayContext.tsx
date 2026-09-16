import {
  PropsWithChildren,
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

interface HistoryDisplayContext {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const HistoryDisplayContext = createContext<HistoryDisplayContext>({
  isOpen: false,
  onOpen: () => null,
  onClose: () => null,
});

const HistoryDisplayProvider = ({ children }: PropsWithChildren) => {
  const [isOpen, setIsOpen] = useState(false);

  const onOpen = () => setIsOpen(true);
  const onClose = () => setIsOpen(false);

  const value = useMemo(() => ({ isOpen, onClose, onOpen }), [isOpen]);

  return (
    <HistoryDisplayContext.Provider value={value}>
      {children}
    </HistoryDisplayContext.Provider>
  );
};

export const useHistoryDisplayContext = () => useContext(HistoryDisplayContext);
export default HistoryDisplayProvider;
