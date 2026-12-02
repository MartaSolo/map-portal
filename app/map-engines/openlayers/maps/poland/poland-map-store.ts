import { createStore } from "zustand/vanilla";
import { devtools } from "zustand/middleware";

import {
  DEFAULT_BASEMAP_ID,
  type BasemapId,
} from "~/map-engines/openlayers/layers/basemap-catalog";
import type { ThematicLayerId } from "~/map-engines/openlayers/layers/thematic-layer-catalog";

type PolandMapState = {
  activeBasemapId: BasemapId;
  activeThematicLayerIds: ThematicLayerId[];
  currentZoom: number | null;
};

type PolandMapActions = {
  setActiveBasemapId: (basemapId: BasemapId) => void;
  setActiveThematicLayerIds: (layerIds: ThematicLayerId[]) => void;
  setCurrentZoom: (zoom: number) => void;
};

export type PolandMapStore = PolandMapState & PolandMapActions;

export function createPolandMapStore() {
  return createStore<PolandMapStore>()(
    devtools(
      (set) => ({
        activeBasemapId: DEFAULT_BASEMAP_ID,
        activeThematicLayerIds: [],
        currentZoom: null,
        setActiveBasemapId: (activeBasemapId) =>
          set({ activeBasemapId }, false, "setActiveBasemapId"),
        setActiveThematicLayerIds: (activeThematicLayerIds) =>
          set({ activeThematicLayerIds }, false, "setActiveThematicLayerIds"),
        setCurrentZoom: (currentZoom) =>
          set({ currentZoom }, false, "setCurrentZoom"),
      }),
      {
        name: "Poland map",
        store: "polandMap",
        enabled: import.meta.env.DEV,
      },
    ),
  );
}

export type PolandMapStoreApi = ReturnType<typeof createPolandMapStore>;
