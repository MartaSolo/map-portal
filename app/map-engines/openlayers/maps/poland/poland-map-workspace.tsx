import { useState } from "react";

import { MapWorkspace } from "~/components/map/map-workspace";
import {
  DEFAULT_BASEMAP_ID,
  type BasemapId,
} from "~/map-engines/openlayers/basemaps/basemaps";

import { PolandMap } from "./poland-map";
import { PolandSidebar } from "./poland-sidebar";

export function PolandMapWorkspace() {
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
