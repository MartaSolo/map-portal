import { LibraryIcon, MapIcon } from "lucide-react";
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
            <SidebarMenuButton
              size="lg"
              tooltip="Map Portal"
              render={<Link to="/" />}
            >
              <MapIcon />
              <span className="grid flex-1 text-left leading-tight">
                <span className="font-semibold">Map Portal</span>
                <span className="text-[0.625rem] text-muted-foreground">
                  {mapName}
                </span>
              </span>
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
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>{children}</SidebarContent>
    </>
  );
}
