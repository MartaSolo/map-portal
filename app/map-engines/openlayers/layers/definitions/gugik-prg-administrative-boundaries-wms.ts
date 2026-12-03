import type { WmsLayerDefinition } from "../types";
import { LAYER_Z_INDEX } from "../layer-z-index";

// Source: GUGiK WMS viewing service for the State Register of Borders (PRG).
// Layer identifiers, EPSG:2180 support and queryability were verified in its
// GetCapabilities document.
// https://mapy.geoportal.gov.pl/wss/service/PZGIK/PRG/WMS/AdministrativeBoundaries?SERVICE=WMS&REQUEST=GetCapabilities

const SERVICE_URL =
  "https://mapy.geoportal.gov.pl/wss/service/PZGIK/PRG/WMS/AdministrativeBoundaries";

const ATTRIBUTION = {
  label: "Główny Urząd Geodezji i Kartografii",
  url: "https://www.geoportal.gov.pl/",
} as const;

function createAdministrativeBoundaryWmsDefinition(
  id: string,
  label: string,
  layer: string,
  zIndex: number,
  visibility?: WmsLayerDefinition["visibility"],
): WmsLayerDefinition {
  return {
    id,
    kind: "wms",
    label,
    zIndex,
    url: SERVICE_URL,
    // WMS 1.1.1 keeps the EPSG:2180 BBOX in x/y order. With WMS 1.3.0,
    // the service and the proj4-registered OpenLayers projection interpret
    // the official northing/easting axis order differently.
    version: "1.1.1",
    layer,
    style: "default",
    format: "image/png",
    projection: "EPSG:2180",
    transparent: true,
    featureInfo: {
      infoFormat: "text/xml",
      parser: "gugik-prg-xml",
    },
    visibility,
    attribution: ATTRIBUTION,
  };
}

export const gugikPrgStateBoundaryWms =
  createAdministrativeBoundaryWmsDefinition(
    "gugik-prg-state-boundary-wms",
    "State boundary",
    "A00_Granice_panstwa",
    LAYER_Z_INDEX.administrative.stateBoundary,
  );

export const gugikPrgVoivodeshipsWms =
  createAdministrativeBoundaryWmsDefinition(
    "gugik-prg-voivodeships-wms",
    "Voivodeships",
    "A01_Granice_wojewodztw",
    LAYER_Z_INDEX.administrative.voivodeships,
  );

export const gugikPrgCountiesWms = createAdministrativeBoundaryWmsDefinition(
  "gugik-prg-counties-wms",
  "Counties",
  "A02_Granice_powiatow",
  LAYER_Z_INDEX.administrative.counties,
  { minZoom: 8.5 },
);

export const gugikPrgMunicipalitiesWms =
  createAdministrativeBoundaryWmsDefinition(
    "gugik-prg-municipalities-wms",
    "Municipalities",
    "A03_Granice_gmin",
    LAYER_Z_INDEX.administrative.municipalities,
    { minZoom: 10.5 },
  );
