import type { MapLegendContent } from "~/components/map/map-legend/types";

import type { WmsFeatureInfoConfig } from "./feature-info/types";

export type LayerAttribution = {
  label: string;
  url: string;
};

type BaseLayerDefinition = {
  id: string;
  label: string;
  zIndex?: number;
  legend?: MapLegendContent;
  visibility?: {
    minZoom?: number;
    maxZoom?: number;
  };
};

export type NoBasemapDefinition = BaseLayerDefinition & {
  kind: "none";
};

export type OsmLayerDefinition = BaseLayerDefinition & {
  kind: "osm";
  url: string;
  maxZoom: number;
  attribution: LayerAttribution;
};

export type WmtsLayerDefinition = BaseLayerDefinition & {
  kind: "wmts";
  url: string;
  layer: string;
  style: string;
  format: string;
  projection: string;
  matrixSet: string;
  requestEncoding: "KVP" | "REST";
  origin: readonly [number, number];
  tileSize: readonly [number, number];
  matrixIds: readonly string[];
  resolutions: readonly number[];
  sizes: readonly (readonly [number, number])[];
  attribution: LayerAttribution;
};

export type WmsLayerDefinition = BaseLayerDefinition & {
  kind: "wms";
  url: string;
  version: "1.1.1" | "1.3.0";
  layer: string;
  style: string;
  format: string;
  projection: string;
  transparent: boolean;
  featureInfo?: WmsFeatureInfoConfig;
  attribution: LayerAttribution;
};

export type OgcApiFeaturesLayerDefinition = BaseLayerDefinition & {
  kind: "ogc-api-features";
  serviceUrl: string;
  collectionId: string;
  pageSize: number;
  pagination: {
    parameter: "offset" | "startIndex";
  };
  filter?: {
    expression: string;
    language: "cql2-text";
  };
  /**
   * `all` loads the collection once without a spatial filter.
   * `bbox` loads features intersecting the current map extent and may issue
   * additional requests as the user navigates to new areas.
   */
  loadingMode: "all" | "bbox";
  dataProjection: string;
  attribution: LayerAttribution;
  style:
    | {
        geometryType: "line";
        strokeColor: string;
        strokeWidth: number;
      }
    | {
        geometryType: "point";
        radius: number;
        fillColor: string;
        strokeColor: string;
        strokeWidth: number;
      };
};

export type LayerDefinition =
  | OsmLayerDefinition
  | WmtsLayerDefinition
  | WmsLayerDefinition
  | OgcApiFeaturesLayerDefinition;

export type BasemapDefinition = NoBasemapDefinition | LayerDefinition;
