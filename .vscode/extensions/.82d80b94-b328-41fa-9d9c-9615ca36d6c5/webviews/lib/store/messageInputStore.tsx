import createFastContext from "@/lib/store/createFastContext";

interface State {
  input: string;
  onChange: (input: string) => void;
}

const messageInputStore = createFastContext<State>((set, get) => ({
  input: "",
  onChange(input) {
    set({ input });
  },
}));

export const MessageInputProvider = messageInputStore.Provider;
export const useMessageInputStore = messageInputStore.useStore;
