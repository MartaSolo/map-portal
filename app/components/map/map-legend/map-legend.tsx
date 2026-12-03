import { BookOpenIcon, ChevronDownIcon, ExternalLinkIcon } from "lucide-react";
import { useId, useState } from "react";

import type { MapLegendItem } from "~/components/map/map-legend/types";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "~/components/ui/sidebar";

type MapLegendProps = {
  items: readonly MapLegendItem[];
};

export function MapLegend({ items }: MapLegendProps) {
  const [isOpen, setIsOpen] = useState(true);
  const contentId = useId();

  if (items.length === 0) {
    return null;
  }

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Map information</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              type="button"
              tooltip="Legend"
              aria-expanded={isOpen}
              aria-controls={contentId}
              onClick={() => setIsOpen((open) => !open)}
            >
              <BookOpenIcon />
              <span>Legend</span>
              <ChevronDownIcon
                className={`ml-auto transition-transform ${isOpen ? "rotate-180" : ""}`}
              />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        {isOpen ? (
          <div
            id={contentId}
            className="space-y-4 px-2 pt-3 group-data-[collapsible=icon]:hidden"
          >
            {items.map((item) => (
              <section key={item.id} className="space-y-2">
                <h3 className="text-xs font-medium">{item.title}</h3>
                {item.content.kind === "image" ? (
                  <div className="max-h-96 overflow-auto border border-sidebar-border bg-white p-2">
                    <img
                      src={item.content.url}
                      alt={item.content.alt}
                      loading="lazy"
                      className="h-auto max-w-none"
                    />
                  </div>
                ) : item.content.kind === "link" ? (
                  <a
                    href={item.content.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs underline-offset-4 hover:underline"
                  >
                    {item.content.label}
                    <ExternalLinkIcon className="size-3" />
                  </a>
                ) : (
                  <ul className="space-y-1.5">
                    {item.content.items.map((symbol) => (
                      <li
                        key={symbol.label}
                        className="flex items-center gap-2 text-xs"
                      >
                        <span
                          aria-hidden="true"
                          className="size-3 shrink-0 rounded-full border border-black/40"
                          style={{ backgroundColor: symbol.color }}
                        />
                        <span>{symbol.label}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        ) : null}
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
