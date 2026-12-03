export type MapFeatureInfoProperty = {
  label: string;
  value: string;
};

export type MapFeatureInfoItem = {
  sourceLayerName: string;
  sectionLabel: string;
  title: string;
  properties: MapFeatureInfoProperty[];
};

export type WmsFeatureInfoParserId = "gugik-prg-xml";

export type WmsFeatureInfoConfig = {
  infoFormat: string;
  parser: WmsFeatureInfoParserId;
};
