import { useEffect, useRef } from "react";
import OlMap from "ol/Map.js";
import View from "ol/View.js";
import { defaults as defaultControls } from "ol/control/defaults.js";
import "ol/ol.css";
import { transformExtent } from "ol/proj.js";
import type { Extent } from "ol/extent.js";
import "~/map-engines/openlayers/projections/epsg-2180";

import { MapFeatureInfoPopup } from "~/components/map/map-feature-info-popup";
import { getBasemapDefinition } from "~/map-engines/openlayers/layers/basemap-catalog";
import {
  createLayer,
  disposeLayerResources,
  type LayerInstance,
} from "~/map-engines/openlayers/layers/create-layer";
import {
  type ThematicLayerId,
  getThematicLayerDefinition,
} from "~/map-engines/openlayers/layers/thematic-layer-catalog";

import { usePolandMapStore } from "./poland-map-store-provider";
import { useFeatureInfoOverlay } from "./feature-info/hooks/use-feature-info-overlay";
import { usePolandMapFeatureInfo } from "./feature-info/hooks/use-poland-map-feature-info";

// Based on the WGS84BoundingBox advertised by the GUGiK
// standard-resolution orthophotomap WMTS GetCapabilities.
const POLAND_WGS84_EXTENT: Extent = [13.8, 48.8, 24.4, 55];

const INITIAL_POLAND_EXTENT = transformExtent(
  POLAND_WGS84_EXTENT,
  "EPSG:4326",
  "EPSG:2180",
);

export function PolandMap() {
  const activeBasemapId = usePolandMapStore((state) => state.activeBasemapId);

  const activeThematicLayerIds = usePolandMapStore(
    (state) => state.activeThematicLayerIds,
  );
  const setCurrentZoom = usePolandMapStore((state) => state.setCurrentZoom);

  const clearFeatureInfo = usePolandMapStore((state) => state.clearFeatureInfo);
  const featureInfoStatus = usePolandMapStore(
    (state) => state.featureInfoStatus,
  );
  const featureInfoItems = usePolandMapStore((state) => state.featureInfoItems);
  const featureInfoError = usePolandMapStore((state) => state.featureInfoError);
  const popupCoordinate = usePolandMapStore((state) => state.popupCoordinate);

  const { popupElementRef, attachToMap: attachPopupOverlay } =
    useFeatureInfoOverlay({
      popupCoordinate,
      contentVersion: featureInfoItems,
      status: featureInfoStatus,
    });

  // OpenLayers manages these mutable objects outside React's render cycle.
  const mapElementRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<OlMap>(null);
  const basemapLayerRef = useRef<LayerInstance>(null);
  const thematicLayersRef = useRef(new Map<ThematicLayerId, LayerInstance>());

  // Create the OpenLayers map once and preserve its view between renders.
  useEffect(() => {
    if (!mapElementRef.current) return;

    const view = new View({
      projection: "EPSG:2180",
    });

    const map = new OlMap({
      target: mapElementRef.current,
      view,
      controls: defaultControls({
        attributionOptions: {
          collapsible: false,
        },
      }),
    });

    const thematicLayers = thematicLayersRef.current;
    const detachPopupOverlay = attachPopupOverlay(map);

    mapRef.current = map;

    view.fit(INITIAL_POLAND_EXTENT, {
      padding: [48, 48, 48, 48],
    });

    let lastZoom = view.getZoom();

    if (lastZoom !== undefined) {
      setCurrentZoom(lastZoom);
    }

    const handleMoveEnd = () => {
      const nextZoom = view.getZoom();
      if (nextZoom === undefined || nextZoom === lastZoom) return;
      lastZoom = nextZoom;
      setCurrentZoom(nextZoom);
    };

    map.on("moveend", handleMoveEnd);

    return () => {
      map.un("moveend", handleMoveEnd);

      // Detach and dispose layer resources before disposing the map itself.
      const layers = [...map.getLayers().getArray()];
      map.getLayers().clear();

      for (const layer of layers) {
        disposeLayerResources(layer);
      }

      thematicLayers.clear();
      basemapLayerRef.current = null;

      // Dispose the remaining map controls, interactions, overlays, and target.
      detachPopupOverlay();
      map.dispose();
      mapRef.current = null;
    };
  }, [attachPopupOverlay, setCurrentZoom]);
  // Replace only the basemap layer when the selected basemap changes.
  useEffect(() => {
    const map = mapRef.current;

    if (!map) return;

    if (basemapLayerRef.current) {
      map.removeLayer(basemapLayerRef.current);
      disposeLayerResources(basemapLayerRef.current);
    }

    const definition = getBasemapDefinition(activeBasemapId);
    const nextLayer =
      definition.kind === "none" ? null : createLayer(definition);

    if (nextLayer) {
      map.getLayers().insertAt(0, nextLayer);
    }

    basemapLayerRef.current = nextLayer;
  }, [activeBasemapId]);

  // Keep the OpenLayers thematic layers in sync with the checkbox selection.
  useEffect(() => {
    const map = mapRef.current;

    if (!map) return;

    // Create and mount layers that are selected in the UI but not yet on the map.
    for (const layerId of activeThematicLayerIds) {
      if (thematicLayersRef.current.has(layerId)) {
        continue;
      }

      const definition = getThematicLayerDefinition(layerId);
      const layer = createLayer(definition);

      map.addLayer(layer);
      thematicLayersRef.current.set(layerId, layer);
    }

    // Keep created layers cached and synchronize their rendered visibility.
    for (const [layerId, layer] of thematicLayersRef.current) {
      layer.setVisible(activeThematicLayerIds.includes(layerId));
    }
  }, [activeThematicLayerIds]);

  usePolandMapFeatureInfo({
    mapRef,
    thematicLayersRef,
    activeThematicLayerIds,
  });

  return (
    <div className="relative min-h-0 flex-1">
      <div
        ref={mapElementRef}
        aria-label="Map of Poland"
        className="map-portal-map absolute inset-0 bg-muted/30"
      />
      <div ref={popupElementRef}>
        {featureInfoStatus !== "idle" && (
          <MapFeatureInfoPopup
            status={featureInfoStatus}
            items={featureInfoItems}
            error={featureInfoError}
            onClose={clearFeatureInfo}
          />
        )}
      </div>
    </div>
  );
}
