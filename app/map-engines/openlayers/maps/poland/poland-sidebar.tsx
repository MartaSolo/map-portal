import { MultiLayerSelector } from "~/components/map/layer-selector/multi-layer-selector";
import { SingleLayerSelector } from "~/components/map/layer-selector/single-layer-selector";
import { MapLegend } from "~/components/map/map-legend/map-legend";
import type { MapLegendItem } from "~/components/map/map-legend/types";
import { MapSidebarShell } from "~/components/map/map-sidebar-shell";
import {
  BASEMAPS,
  getBasemapDefinition,
} from "~/map-engines/openlayers/layers/basemap-catalog";
import { isLayerInScaleRange } from "~/map-engines/openlayers/layers/is-layer-in-scale-range";
import {
  ADMINISTRATIVE_BOUNDARY_LAYERS,
  getThematicLayerDefinition,
  PEAK_LAYERS,
  type ThematicLayerId,
} from "~/map-engines/openlayers/layers/thematic-layer-catalog";
import type { LayerDefinition } from "~/map-engines/openlayers/layers/types";

import { usePolandMapStore } from "./poland-map-store-provider";

export function PolandSidebar() {
  const activeBasemapId = usePolandMapStore((state) => state.activeBasemapId);

  const activeThematicLayerIds = usePolandMapStore(
    (state) => state.activeThematicLayerIds,
  );

  const currentZoom = usePolandMapStore((state) => state.currentZoom);

  const setActiveBasemapId = usePolandMapStore(
    (state) => state.setActiveBasemapId,
  );

  const setActiveThematicLayerIds = usePolandMapStore(
    (state) => state.setActiveThematicLayerIds,
  );

  const activeBasemap = getBasemapDefinition(activeBasemapId);
  const createThematicLayerOption = (definition: LayerDefinition) => ({
    id: definition.id,
    label: definition.label,
    isInScaleRange: isLayerInScaleRange(definition, currentZoom),
  });
  const administrativeLayerOptions = ADMINISTRATIVE_BOUNDARY_LAYERS.map(
    createThematicLayerOption,
  );
  const peakLayerOptions = PEAK_LAYERS.map(createThematicLayerOption);
  const activePeakIds = new Set(
    PEAK_LAYERS.map((definition) => definition.id).filter((id) =>
      activeThematicLayerIds.includes(id),
    ),
  );
  const activePeakSymbols = PEAK_LAYERS.filter((definition) =>
    activePeakIds.has(definition.id),
  ).flatMap((definition) =>
    definition.legend?.kind === "symbols" ? definition.legend.items : [],
  );

  const legendItems: MapLegendItem[] = [
    ...(activeBasemap.legend
      ? [
          {
            id: activeBasemap.id,
            title: activeBasemap.label,
            content: activeBasemap.legend,
          },
        ]
      : []),
    ...activeThematicLayerIds.flatMap((layerId) => {
      if (activePeakIds.has(layerId)) return [];

      const definition = getThematicLayerDefinition(layerId);

      return definition.legend
        ? [
            {
              id: definition.id,
              title: definition.label,
              content: definition.legend,
            },
          ]
        : [];
    }),
    ...(activePeakSymbols.length > 0
      ? [
          {
            id: "peaks-by-elevation",
            title: "Peaks by elevation",
            content: {
              kind: "symbols" as const,
              items: activePeakSymbols,
            },
          },
        ]
      : []),
  ];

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
        <MultiLayerSelector<ThematicLayerId>
          groupLabel="Thematic layers"
          label="Administrative boundaries"
          tooltip="Administrative boundaries"
          ariaLabel="Administrative boundaries"
          options={administrativeLayerOptions}
          values={activeThematicLayerIds}
          onValuesChange={setActiveThematicLayerIds}
        />
        <MultiLayerSelector<ThematicLayerId>
          groupLabel="Thematic layers"
          label="Peaks by elevation"
          tooltip="Peaks by elevation"
          ariaLabel="Peaks by elevation"
          options={peakLayerOptions}
          values={activeThematicLayerIds}
          onValuesChange={setActiveThematicLayerIds}
        />
        <MapLegend items={legendItems} />
      </div>
    </MapSidebarShell>
  );
}
