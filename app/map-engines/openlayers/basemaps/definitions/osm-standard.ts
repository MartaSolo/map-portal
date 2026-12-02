import type { OsmBasemapDefinition } from "../types";

// Source: OpenStreetMap tile service and usage policy.
// https://operations.osmfoundation.org/policies/tiles/

export const openStreetMapBasemap = {
  id: "osm-standard",
  kind: "osm",
  label: "OpenStreetMap",
  url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
  maxZoom: 19,
  attribution: {
    label: "© OpenStreetMap contributors",
    url: "https://www.openstreetmap.org/copyright",
  },
} as const satisfies OsmBasemapDefinition;
