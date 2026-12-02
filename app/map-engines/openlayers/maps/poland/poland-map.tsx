import { useEffect, useRef } from "react";
import OlMap from "ol/Map.js";
import View from "ol/View.js";
import { defaults as defaultControls } from "ol/control/defaults.js";
import BaseLayer from "ol/layer/Base.js";
import "ol/ol.css";
import { transformExtent } from "ol/proj.js";
import type { Extent } from "ol/extent.js";
import "~/map-engines/openlayers/projections/epsg-2180";

import {
  type BasemapId,
  getBasemapDefinition,
} from "~/map-engines/openlayers/basemaps/basemaps";
import { createBasemapLayer } from "~/map-engines/openlayers/basemaps/create-basemap-layer";

// Based on the WGS84BoundingBox advertised by the GUGiK
// standard-resolution orthophotomap WMTS GetCapabilities.
const POLAND_WGS84_EXTENT: Extent = [13.8, 48.8, 24.4, 55];

const INITIAL_POLAND_EXTENT = transformExtent(
  POLAND_WGS84_EXTENT,
  "EPSG:4326",
  "EPSG:2180",
);

type PolandMapProps = {
  basemapId: BasemapId;
};

export function PolandMap({ basemapId }: PolandMapProps) {
  // OpenLayers manages these mutable objects outside React's render cycle.
  const mapElementRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<OlMap>(null);
  const basemapLayerRef = useRef<BaseLayer>(null);

  // Create the OpenLayers map once and preserve its view between renders.
  useEffect(() => {
    if (!mapElementRef.current) {
      return;
    }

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
    mapRef.current = map;

    view.fit(INITIAL_POLAND_EXTENT, {
      padding: [48, 48, 48, 48],
    });

    return () => {
      map.setTarget(undefined);
      mapRef.current = null;
      basemapLayerRef.current = null;
    };
  }, []);

  // Replace only the basemap layer when the selected basemap changes.
  useEffect(() => {
    const map = mapRef.current;

    if (!map) {
      return;
    }

    if (basemapLayerRef.current) {
      map.removeLayer(basemapLayerRef.current);
    }

    const definition = getBasemapDefinition(basemapId);
    const nextLayer = createBasemapLayer(definition);

    if (nextLayer) {
      map.getLayers().insertAt(0, nextLayer);
    }

    basemapLayerRef.current = nextLayer;
  }, [basemapId]);

  return (
    <div
      ref={mapElementRef}
      aria-label="Map of Poland"
      className="map-portal-map min-h-0 flex-1 bg-muted/30"
    />
  );
}
