import type { LayerDefinition } from "./types";

/** Mirrors the zoom range rules used by OpenLayers layer rendering. */
export function isLayerInScaleRange(
  definition: LayerDefinition,
  currentZoom: number | null,
) {
  if (currentZoom === null) return true;

  const { minZoom, maxZoom } = definition.visibility ?? {};
  const isAboveMinimum = minZoom === undefined || currentZoom > minZoom;
  const isAtOrBelowMaximum = maxZoom === undefined || currentZoom <= maxZoom;

  return isAboveMinimum && isAtOrBelowMaximum;
}
