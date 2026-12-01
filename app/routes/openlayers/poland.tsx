import { PolandMapWorkspace } from "~/map-engines/openlayers/maps/poland/poland-map-workspace";

export function meta() {
  return [
    { title: "Poland | OpenLayers | Map Portal" },
    {
      name: "description",
      content: "Explore Poland on an interactive OpenLayers map.",
    },
  ];
}

export default function OpenLayersPoland() {
  return <PolandMapWorkspace />;
}
