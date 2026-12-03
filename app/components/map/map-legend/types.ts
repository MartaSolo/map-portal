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
    }
  | {
      kind: "symbols";
      items: readonly {
        label: string;
        color: string;
      }[];
    };

export type MapLegendItem = {
  id: string;
  title: string;
  content: MapLegendContent;
};
