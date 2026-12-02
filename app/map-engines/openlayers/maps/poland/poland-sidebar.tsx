import { SingleLayerSelector } from "~/components/map/layer-selector/single-layer-selector";
import { MapLegend } from "~/components/map/map-legend/map-legend";
import type { MapLegendItem } from "~/components/map/map-legend/types";
import { MapSidebarShell } from "~/components/map/map-sidebar-shell";
import {
  BASEMAPS,
  type BasemapId,
  getBasemapDefinition,
} from "~/map-engines/openlayers/basemaps/basemaps";

type PolandSidebarProps = {
  activeBasemapId: BasemapId;
  onBasemapChange: (basemapId: BasemapId) => void;
};

export function PolandSidebar({
  activeBasemapId,
  onBasemapChange,
}: PolandSidebarProps) {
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
          onValueChange={onBasemapChange}
        />
        <MapLegend items={legendItems} />
      </div>
    </MapSidebarShell>
  );
}
