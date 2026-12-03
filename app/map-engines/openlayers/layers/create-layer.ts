import BaseLayer from "ol/layer/Base.js";
import ImageLayer from "ol/layer/Image.js";
import Layer from "ol/layer/Layer.js";
import TileLayer from "ol/layer/Tile.js";
import VectorLayer from "ol/layer/Vector.js";
import OSM from "ol/source/OSM.js";
import ImageWMS from "ol/source/ImageWMS.js";
import WMTS from "ol/source/WMTS.js";
import { Circle, Fill, Stroke, Style } from "ol/style.js";
import WMTSTileGrid from "ol/tilegrid/WMTS.js";

import type { LayerDefinition } from "./types";
import { createOgcApiFeaturesSource } from "./sources/create-ogc-api-features-source";

function createAttribution(label: string, url: string) {
  return `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`;
}

export function createLayer(definition: LayerDefinition) {
  const visibilityOptions = {
    minZoom: definition.visibility?.minZoom,
    maxZoom: definition.visibility?.maxZoom,
    zIndex: definition.zIndex,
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
    case "wms":
      return new ImageLayer({
        ...visibilityOptions,
        source: new ImageWMS({
          url: definition.url,
          projection: definition.projection,
          params: {
            VERSION: definition.version,
            LAYERS: definition.layer,
            STYLES: definition.style,
            FORMAT: definition.format,
            TRANSPARENT: definition.transparent,
          },
          attributions: createAttribution(
            definition.attribution.label,
            definition.attribution.url,
          ),
        }),
      });
    case "ogc-api-features": {
      let style: Style;

      switch (definition.style.geometryType) {
        case "point":
          style = new Style({
            image: new Circle({
              radius: definition.style.radius,
              fill: new Fill({ color: definition.style.fillColor }),
              stroke: new Stroke({
                color: definition.style.strokeColor,
                width: definition.style.strokeWidth,
              }),
            }),
          });
          break;
        case "line":
          style = new Style({
            stroke: new Stroke({
              color: definition.style.strokeColor,
              width: definition.style.strokeWidth,
            }),
          });
          break;
      }

      return new VectorLayer({
        ...visibilityOptions,
        source: createOgcApiFeaturesSource({
          serviceUrl: definition.serviceUrl,
          collectionId: definition.collectionId,
          pageSize: definition.pageSize,
          pagination: definition.pagination,
          filter: definition.filter,
          loadingMode: definition.loadingMode,
          dataProjection: definition.dataProjection,
          attributions: createAttribution(
            definition.attribution.label,
            definition.attribution.url,
          ),
        }),
        style,
      });
    }
  }
}

export type LayerInstance = ReturnType<typeof createLayer>;

/**
 * Permanently releases a layer and its source when they will not be reused.
 * Unlike `map.removeLayer()`, disposal clears their renderers and listeners.
 * The source is disposed explicitly because disposing an OpenLayers layer only
 * detaches the source; it does not dispose the source itself.
 */
export function disposeLayerResources(layer: BaseLayer) {
  if (layer instanceof Layer) {
    layer.getSource()?.dispose();
  }

  layer.dispose();
}
