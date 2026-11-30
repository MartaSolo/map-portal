import type { ReactNode } from "react";

import {
  Sidebar,
  SidebarInset,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "~/components/ui/sidebar";
import { TooltipProvider } from "~/components/ui/tooltip";

type MapWorkspaceProps = {
  sidebar: ReactNode;
  children: ReactNode;
};

export function MapWorkspace({ sidebar, children }: MapWorkspaceProps) {
  return (
    <TooltipProvider>
      <SidebarProvider className="h-svh min-h-0 overflow-hidden">
        <Sidebar collapsible="icon">
          {sidebar}
          <SidebarRail />
        </Sidebar>

        <SidebarInset className="min-w-0 overflow-hidden">
          <SidebarTrigger className="absolute top-3 left-3 z-10 border bg-background shadow-sm" />
          {children}
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
