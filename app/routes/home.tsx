import { CatalogPage } from "~/features/catalog/catalog-page";
import { ENGINE_CATALOG } from "~/features/catalog/engine-catalog";

export function meta() {
  return [
    { title: "Map Portal" },
    {
      name: "description",
      content: "Explore maps built with different web mapping libraries.",
    },
  ];
}

export default function Home() {
  return (
    <CatalogPage
      eyebrow="Map Portal"
      title="Choose a mapping library"
      description="Explore the same portal concept through different web mapping engines. Each section keeps its own map implementation while sharing a consistent interface."
      items={ENGINE_CATALOG}
    />
  );
}
