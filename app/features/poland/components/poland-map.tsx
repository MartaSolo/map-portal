import { useEffect, useRef } from "react";
import Map from "ol/Map.js";
import View from "ol/View.js";
import { defaults as defaultControls } from "ol/control/defaults.js";
import { transformExtent } from "ol/proj.js";
import "ol/ol.css";

import {
  DEFAULT_BASEMAP_ID,
  getBasemapDefinition,
} from "~/features/map/basemaps/basemaps";
import { createBasemapLayer } from "~/features/map/basemaps/create-basemap-layer";

const POLAND_EXTENT = transformExtent(
  [14.12, 49, 24.15, 54.84],
  "EPSG:4326",
  "EPSG:3857",
);

export function PolandMap() {
  const mapElementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapElementRef.current) {
      return;
    }

    const view = new View();
    const basemapDefinition = getBasemapDefinition(DEFAULT_BASEMAP_ID);
    const basemapLayer = createBasemapLayer(basemapDefinition);

    const map = new Map({
      target: mapElementRef.current,
      view,
      layers: basemapLayer ? [basemapLayer] : [],
      controls: defaultControls({
        attributionOptions: {
          collapsible: false,
        },
      }),
    });

    view.fit(POLAND_EXTENT, {
      padding: [48, 48, 48, 48],
    });

    // clean up
    return () => map.setTarget(undefined);
  }, []);

  return (
    <div
      ref={mapElementRef}
      aria-label="Map of Poland"
      className="map-portal-map min-h-0 flex-1 bg-muted/30"
    />
  );
}
