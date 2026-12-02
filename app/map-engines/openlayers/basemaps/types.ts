import type { MapLegendContent } from "~/components/map/map-legend/types";

export type BasemapAttribution = {
  label: string;
  url: string;
};

type BaseBasemapDefinition = {
  id: string;
  label: string;
  legend?: MapLegendContent;
};

export type NoBasemapDefinition = BaseBasemapDefinition & {
  kind: "none";
};

export type OsmBasemapDefinition = BaseBasemapDefinition & {
  kind: "osm";
  url: string;
  maxZoom: number;
  attribution: BasemapAttribution;
};

export type WmtsBasemapDefinition = BaseBasemapDefinition & {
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
  attribution: BasemapAttribution;
};

export type BasemapDefinition =
  NoBasemapDefinition | OsmBasemapDefinition | WmtsBasemapDefinition;
