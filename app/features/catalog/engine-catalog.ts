import type { CatalogItem } from "./types";

export const ENGINE_CATALOG = [
  {
    status: "available",
    title: "OpenLayers",
    description:
      "A flexible, open-source mapping library for raster and vector data.",
    href: "/openlayers",
    meta: "Available",
  },
  {
    status: "planned",
    title: "MapLibre GL JS",
    description: "An open-source engine for GPU-accelerated vector tile maps.",
    meta: "Coming soon",
  },
] as const satisfies readonly CatalogItem[];
