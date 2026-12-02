import { createContext, useContext, useState, type ReactNode } from "react";
import { useStore } from "zustand";

import {
  createPolandMapStore,
  type PolandMapStore,
  type PolandMapStoreApi,
} from "./poland-map-store";

const PolandMapStoreContext = createContext<PolandMapStoreApi | null>(null);

type PolandMapStoreProviderProps = {
  children: ReactNode;
};

export function PolandMapStoreProvider({
  children,
}: PolandMapStoreProviderProps) {
  const [store] = useState(createPolandMapStore);

  return (
    <PolandMapStoreContext.Provider value={store}>
      {children}
    </PolandMapStoreContext.Provider>
  );
}

export function usePolandMapStore<T>(
  selector: (state: PolandMapStore) => T,
): T {
  const store = useContext(PolandMapStoreContext);

  if (!store) {
    throw new Error(
      "usePolandMapStore must be used within PolandMapStoreProvider",
    );
  }

  return useStore(store, selector);
}
