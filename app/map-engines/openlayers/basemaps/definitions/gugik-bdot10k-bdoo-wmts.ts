import type { WmtsBasemapDefinition } from "../types";

// Source: GUGiK BDOT10k and BDOO WMTS GetCapabilities.
// https://mapy.geoportal.gov.pl/wss/service/WMTS/guest/wmts/BDOT10k-BDOO?SERVICE=WMTS&REQUEST=GetCapabilities

export const gugikBdot10kBdooWmts = {
  id: "gugik-bdot10k-bdoo",
  kind: "wmts",
  label: "GUGiK BDOT10k / BDOO",
  url: "https://mapy.geoportal.gov.pl/wss/service/WMTS/guest/wmts/BDOT10k-BDOO",
  layer: "BDOT10k",
  style: "default",
  format: "image/png",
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
    [6, 15],
    [12, 30],
    [23, 60],
    [45, 120],
    [89, 239],
    [178, 477],
    [445, 1192],
    [889, 2384],
    [1778, 4768],
    [4444, 11919],
    [8887, 23837],
    [22217, 59591],
    [44433, 119181],
  ],
  attribution: {
    label: "Główny Urząd Geodezji i Kartografii",
    url: "https://www.geoportal.gov.pl/",
  },
  legend: {
    kind: "image",
    url: "https://mapy.geoportal.gov.pl/wss/service/WMTS/guest/wmts/BDOT10k-BDOO/legenda.png",
    alt: "Legend for the GUGiK BDOT10k and BDOO topographic map",
  },
} as const satisfies WmtsBasemapDefinition;
