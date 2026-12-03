import { useCallback, useEffect, useRef, type RefObject } from "react";
import type OlMap from "ol/Map.js";

import type { LayerInstance } from "~/map-engines/openlayers/layers/create-layer";
import { fetchWmsFeatureInfo } from "~/map-engines/openlayers/layers/feature-info/fetch-wms-feature-info";
import type { ThematicLayerId } from "~/map-engines/openlayers/layers/thematic-layer-catalog";

import { usePolandMapStore } from "../../poland-map-store-provider";
import { getWmsFeatureInfoGroups } from "../get-wms-feature-info-groups";

type UsePolandMapFeatureInfoOptions = {
  mapRef: RefObject<OlMap | null>;
  thematicLayersRef: RefObject<Map<ThematicLayerId, LayerInstance>>;
  activeThematicLayerIds: ThematicLayerId[];
};

/** Connects Poland map clicks to WMS GetFeatureInfo requests and store state. */
export function usePolandMapFeatureInfo({
  mapRef,
  thematicLayersRef,
  activeThematicLayerIds,
}: UsePolandMapFeatureInfoOptions) {
  const startFeatureInfoRequest = usePolandMapStore(
    (state) => state.startFeatureInfoRequest,
  );
  const setFeatureInfoItems = usePolandMapStore(
    (state) => state.setFeatureInfoItems,
  );
  const setFeatureInfoError = usePolandMapStore(
    (state) => state.setFeatureInfoError,
  );
  const clearFeatureInfo = usePolandMapStore((state) => state.clearFeatureInfo);
  const activeRequestControllerRef = useRef<AbortController>(null);
  const previousActiveLayerIdsRef = useRef(activeThematicLayerIds);

  const closeFeatureInfo = useCallback(() => {
    activeRequestControllerRef.current?.abort();
    activeRequestControllerRef.current = null;
    clearFeatureInfo();
  }, [clearFeatureInfo]);

  // Results become stale whenever the set of queried layers changes.
  useEffect(() => {
    if (previousActiveLayerIdsRef.current === activeThematicLayerIds) return;

    previousActiveLayerIdsRef.current = activeThematicLayerIds;
    closeFeatureInfo();
  }, [activeThematicLayerIds, closeFeatureInfo]);

  useEffect(() => {
    const map = mapRef.current;

    if (!map) return;

    const handleSingleClick = async (event: { coordinate: number[] }) => {
      activeRequestControllerRef.current?.abort();
      activeRequestControllerRef.current = null;

      const view = map.getView();
      const resolution = view.getResolution();

      if (resolution === undefined) return;

      const groups = getWmsFeatureInfoGroups(
        activeThematicLayerIds,
        thematicLayersRef.current,
        view.getZoom() ?? null,
      );

      if (groups.length === 0) {
        clearFeatureInfo();
        return;
      }

      const coordinate: [number, number] = [
        event.coordinate[0],
        event.coordinate[1],
      ];
      const requestController = new AbortController();
      activeRequestControllerRef.current = requestController;
      startFeatureInfoRequest(coordinate);

      try {
        const groupedItems = await Promise.all(
          groups.map((group) =>
            fetchWmsFeatureInfo({
              ...group,
              coordinate,
              resolution,
              projection: view.getProjection(),
              signal: requestController.signal,
            }),
          ),
        );

        if (activeRequestControllerRef.current !== requestController) return;

        activeRequestControllerRef.current = null;
        setFeatureInfoItems(groupedItems.flat());
      } catch (error) {
        if (activeRequestControllerRef.current === requestController) {
          activeRequestControllerRef.current = null;
        }

        if (requestController.signal.aborted) return;

        setFeatureInfoError(
          error instanceof Error
            ? error.message
            : "Unable to load feature information.",
        );
      }
    };

    map.on("singleclick", handleSingleClick);

    return () => {
      activeRequestControllerRef.current?.abort();
      activeRequestControllerRef.current = null;
      map.un("singleclick", handleSingleClick);
    };
  }, [
    activeThematicLayerIds,
    clearFeatureInfo,
    mapRef,
    setFeatureInfoError,
    setFeatureInfoItems,
    startFeatureInfoRequest,
    thematicLayersRef,
  ]);

  return { closeFeatureInfo };
}
