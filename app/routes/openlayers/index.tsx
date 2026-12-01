import { CatalogPage } from "~/features/catalog/catalog-page";
import type { CatalogItem } from "~/features/catalog/types";

const OPENLAYERS_MAPS = [
  {
    status: "available",
    title: "Poland",
    description:
      "Explore Poland with selectable OpenStreetMap and empty basemaps.",
    href: "/openlayers/poland",
    meta: "OpenLayers",
  },
] as const satisfies readonly CatalogItem[];

export function meta() {
  return [
    { title: "OpenLayers Maps | Map Portal" },
    {
      name: "description",
      content: "Explore maps implemented with OpenLayers.",
    },
  ];
}

export default function OpenLayersIndex() {
  return (
    <CatalogPage
      eyebrow="OpenLayers"
      title="Choose a map"
      description="Maps in this section use OpenLayers-specific sources, layers, controls, and interactions while sharing the portal interface."
      items={OPENLAYERS_MAPS}
      backLink={{ href: "/", label: "All mapping libraries" }}
    />
  );
}
