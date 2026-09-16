import { create } from "zustand";

interface State {
  isOpen: boolean;
}

interface Actions {
  onToggle(): void;
}

export const useNotificationSidebarStore = create<State & Actions>(
  (set, get) => ({
    isOpen: false,
    onToggle() {
      set((state) => ({ ...state, isOpen: !state.isOpen }));
    },
  })
);
