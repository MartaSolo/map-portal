import type { WmtsBasemapDefinition } from "../types";

// Source: GUGiK Hypsometry And Shaded Relief WMTS GetCapabilities.
// https://mapy.geoportal.gov.pl/wss/service/PZGIK/NMT/GRID1/WMTS/HypsometryAndShadedRelief?SERVICE=WMTS&REQUEST=GetCapabilities

export const gugikHypsometryAndShadedReliefWmts = {
  id: "gugik-hypsometry-and-shaded-relief",
  kind: "wmts",
  label: "GUGiK Hypsometry and Shaded Relief",
  url: "https://mapy.geoportal.gov.pl/wss/service/PZGIK/NMT/GRID1/WMTS/HypsometryAndShadedRelief",
  layer: "HipsoCien",
  style: "default",
  format: "image/jpeg",
  projection: "EPSG:2180",
  matrixSet: "EPSG:2180",
  requestEncoding: "KVP",
  origin: [100000, 850000],
  tileSize: [512, 512],
  matrixIds: [
    "EPSG:2180:0",
    "EPSG:2180:1",
    "EPSG:2180:2",
    "EPSG:2180:3",
    "EPSG:2180:4",
    "EPSG:2180:5",
    "EPSG:2180:6",
    "EPSG:2180:7",
    "EPSG:2180:8",
    "EPSG:2180:9",
    "EPSG:2180:10",
    "EPSG:2180:11",
    "EPSG:2180:12",
  ],
  resolutions: [
    2116.6709, 1058.33545, 529.167725, 264.5838625, 132.29193125, 66.145965625,
    26.45838625, 13.229193125, 6.6145965625, 2.645838625, 1.3229193125,
    0.529167725, 0.2645838625,
  ],
  sizes: [
    [1, 1],
    [2, 2],
    [3, 3],
    [6, 6],
    [12, 11],
    [23, 22],
    [57, 54],
    [114, 108],
    [228, 215],
    [569, 536],
    [1137, 1071],
    [2843, 2676],
    [5685, 5352],
  ],
  attribution: {
    label: "Główny Urząd Geodezji i Kartografii",
    url: "https://www.geoportal.gov.pl/",
  },
  legend: {
    kind: "image",
    url: "https://mapy.geoportal.gov.pl/wss/service/PZGIK/NMT/GRID1/WMTS/HypsometryAndShadedRelief/legenda.png",
    alt: "Legend for GUGiK hypsometry and shaded relief",
  },
} as const satisfies WmtsBasemapDefinition;
