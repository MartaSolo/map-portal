import type { BasemapDefinition, NoBasemapDefinition } from "./types";
import { gugikBdot10kBdooWmts } from "./definitions/gugik-bdot10k-bdoo-wmts";
import { openStreetMapBasemap } from "./definitions/osm-standard";
import { gugikOrthophotomapStandardWmts } from "./definitions/gugik-orthophotomap-standard-wmts";
import { gugikHypsometryAndShadedReliefWmts } from "./definitions/gugik-hypsometry-and-shaded-relief-wmts";

const noBasemap = {
  id: "none",
  kind: "none",
  label: "None",
} satisfies NoBasemapDefinition;

export const BASEMAPS = [
  noBasemap,
  openStreetMapBasemap,
  gugikOrthophotomapStandardWmts,
  gugikHypsometryAndShadedReliefWmts,
  gugikBdot10kBdooWmts,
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
