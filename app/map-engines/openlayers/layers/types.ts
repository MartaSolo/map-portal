import type { MapLegendContent } from "~/components/map/map-legend/types";

export type LayerAttribution = {
  label: string;
  url: string;
};

type BaseLayerDefinition = {
  id: string;
  label: string;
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

export type OgcApiFeaturesLayerDefinition = BaseLayerDefinition & {
  kind: "ogc-api-features";
  url: string;
  dataProjection: string;
  attribution: LayerAttribution;
  style: {
    strokeColor: string;
    strokeWidth: number;
  };
};

export type LayerDefinition =
  OsmLayerDefinition | WmtsLayerDefinition | OgcApiFeaturesLayerDefinition;

export type BasemapDefinition = NoBasemapDefinition | LayerDefinition;
