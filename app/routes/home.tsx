import { PolandMapView } from "~/features/poland/components/poland-map-view";

export function meta() {
  return [
    { title: "Map Portal" },
    {
      name: "description",
      content:
        "Explore spatial data from multiple sources on an interactive map.",
    },
  ];
}

export default function Home() {
  return <PolandMapView />;
}
