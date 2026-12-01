import { CollapsibleLayerGroup } from "~/components/map/layer-selector/collapsible-layer-group";
import type { LayerSelectorBaseProps } from "~/components/map/layer-selector/types";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";

type SingleLayerSelectorProps<TLayerId extends string> =
  LayerSelectorBaseProps<TLayerId> & {
    value: TLayerId;
    onValueChange: (value: TLayerId) => void;
  };

export function SingleLayerSelector<TLayerId extends string>({
  groupLabel,
  label,
  tooltip,
  ariaLabel,
  options,
  value,
  onValueChange,
  defaultOpen,
}: SingleLayerSelectorProps<TLayerId>) {
  return (
    <CollapsibleLayerGroup
      groupLabel={groupLabel}
      label={label}
      tooltip={tooltip}
      defaultOpen={defaultOpen}
    >
      <RadioGroup
        value={value}
        onValueChange={(nextValue: string) => {
          const option = options.find((item) => item.id === nextValue);

          if (option) {
            onValueChange(option.id);
          }
        }}
        aria-label={ariaLabel}
        className="px-2 pt-3"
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
    </CollapsibleLayerGroup>
  );
}
