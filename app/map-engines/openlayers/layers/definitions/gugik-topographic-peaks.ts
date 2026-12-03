import { LAYER_Z_INDEX } from "../layer-z-index";
import type { OgcApiFeaturesLayerDefinition } from "../types";

// Source: GUGiK OGC API Features service, "Wykaz szczytów" collection.
// Collection metadata, queryables, CQL2 filtering, startIndex pagination and
// response sizes were verified directly against the official API.
// https://ogcapi.geoportal.gov.pl/res/sg/topo_szczyty/ogc/features/v1/collections/topo_szczyty_szczyty?f=application%2Fjson

const SERVICE_URL =
  "https://ogcapi.geoportal.gov.pl/res/sg/topo_szczyty/ogc/features/v1";
const COLLECTION_ID = "topo_szczyty_szczyty";

const ATTRIBUTION = {
  label: "Główny Urząd Geodezji i Kartografii",
  url: "https://www.geoportal.gov.pl/",
} as const;

type PeakDefinitionOptions = {
  id: string;
  label: string;
  filter: string;
  color: string;
};

function createPeakDefinition({
  id,
  label,
  filter,
  color,
}: PeakDefinitionOptions): OgcApiFeaturesLayerDefinition {
  return {
    id,
    kind: "ogc-api-features",
    label,
    zIndex: LAYER_Z_INDEX.thematic.peaks,
    serviceUrl: SERVICE_URL,
    collectionId: COLLECTION_ID,
    pageSize: 100,
    pagination: {
      parameter: "startIndex",
    },
    filter: {
      expression: filter,
      language: "cql2-text",
    },
    loadingMode: "all",
    dataProjection: "EPSG:4326",
    attribution: ATTRIBUTION,
    legend: {
      kind: "symbols",
      items: [{ label, color }],
    },
    style: {
      geometryType: "point",
      radius: 5,
      fillColor: color,
      strokeColor: "#ffffff",
      strokeWidth: 1.5,
    },
  };
}

export const gugikPeaks1000To1100 = createPeakDefinition({
  id: "gugik-peaks-1000-1100",
  label: "Peaks 1,000–1,100 m",
  filter: "h_evrf2007 >= 1000 AND h_evrf2007 < 1100",
  color: "#fde7f3",
});

export const gugikPeaks1100To1200 = createPeakDefinition({
  id: "gugik-peaks-1100-1200",
  label: "Peaks 1,100–1,200 m",
  filter: "h_evrf2007 >= 1100 AND h_evrf2007 < 1200",
  color: "#f5b5d5",
});

export const gugikPeaks1200To1500 = createPeakDefinition({
  id: "gugik-peaks-1200-1500",
  label: "Peaks 1,200–1,500 m",
  filter: "h_evrf2007 >= 1200 AND h_evrf2007 < 1500",
  color: "#d946a8",
});

export const gugikPeaks1500To2000 = createPeakDefinition({
  id: "gugik-peaks-1500-2000",
  label: "Peaks 1,500–2,000 m",
  filter: "h_evrf2007 >= 1500 AND h_evrf2007 < 2000",
  color: "#9333a8",
});

export const gugikPeaks2000AndAbove = createPeakDefinition({
  id: "gugik-peaks-2000-plus",
  label: "Peaks 2,000 m and above",
  filter: "h_evrf2007 >= 2000",
  color: "#4a145e",
});

export const GUGIK_TOPOGRAPHIC_PEAK_LAYERS = [
  gugikPeaks1000To1100,
  gugikPeaks1100To1200,
  gugikPeaks1200To1500,
  gugikPeaks1500To2000,
  gugikPeaks2000AndAbove,
] as const;
