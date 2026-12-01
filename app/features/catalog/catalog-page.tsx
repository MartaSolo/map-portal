import { Link } from "react-router";

import { CatalogCard } from "./catalog-card";
import type { CatalogItem } from "./types";

type CatalogPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: readonly CatalogItem[];
  backLink?: {
    href: string;
    label: string;
  };
};

export function CatalogPage({
  eyebrow,
  title,
  description,
  items,
  backLink,
}: CatalogPageProps) {
  return (
    <main className="min-h-svh bg-background">
      <div className="mx-auto w-full max-w-6xl px-6 py-10 sm:px-10 sm:py-16 lg:px-12 lg:py-24">
        {backLink && (
          <Link
            to={backLink.href}
            className="mb-10 inline-flex text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            ← {backLink.label}
          </Link>
        )}

        <header className="max-w-2xl">
          <p className="text-[0.6875rem] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
            {description}
          </p>
        </header>

        <section
          aria-label={title}
          className="mt-12 grid gap-px bg-border sm:grid-cols-2"
        >
          {items.map((item) => (
            <CatalogCard key={item.title} item={item} />
          ))}
        </section>
      </div>
    </main>
  );
}
