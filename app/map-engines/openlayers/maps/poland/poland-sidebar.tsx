import { SingleLayerSelector } from "~/components/map/layer-selector/single-layer-selector";
import { MapSidebarShell } from "~/components/map/map-sidebar-shell";
import {
  BASEMAPS,
  type BasemapId,
} from "~/map-engines/openlayers/basemaps/basemaps";

type PolandSidebarProps = {
  activeBasemapId: BasemapId;
  onBasemapChange: (basemapId: BasemapId) => void;
};

export function PolandSidebar({
  activeBasemapId,
  onBasemapChange,
}: PolandSidebarProps) {
  return (
    <MapSidebarShell
      engineName="OpenLayers"
      engineHref="/openlayers"
      mapName="Poland"
    >
      <SingleLayerSelector
        groupLabel="Map settings"
        label="Basemaps"
        tooltip="Basemaps"
        ariaLabel="Basemap"
        options={BASEMAPS}
        value={activeBasemapId}
        onValueChange={onBasemapChange}
      />
    </MapSidebarShell>
  );
}
