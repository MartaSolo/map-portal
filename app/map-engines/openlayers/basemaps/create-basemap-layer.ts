import TileLayer from "ol/layer/Tile.js";
import OSM from "ol/source/OSM.js";
import WMTS from "ol/source/WMTS.js";
import WMTSTileGrid from "ol/tilegrid/WMTS.js";

import type { BasemapDefinition } from "./types";

function createAttribution(label: string, url: string) {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}

export function createBasemapLayer(definition: BasemapDefinition) {
  switch (definition.kind) {
    case "none":
      return null;
    case "osm":
      return new TileLayer({
        source: new OSM({
          url: definition.url,
          maxZoom: definition.maxZoom,
          attributions: createAttribution(
            definition.attribution.label,
            definition.attribution.url,
          ),
        }),
      });
    case "wmts":
      return new TileLayer({
        source: new WMTS({
          url: definition.url,
          layer: definition.layer,
          style: definition.style,
          format: definition.format,
          projection: definition.projection,
          matrixSet: definition.matrixSet,
          requestEncoding: definition.requestEncoding,
          wrapX: false,
          attributions: createAttribution(
            definition.attribution.label,
            definition.attribution.url,
          ),
          tileGrid: new WMTSTileGrid({
            origin: [...definition.origin],
            tileSize: [...definition.tileSize],
            matrixIds: [...definition.matrixIds],
            resolutions: [...definition.resolutions],
            sizes: definition.sizes.map((size) => [...size]),
          }),
        }),
      });
  }
}
