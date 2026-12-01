import { BasemapSelector } from "~/components/map/basemap-selector";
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
      <BasemapSelector
        options={BASEMAPS}
        value={activeBasemapId}
        onValueChange={onBasemapChange}
      />
    </MapSidebarShell>
  );
}
