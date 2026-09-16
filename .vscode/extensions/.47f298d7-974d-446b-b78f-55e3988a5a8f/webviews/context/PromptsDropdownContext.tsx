import {
  PropsWithChildren,
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

interface IPromptsDropdownContext {
  mainOpen: boolean;
  isChildOpen(name: string): boolean;
  onChildOpen(name: string): void;
  onChildClose(): void;
  onMainOpen(): void;
  onMainClose(): void;
  onChildToggle(name: string): void;
  onMainToggle(): void;
}

const PromptsDropdownContext = createContext<IPromptsDropdownContext>({
  mainOpen: false,
  isChildOpen: (name: string) => false,
  onChildClose: () => null,
  onChildOpen: () => null,
  onMainClose: () => null,
  onMainOpen: () => null,
  onChildToggle: () => null,
  onMainToggle: () => null,
});

function PromptsDropdownContextProvider({ children }: PropsWithChildren) {
  const [childOpen, setChildOpen] = useState("");
  const [mainOpen, setMainOpen] = useState(false);

  const onChildOpen = (promptName: string) => setChildOpen(promptName);
  const onMainOpen = () => setMainOpen(true);

  const onChildClose = () => setChildOpen("");
  const onMainClose = () => setMainOpen(false);

  const onChildToggle = (promptName: string) => {
    setChildOpen(promptName === childOpen ? "" : promptName);
  };

  const onMainToggle = () => setMainOpen(!mainOpen);

  const isChildOpen = (promptName: string) => childOpen === promptName;

  const value: IPromptsDropdownContext = useMemo(
    () => ({
      mainOpen,
      isChildOpen,
      onChildClose,
      onChildOpen,
      onMainClose,
      onMainOpen,
      onChildToggle,
      onMainToggle,
    }),
    [childOpen, mainOpen]
  );

  return (
    <PromptsDropdownContext.Provider value={value}>
      {children}
    </PromptsDropdownContext.Provider>
  );
}

export const usePromptsDropdown = () => useContext(PromptsDropdownContext);
export default PromptsDropdownContextProvider;
