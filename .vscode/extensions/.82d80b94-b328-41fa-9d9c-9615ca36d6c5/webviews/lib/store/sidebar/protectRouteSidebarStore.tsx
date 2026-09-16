import { create } from "zustand";
import { isDesktop } from "../../constants";

interface State {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
}

const useProtectRouteSidebarStore = create<State>((set, get) => ({
  isOpen: isDesktop,
  onOpen() {
    set({ isOpen: true });
  },
  onToggle() {
    set((state) => ({ ...state, isOpen: !state.isOpen }));
  },
  onClose() {
    set({ isOpen: false });
  },
}));

export default useProtectRouteSidebarStore;
