import {
  PropsWithChildren,
  createContext,
  useContext,
  useRef,
  useSyncExternalStore,
} from "react";

type NewState<State> = Partial<State> | ((state: State) => Partial<State>);

// Use this to not preserve state globally when route changes
// Otherwise use zustand to preserve state globally

function createFastContext<State>(
  create: (set: (newState: NewState<State>) => void, get: () => State) => State
) {
  function useStoreData() {
    const state = useRef(create(set, get));
    const subscribers = useRef<Set<() => void>>(new Set());

    function get(): State {
      return state.current;
    }

    function set(newState: NewState<State>) {
      state.current = {
        ...state.current,
        ...(typeof newState === "function" ? newState(get()) : newState),
      };

      subscribers.current.forEach((cb) => cb());
    }

    function subscribe(cb: () => void) {
      subscribers.current.add(cb);
      return () => {
        subscribers.current.delete(cb);
      };
    }

    return {
      get,
      set,
      subscribe,
    };
  }

  const context = createContext<ReturnType<typeof useStoreData> | null>(null);

  function Provider(props: PropsWithChildren) {
    const state = useStoreData();
    return <context.Provider value={state}>{props.children}</context.Provider>;
  }

  function useStore<T = State>(selector?: (state: State) => T): T {
    const state = useContext(context);
    if (!state) throw new Error("useStore must be used within a Provider");

    const store = useSyncExternalStore(state.subscribe, () =>
      selector ? selector(state.get()) : state.get()
    );

    return store as T;
  }

  return {
    Provider,
    useStore,
  };
}

export default createFastContext;
