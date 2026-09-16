import { OpenAIModels } from "@/types";
import createFastContext from "../createFastContext";

interface State {
  model: OpenAIModels;
}

interface Actions {
  selectModel(model: OpenAIModels): void;
}

const selectedModelStore = createFastContext<State & Actions>((set, get) => ({
  model: "gpt-3.5",
  selectModel(model) {
    set({ model });
  },
}));

export const useSelectedModelStore = selectedModelStore.useStore;
export const SelectedModelProvider = selectedModelStore.Provider;
