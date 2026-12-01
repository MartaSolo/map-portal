export type AvailableCatalogItem = {
  status: "available";
  title: string;
  description: string;
  href: string;
  meta?: string;
};

export type PlannedCatalogItem = {
  status: "planned";
  title: string;
  description: string;
  meta?: string;
};

export type CatalogItem = AvailableCatalogItem | PlannedCatalogItem;
