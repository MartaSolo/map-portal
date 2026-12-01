import { ArrowRightIcon, Clock3Icon } from "lucide-react";
import { Link } from "react-router";

import type { CatalogItem } from "./types";

type CatalogCardProps = {
  item: CatalogItem;
};

const cardClassName =
  "group flex min-h-56 flex-col justify-between border bg-card p-6 text-card-foreground transition-colors";

export function CatalogCard({ item }: CatalogCardProps) {
  const content = (
    <>
      <div>
        <div className="mb-8 flex items-center justify-between gap-4">
          <span className="text-[0.6875rem] font-medium tracking-[0.16em] text-muted-foreground uppercase">
            Mapping engine
          </span>
          <span className="border px-2 py-1 text-[0.625rem] font-medium tracking-wide text-muted-foreground uppercase">
            {item.meta}
          </span>
        </div>
        <h2 className="text-xl font-semibold tracking-tight">{item.title}</h2>
        <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
          {item.description}
        </p>
      </div>

      <div className="mt-8 flex items-center gap-2 text-xs font-medium">
        {item.status === "available" ? (
          <>
            Explore maps
            <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-1" />
          </>
        ) : (
          <>
            <Clock3Icon className="size-3.5" />
            Planned
          </>
        )}
      </div>
    </>
  );

  if (item.status === "available") {
    return (
      <Link
        to={item.href}
        className={`${cardClassName} hover:border-foreground/30 hover:bg-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
      >
        {content}
      </Link>
    );
  }

  return (
    <article className={`${cardClassName} bg-muted/20 text-muted-foreground`}>
      {content}
    </article>
  );
}
