import { createStore } from "zustand/vanilla";
import { devtools } from "zustand/middleware";

import {
  DEFAULT_BASEMAP_ID,
  type BasemapId,
} from "~/map-engines/openlayers/layers/basemap-catalog";
import type { ThematicLayerId } from "~/map-engines/openlayers/layers/thematic-layer-catalog";
import type { MapFeatureInfoItem } from "~/map-engines/openlayers/layers/feature-info/types";

export type FeatureInfoStatus = "idle" | "loading" | "success" | "error";

export type PopupCoordinate = [number, number];

type PolandMapState = {
  activeBasemapId: BasemapId;
  activeThematicLayerIds: ThematicLayerId[];
  currentZoom: number | null;
  featureInfoStatus: FeatureInfoStatus;
  featureInfoItems: MapFeatureInfoItem[];
  featureInfoError: string | null;
  popupCoordinate: PopupCoordinate | null;
};

type PolandMapActions = {
  setActiveBasemapId: (basemapId: BasemapId) => void;
  setActiveThematicLayerIds: (layerIds: ThematicLayerId[]) => void;
  setCurrentZoom: (zoom: number) => void;
  startFeatureInfoRequest: (coordinate: PopupCoordinate) => void;
  setFeatureInfoItems: (items: MapFeatureInfoItem[]) => void;
  setFeatureInfoError: (message: string) => void;
  clearFeatureInfo: () => void;
};

export type PolandMapStore = PolandMapState & PolandMapActions;

export function createPolandMapStore() {
  return createStore<PolandMapStore>()(
    devtools(
      (set) => ({
        activeBasemapId: DEFAULT_BASEMAP_ID,
        activeThematicLayerIds: [],
        currentZoom: null,
        featureInfoStatus: "idle",
        featureInfoItems: [],
        featureInfoError: null,
        popupCoordinate: null,
        setActiveBasemapId: (activeBasemapId) =>
          set({ activeBasemapId }, false, "setActiveBasemapId"),
        setActiveThematicLayerIds: (activeThematicLayerIds) =>
          set({ activeThematicLayerIds }, false, "setActiveThematicLayerIds"),
        setCurrentZoom: (currentZoom) =>
          set({ currentZoom }, false, "setCurrentZoom"),
        startFeatureInfoRequest: (popupCoordinate) =>
          set(
            {
              featureInfoStatus: "loading",
              featureInfoItems: [],
              featureInfoError: null,
              popupCoordinate,
            },
            false,
            "startFeatureInfoRequest",
          ),
        setFeatureInfoItems: (featureInfoItems) =>
          set(
            {
              featureInfoStatus: "success",
              featureInfoItems,
              featureInfoError: null,
            },
            false,
            "setFeatureInfoItems",
          ),
        setFeatureInfoError: (featureInfoError) =>
          set(
            {
              featureInfoStatus: "error",
              featureInfoItems: [],
              featureInfoError,
            },
            false,
            "setFeatureInfoError",
          ),
        clearFeatureInfo: () =>
          set(
            {
              featureInfoStatus: "idle",
              featureInfoItems: [],
              featureInfoError: null,
              popupCoordinate: null,
            },
            false,
            "clearFeatureInfo",
          ),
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
