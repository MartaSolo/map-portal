import { LayersIcon, MapIcon } from "lucide-react";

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

export function PolandSidebar() {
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

            <p className="px-2 pt-3 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
              Basemap controls will appear here.
            </p>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </>
  );
}
