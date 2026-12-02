import { MultiLayerSelector } from "~/components/map/layer-selector/multi-layer-selector";
import { SingleLayerSelector } from "~/components/map/layer-selector/single-layer-selector";
import { MapLegend } from "~/components/map/map-legend/map-legend";
import type { MapLegendItem } from "~/components/map/map-legend/types";
import { MapSidebarShell } from "~/components/map/map-sidebar-shell";
import {
  BASEMAPS,
  getBasemapDefinition,
} from "~/map-engines/openlayers/layers/basemap-catalog";
import { THEMATIC_LAYERS } from "~/map-engines/openlayers/layers/thematic-layer-catalog";

import { usePolandMapStore } from "./poland-map-store-provider";

export function PolandSidebar() {
  const activeBasemapId = usePolandMapStore((state) => state.activeBasemapId);

  const activeThematicLayerIds = usePolandMapStore(
    (state) => state.activeThematicLayerIds,
  );

  const setActiveBasemapId = usePolandMapStore(
    (state) => state.setActiveBasemapId,
  );

  const setActiveThematicLayerIds = usePolandMapStore(
    (state) => state.setActiveThematicLayerIds,
  );

  const activeBasemap = getBasemapDefinition(activeBasemapId);

  const legendItems: MapLegendItem[] = activeBasemap.legend
    ? [
        {
          id: activeBasemap.id,
          title: activeBasemap.label,
          content: activeBasemap.legend,
        },
      ]
    : [];

  return (
    <MapSidebarShell
      engineName="OpenLayers"
      engineHref="/openlayers"
      mapName="Poland"
    >
      <div className="mt-2 flex flex-col gap-2">
        <SingleLayerSelector
          groupLabel="Map settings"
          label="Basemaps"
          tooltip="Basemaps"
          ariaLabel="Basemap"
          options={BASEMAPS}
          value={activeBasemapId}
          onValueChange={setActiveBasemapId}
        />
        <MultiLayerSelector
          groupLabel="Thematic layers"
          label="Administrative boundaries"
          tooltip="Administrative boundaries"
          ariaLabel="Administrative boundaries"
          options={THEMATIC_LAYERS}
          values={activeThematicLayerIds}
          onValuesChange={setActiveThematicLayerIds}
        />
        <MapLegend items={legendItems} />
      </div>
    </MapSidebarShell>
  );
}
