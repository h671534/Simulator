import {
  PropsWithChildren,
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

export interface PromptItem {
  name: string;
  prompt: string;
  id: string;
}

interface IPromptLibraryContext {
  item: PromptItem | null;
  onPromptItemChange(item: PromptItem | null): void;
  resetPrompt(): void;
}

const PromptLibraryContext = createContext<IPromptLibraryContext>({
  item: null,
  onPromptItemChange: () => null,
  resetPrompt: () => null,
});

function PromptLibraryProvider({ children }: PropsWithChildren) {
  const [item, setItem] = useState<PromptItem | null>(null);

  function onPromptItemChange(newItem: PromptItem | null) {
    setItem(newItem);
  }

  function resetPrompt() {
    setItem(null);
  }

  const value = useMemo(
    () => ({ item, onPromptItemChange, resetPrompt }),
    [item]
  );

  return (
    <PromptLibraryContext.Provider value={value}>
      {children}
    </PromptLibraryContext.Provider>
  );
}

export const usePromptLibrary = () => useContext(PromptLibraryContext);
export default PromptLibraryProvider;
