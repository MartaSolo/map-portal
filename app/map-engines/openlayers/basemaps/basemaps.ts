import type { BasemapDefinition, NoBasemapDefinition } from "./types";
import { gugikOrthophotomapStandardWmts } from "./definitions/gugik-orthophotomap-standard-wmts";
import { openStreetMapBasemap } from "./definitions/osm-standard";

const noBasemap = {
  id: "none",
  kind: "none",
  label: "None",
} satisfies NoBasemapDefinition;

export const BASEMAPS = [
  noBasemap,
  openStreetMapBasemap,
  gugikOrthophotomapStandardWmts,
] as const satisfies readonly BasemapDefinition[];

export type BasemapId = (typeof BASEMAPS)[number]["id"];

export const DEFAULT_BASEMAP_ID = "osm-standard" satisfies BasemapId;

export function getBasemapDefinition(id: BasemapId): BasemapDefinition {
  const definition = BASEMAPS.find((basemap) => basemap.id === id);

  if (!definition) {
    throw new Error(`Unknown basemap: ${id}`);
  }

  return definition;
}
