import { LayersIcon, MapIcon } from "lucide-react";

import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "~/components/ui/sidebar";
import {
  BASEMAPS,
  type BasemapId,
  isBasemapId,
} from "~/features/map/basemaps/basemaps";

type PolandSidebarProps = {
  activeBasemapId: BasemapId;
  onBasemapChange: (basemapId: BasemapId) => void;
};

export function PolandSidebar({
  activeBasemapId,
  onBasemapChange,
}: PolandSidebarProps) {
  return (
    <>
      <SidebarHeader className="border-b border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip="Map Portal">
              <MapIcon />
              <span className="grid flex-1 text-left leading-tight">
                <span className="font-semibold">Map Portal</span>
                <span className="text-[0.625rem] text-muted-foreground">
                  Poland
                </span>
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Map settings</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive tooltip="Basemaps">
                  <LayersIcon />
                  <span>Basemaps</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>

            <RadioGroup
              value={activeBasemapId}
              onValueChange={(value: string) => {
                if (isBasemapId(value)) {
                  onBasemapChange(value);
                }
              }}
              aria-label="Basemap"
              className="px-2 pt-3 group-data-[collapsible=icon]:hidden"
            >
              {BASEMAPS.map((basemap) => (
                <label
                  key={basemap.id}
                  className="flex cursor-pointer items-center gap-2 text-xs"
                >
                  <RadioGroupItem value={basemap.id} />
                  <span>{basemap.label}</span>
                </label>
              ))}
            </RadioGroup>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </>
  );
}
