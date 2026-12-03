import type { Coordinate } from "ol/coordinate.js";
import type { ProjectionLike } from "ol/proj.js";
import ImageWMS from "ol/source/ImageWMS.js";

import { parseWmsFeatureInfo } from "./parse-wms-feature-info";
import type { WmsFeatureInfoConfig } from "./types";

export type WmsFeatureInfoQueryLayer = {
  name: string;
  style: string;
};

type FetchWmsFeatureInfoOptions = {
  source: ImageWMS;
  coordinate: Coordinate;
  resolution: number;
  projection: ProjectionLike;
  config: WmsFeatureInfoConfig;
  queryLayers: WmsFeatureInfoQueryLayer[];
  signal?: AbortSignal;
};

/** Fetches and normalizes feature information from one WMS service. */
export async function fetchWmsFeatureInfo({
  source,
  coordinate,
  resolution,
  projection,
  config,
  queryLayers,
  signal,
}: FetchWmsFeatureInfoOptions) {
  if (queryLayers.length === 0) return [];

  const url = source.getFeatureInfoUrl(coordinate, resolution, projection, {
    INFO_FORMAT: config.infoFormat,
    FEATURE_COUNT: 10,
    LAYERS: queryLayers.map((layer) => layer.name).join(","),
    QUERY_LAYERS: queryLayers.map((layer) => layer.name).join(","),
    STYLES: queryLayers.map((layer) => layer.style).join(","),
  });

  if (!url) return [];

  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(
      `WMS GetFeatureInfo request failed with status ${response.status}.`,
    );
  }

  return parseWmsFeatureInfo(config.parser, await response.text());
}
