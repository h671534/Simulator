import { uiFlagsStorageKeys } from "@/features/shared/constants/storageKeys";
import { STORAGE_PREFIX } from "@/lib/constants";
import { create } from "zustand";

interface State {
  uiFlags: Record<string, any>;
  setUIFlags(uiFlags: State["uiFlags"]): void;
}

function getJSON(str: string) {
  try {
    return JSON.parse(str);
  } catch (error) {
    return null;
  }
}

const key = `${STORAGE_PREFIX}uiFlags`;

export const useUIFlagStore = create<State>((set, get) => {
  const flags = localStorage.getItem(key);

  const defaultFlags = Object.keys(uiFlagsStorageKeys).reduce<
    Record<string, boolean>
  >((acc, key) => {
    return {
      ...acc,
      [key]: false,
    };
  }, {});

  const uiFlags = flags ? getJSON(flags) ?? defaultFlags : defaultFlags;

  if (!flags) localStorage.setItem(key, JSON.stringify(uiFlags));

  return {
    uiFlags,
    setUIFlags(uiFlags) {
      set({ uiFlags });
    },
  };
});
