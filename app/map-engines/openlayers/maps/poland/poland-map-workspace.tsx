import { MapWorkspace } from "~/components/map/map-workspace";

import { PolandMap } from "./poland-map";
import { PolandMapStoreProvider } from "./poland-map-store-provider";
import { PolandSidebar } from "./poland-sidebar";

export function PolandMapWorkspace() {
  return (
    <PolandMapStoreProvider>
      <MapWorkspace sidebar={<PolandSidebar />}>
        <PolandMap />
      </MapWorkspace>
    </PolandMapStoreProvider>
  );
}
