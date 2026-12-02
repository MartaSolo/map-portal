import type { OgcApiFeaturesLayerDefinition } from "../types";

// Source: GUGiK OGC API Features service for the State Register of Borders
// (PRG), GranicaWojewodztwa collection.
// https://ogcapi.geoportal.gov.pl/res/ims/maps/PRG/apiFeatures/collections/GranicaWojewodztwa?f=html

export const gugikPrgVoivodeships = {
  id: "gugik-prg-voivodeships",
  kind: "ogc-api-features",
  label: "Voivodeships",
  url: "https://ogcapi.geoportal.gov.pl/res/ims/maps/PRG/apiFeatures/collections/GranicaWojewodztwa/items?f=json&limit=100",
  dataProjection: "EPSG:4326",
  attribution: {
    label: "Główny Urząd Geodezji i Kartografii",
    url: "https://www.geoportal.gov.pl/",
  },
  style: {
    strokeColor: "#dc2626",
    strokeWidth: 2,
  },
} as const satisfies OgcApiFeaturesLayerDefinition;
