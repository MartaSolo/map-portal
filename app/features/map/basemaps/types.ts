export type BasemapAttribution = {
  label: string;
  url: string;
};

type BaseBasemapDefinition = {
  id: string;
  label: string;
};

export type NoBasemapDefinition = BaseBasemapDefinition & {
  kind: "none";
};

export type OsmBasemapDefinition = BaseBasemapDefinition & {
  kind: "osm";
  url: string;
  maxZoom: number;
  attribution: BasemapAttribution;
};

export type BasemapDefinition = NoBasemapDefinition | OsmBasemapDefinition;
