import { MultiLayerSelector } from "~/components/map/layer-selector/multi-layer-selector";
import { SingleLayerSelector } from "~/components/map/layer-selector/single-layer-selector";
import { MapLegend } from "~/components/map/map-legend/map-legend";
import type { MapLegendItem } from "~/components/map/map-legend/types";
import { MapSidebarShell } from "~/components/map/map-sidebar-shell";
import {
  BASEMAPS,
  type BasemapId,
  getBasemapDefinition,
} from "~/map-engines/openlayers/layers/basemap-catalog";
import {
  THEMATIC_LAYERS,
  type ThematicLayerId,
} from "~/map-engines/openlayers/layers/thematic-layer-catalog";

type PolandSidebarProps = {
  activeBasemapId: BasemapId;
  activeThematicLayerIds: readonly ThematicLayerId[];
  onBasemapChange: (basemapId: BasemapId) => void;
  onThematicLayersChange: (layerIds: ThematicLayerId[]) => void;
};

export function PolandSidebar({
  activeBasemapId,
  activeThematicLayerIds,
  onBasemapChange,
  onThematicLayersChange,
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
        <MultiLayerSelector
          groupLabel="Thematic layers"
          label="Administrative boundaries"
          tooltip="Administrative boundaries"
          ariaLabel="Administrative boundaries"
          options={THEMATIC_LAYERS}
          values={activeThematicLayerIds}
          onValuesChange={onThematicLayersChange}
        />
        <MapLegend items={legendItems} />
      </div>
    </MapSidebarShell>
  );
}
