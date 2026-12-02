export type MapLegendContent =
  | {
      kind: "image";
      url: string;
      alt: string;
    }
  | {
      kind: "link";
      url: string;
      label: string;
    };

export type MapLegendItem = {
  id: string;
  title: string;
  content: MapLegendContent;
};
