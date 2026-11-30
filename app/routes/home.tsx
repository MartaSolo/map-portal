import { MapWorkspace } from "~/components/map/map-workspace";
import { PolandMap } from "~/features/poland/components/poland-map";
import { PolandSidebar } from "~/features/poland/components/poland-sidebar";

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
  return (
    <MapWorkspace sidebar={<PolandSidebar />}>
      <PolandMap />
    </MapWorkspace>
  );
}
