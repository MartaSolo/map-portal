import TileLayer from "ol/layer/Tile.js";
import OSM from "ol/source/OSM.js";

import type { BasemapDefinition } from "./types";

export function createBasemapLayer(definition: BasemapDefinition) {
  switch (definition.kind) {
    case "none":
      return null;
    case "osm":
      return new TileLayer({
        source: new OSM({
          url: definition.url,
          maxZoom: definition.maxZoom,
        }),
      });
  }
}
