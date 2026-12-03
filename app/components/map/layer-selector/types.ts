export type LayerOption<TLayerId extends string> = {
  id: TLayerId;
  label: string;
  isInScaleRange?: boolean;
};

export type LayerSelectorBaseProps<TLayerId extends string> = {
  options: readonly LayerOption<TLayerId>[];
  groupLabel: string;
  label: string;
  tooltip: string;
  ariaLabel: string;
  defaultOpen?: boolean;
};
