import ImageLayer from "ol/layer/Image.js";
import ImageWMS from "ol/source/ImageWMS.js";

import type { LayerInstance } from "~/map-engines/openlayers/layers/create-layer";
import type { WmsFeatureInfoQueryLayer } from "~/map-engines/openlayers/layers/feature-info/fetch-wms-feature-info";
import type { WmsFeatureInfoConfig } from "~/map-engines/openlayers/layers/feature-info/types";
import { isLayerInScaleRange } from "~/map-engines/openlayers/layers/is-layer-in-scale-range";
import {
  getThematicLayerDefinition,
  type ThematicLayerId,
} from "~/map-engines/openlayers/layers/thematic-layer-catalog";

export type WmsFeatureInfoGroup = {
  source: ImageWMS;
  config: WmsFeatureInfoConfig;
  queryLayers: WmsFeatureInfoQueryLayer[];
};

/** Groups compatible active WMS layers so each service needs one request. */
export function getWmsFeatureInfoGroups(
  activeLayerIds: ThematicLayerId[],
  layerInstances: Map<ThematicLayerId, LayerInstance>,
  zoom: number | null,
) {
  const groups = new Map<string, WmsFeatureInfoGroup>();

  for (const layerId of activeLayerIds) {
    const definition = getThematicLayerDefinition(layerId);

    if (
      definition.kind !== "wms" ||
      !definition.featureInfo ||
      !isLayerInScaleRange(definition, zoom)
    ) {
      continue;
    }

    const layer = layerInstances.get(layerId);

    if (!(layer instanceof ImageLayer)) continue;

    const source = layer.getSource();

    if (!(source instanceof ImageWMS)) continue;

    const groupKey = [
      definition.url,
      definition.version,
      definition.featureInfo.infoFormat,
      definition.featureInfo.parser,
    ].join("|");
    const group = groups.get(groupKey);
    const queryLayer = {
      name: definition.layer,
      style: definition.style,
    };

    if (group) {
      group.queryLayers.push(queryLayer);
    } else {
      groups.set(groupKey, {
        source,
        config: definition.featureInfo,
        queryLayers: [queryLayer],
      });
    }
  }

  return [...groups.values()];
}
