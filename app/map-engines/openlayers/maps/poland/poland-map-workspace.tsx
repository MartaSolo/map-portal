import { useState } from "react";

import { MapWorkspace } from "~/components/map/map-workspace";
import {
  DEFAULT_BASEMAP_ID,
  type BasemapId,
} from "~/map-engines/openlayers/layers/basemap-catalog";
import type { ThematicLayerId } from "~/map-engines/openlayers/layers/thematic-layer-catalog";

import { PolandMap } from "./poland-map";
import { PolandSidebar } from "./poland-sidebar";

export function PolandMapWorkspace() {
  const [activeBasemapId, setActiveBasemapId] =
    useState<BasemapId>(DEFAULT_BASEMAP_ID);

  const [activeThematicLayerIds, setActiveThematicLayerIds] = useState<
    ThematicLayerId[]
  >([]);

  return (
    <MapWorkspace
      sidebar={
        <PolandSidebar
          activeBasemapId={activeBasemapId}
          activeThematicLayerIds={activeThematicLayerIds}
          onBasemapChange={setActiveBasemapId}
          onThematicLayersChange={setActiveThematicLayerIds}
        />
      }
    >
      <PolandMap
        basemapId={activeBasemapId}
        thematicLayerIds={activeThematicLayerIds}
      />
    </MapWorkspace>
  );
}
