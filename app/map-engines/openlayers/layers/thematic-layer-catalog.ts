import {
  gugikPrgCountiesWms,
  gugikPrgMunicipalitiesWms,
  gugikPrgStateBoundaryWms,
  gugikPrgVoivodeshipsWms,
} from "./definitions/gugik-prg-administrative-boundaries-wms";
import { GUGIK_TOPOGRAPHIC_PEAK_LAYERS } from "./definitions/gugik-topographic-peaks";
import type { LayerDefinition } from "./types";

export const ADMINISTRATIVE_BOUNDARY_LAYERS = [
  gugikPrgStateBoundaryWms,
  gugikPrgVoivodeshipsWms,
  gugikPrgCountiesWms,
  gugikPrgMunicipalitiesWms,
] as const satisfies readonly LayerDefinition[];

export const PEAK_LAYERS = GUGIK_TOPOGRAPHIC_PEAK_LAYERS;

export const THEMATIC_LAYERS = [
  ...ADMINISTRATIVE_BOUNDARY_LAYERS,
  ...PEAK_LAYERS,
] as const satisfies readonly LayerDefinition[];

export type ThematicLayerId = (typeof THEMATIC_LAYERS)[number]["id"];

export function getThematicLayerDefinition(
  id: ThematicLayerId,
): LayerDefinition {
  const definition = THEMATIC_LAYERS.find((layer) => layer.id === id);

  if (!definition) {
    throw new Error(`Unknown thematic layer: ${id}`);
  }

  return definition;
}
