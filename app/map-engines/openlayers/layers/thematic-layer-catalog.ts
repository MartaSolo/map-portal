import { gugikPrgVoivodeships } from "./definitions/gugik-prg-voivodeships";
import type { LayerDefinition } from "./types";

export const THEMATIC_LAYERS = [
  gugikPrgVoivodeships,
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
