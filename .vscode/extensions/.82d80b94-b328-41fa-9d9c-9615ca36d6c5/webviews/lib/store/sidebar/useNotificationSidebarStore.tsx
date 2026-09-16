import { create } from "zustand";

interface State {
  isOpen: boolean;
}

interface Actions {
  onToggle(): void;
  onClose(): void;
}

export const useNotificationSidebarStore = create<State & Actions>(
  (set, get) => ({
    isOpen: false,
    onToggle() {
      set((state) => ({ isOpen: !state.isOpen }));
    },
    onClose() {
      set((state) => ({ isOpen: false }));
    },
  })
);
