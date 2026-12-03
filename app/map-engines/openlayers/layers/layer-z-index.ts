/**
 * Shared rendering levels keep layer order independent of selection history.
 * Gaps between groups and values leave room for future layer types.
 */
export const LAYER_Z_INDEX = {
  basemap: 0,
  administrative: {
    municipalities: 110,
    counties: 120,
    voivodeships: 130,
    stateBoundary: 140,
  },
  thematic: {
    default: 200,
    peaks: 210,
  },
  labels: 300,
  selection: 400,
} as const;
