import { CollapsibleLayerGroup } from "~/components/map/layer-selector/collapsible-layer-group";
import type { LayerSelectorBaseProps } from "~/components/map/layer-selector/types";
import { Checkbox } from "~/components/ui/checkbox";
import { cn } from "~/lib/utils";

type MultiLayerSelectorProps<TLayerId extends string> =
  LayerSelectorBaseProps<TLayerId> & {
    values: readonly TLayerId[];
    onValuesChange: (values: TLayerId[]) => void;
  };

export function MultiLayerSelector<TLayerId extends string>({
  groupLabel,
  label,
  tooltip,
  ariaLabel,
  options,
  values,
  onValuesChange,
  defaultOpen,
}: MultiLayerSelectorProps<TLayerId>) {
  return (
    <CollapsibleLayerGroup
      groupLabel={groupLabel}
      label={label}
      tooltip={tooltip}
      defaultOpen={defaultOpen}
    >
      <div role="group" aria-label={ariaLabel} className="grid gap-3 px-2 pt-3">
        {options.map((option) => {
          const isChecked = values.includes(option.id);

          return (
            <label
              key={option.id}
              className="flex cursor-pointer items-center gap-2 text-xs"
            >
              <Checkbox
                checked={isChecked}
                onCheckedChange={(checked) => {
                  onValuesChange(
                    checked
                      ? [...values, option.id]
                      : values.filter((value) => value !== option.id),
                  );
                }}
              />
              <span
                className={cn(
                  option.isInScaleRange === false && "text-muted-foreground",
                )}
              >
                {option.label}
              </span>
            </label>
          );
        })}
      </div>
    </CollapsibleLayerGroup>
  );
}
