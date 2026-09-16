import { create } from "zustand";

interface State {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const useHistoryBar = create<State>((set, get) => ({
  isOpen: false,
  onOpen() {
    set({ isOpen: true });
  },
  onClose() {
    set({ isOpen: false });
  },
}));

export default useHistoryBar;
