import type {
  BasemapDefinition,
  NoBasemapDefinition,
  OsmBasemapDefinition,
} from "./types";

const noBasemap = {
  id: "none",
  kind: "none",
  label: "None",
} satisfies NoBasemapDefinition;

const openStreetMapBasemap = {
  id: "osm-standard",
  kind: "osm",
  label: "OpenStreetMap",
  url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  maxZoom: 19,
  attribution: {
    label: "© OpenStreetMap contributors",
    url: "https://www.openstreetmap.org/copyright",
  },
} satisfies OsmBasemapDefinition;

export const BASEMAPS = [
  noBasemap,
  openStreetMapBasemap,
] as const satisfies readonly BasemapDefinition[];

export type BasemapId = (typeof BASEMAPS)[number]["id"];

export const DEFAULT_BASEMAP_ID = "osm-standard" satisfies BasemapId;

export function isBasemapId(value: string): value is BasemapId {
  return BASEMAPS.some((basemap) => basemap.id === value);
}

export function getBasemapDefinition(id: BasemapId): BasemapDefinition {
  const definition = BASEMAPS.find((basemap) => basemap.id === id);

  if (!definition) {
    throw new Error(`Unknown basemap: ${id}`);
  }

  return definition;
}
