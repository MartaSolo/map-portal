import { HouseIcon, LibraryIcon, MapIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "~/components/ui/sidebar";

type MapSidebarShellProps = {
  engineName: string;
  engineHref: string;
  mapName: string;
  children: ReactNode;
};

export function MapSidebarShell({
  engineName,
  engineHref,
  mapName,
  children,
}: MapSidebarShellProps) {
  return (
    <>
      <SidebarHeader className="border-b border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Home" render={<Link to="/" />}>
              <HouseIcon />
              <span>Home</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={engineName}
              render={<Link to={engineHref} />}
            >
              <LibraryIcon />
              <span>{engineName}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              isActive
              tooltip={mapName}
              render={<div aria-current="page" />}
            >
              <MapIcon />
              <span>{mapName}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>{children}</SidebarContent>
    </>
  );
}
