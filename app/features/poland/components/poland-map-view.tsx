import { useState } from "react";

import { MapWorkspace } from "~/components/map/map-workspace";
import {
  DEFAULT_BASEMAP_ID,
  type BasemapId,
} from "~/features/map/basemaps/basemaps";

import { PolandMap } from "./poland-map";
import { PolandSidebar } from "./poland-sidebar";

export function PolandMapView() {
  const [activeBasemapId, setActiveBasemapId] =
    useState<BasemapId>(DEFAULT_BASEMAP_ID);

  return (
    <MapWorkspace
      sidebar={
        <PolandSidebar
          activeBasemapId={activeBasemapId}
          onBasemapChange={setActiveBasemapId}
        />
      }
    >
      <PolandMap basemapId={activeBasemapId} />
    </MapWorkspace>
  );
}
