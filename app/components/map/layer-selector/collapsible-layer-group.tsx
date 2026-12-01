import { ChevronDownIcon, LayersIcon } from "lucide-react";
import type { ReactNode } from "react";
import { useId, useState } from "react";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "~/components/ui/sidebar";

type CollapsibleLayerGroupProps = {
  groupLabel: string;
  label: string;
  tooltip: string;
  children: ReactNode;
  defaultOpen?: boolean;
};

export function CollapsibleLayerGroup({
  groupLabel,
  label,
  tooltip,
  children,
  defaultOpen = true,
}: CollapsibleLayerGroupProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>{groupLabel}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              type="button"
              tooltip={tooltip}
              aria-expanded={isOpen}
              aria-controls={contentId}
              onClick={() => setIsOpen((open) => !open)}
            >
              <LayersIcon />
              <span>{label}</span>
              <ChevronDownIcon
                className={`ml-auto transition-transform ${isOpen ? "rotate-180" : ""}`}
              />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        {isOpen ? (
          <div id={contentId} className="group-data-[collapsible=icon]:hidden">
            {children}
          </div>
        ) : null}
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
