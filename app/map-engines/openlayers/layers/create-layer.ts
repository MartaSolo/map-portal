import GeoJSON from "ol/format/GeoJSON.js";
import TileLayer from "ol/layer/Tile.js";
import VectorLayer from "ol/layer/Vector.js";
import OSM from "ol/source/OSM.js";
import VectorSource from "ol/source/Vector.js";
import WMTS from "ol/source/WMTS.js";
import { Stroke, Style } from "ol/style.js";
import WMTSTileGrid from "ol/tilegrid/WMTS.js";

import type { LayerDefinition } from "./types";

function createAttribution(label: string, url: string) {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}

export function createLayer(
  definition: LayerDefinition,
  featureProjection: string,
) {
  const visibilityOptions = {
    minZoom: definition.visibility?.minZoom,
    maxZoom: definition.visibility?.maxZoom,
  };

  switch (definition.kind) {
    case "osm":
      return new TileLayer({
        ...visibilityOptions,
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
        ...visibilityOptions,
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
    case "ogc-api-features":
      return new VectorLayer({
        ...visibilityOptions,
        source: new VectorSource({
          url: definition.url,
          format: new GeoJSON({
            dataProjection: definition.dataProjection,
            featureProjection,
          }),
          attributions: createAttribution(
            definition.attribution.label,
            definition.attribution.url,
          ),
        }),
        style: new Style({
          stroke: new Stroke({
            color: definition.style.strokeColor,
            width: definition.style.strokeWidth,
          }),
        }),
      });
  }
}
