import { LayersIcon } from "lucide-react";

import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "~/components/ui/sidebar";

type BasemapOption<TBasemapId extends string> = {
  id: TBasemapId;
  label: string;
};

type BasemapSelectorProps<TBasemapId extends string> = {
  options: readonly BasemapOption<TBasemapId>[];
  value: TBasemapId;
  onValueChange: (value: TBasemapId) => void;
};

export function BasemapSelector<TBasemapId extends string>({
  options,
  value,
  onValueChange,
}: BasemapSelectorProps<TBasemapId>) {
  return (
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
          value={value}
          onValueChange={(nextValue: string) => {
            const option = options.find((item) => item.id === nextValue);

            if (option) {
              onValueChange(option.id);
            }
          }}
          aria-label="Basemap"
          className="px-2 pt-3 group-data-[collapsible=icon]:hidden"
        >
          {options.map((option) => (
            <label
              key={option.id}
              className="flex cursor-pointer items-center gap-2 text-xs"
            >
              <RadioGroupItem value={option.id} />
              <span>{option.label}</span>
            </label>
          ))}
        </RadioGroup>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
