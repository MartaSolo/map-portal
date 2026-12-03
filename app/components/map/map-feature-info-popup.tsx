import { XIcon } from "lucide-react";

import { Button } from "~/components/ui/button";
import { Skeleton } from "~/components/ui/skeleton";

type FeatureInfoPopupStatus = "loading" | "success" | "error";

type FeatureInfoPopupProperty = {
  label: string;
  value: string;
};

type FeatureInfoPopupItem = {
  sourceLayerName: string;
  sectionLabel: string;
  title: string;
  properties: FeatureInfoPopupProperty[];
};

type MapFeatureInfoPopupProps = {
  status: FeatureInfoPopupStatus;
  items: FeatureInfoPopupItem[];
  error: string | null;
  onClose: () => void;
};

function FeatureProperties({
  properties,
}: {
  properties: FeatureInfoPopupProperty[];
}) {
  if (properties.length === 0) return null;

  return (
    <dl className="mt-2 grid grid-cols-[max-content_minmax(0,1fr)] gap-x-3 gap-y-1 text-xs">
      {properties.map((property) => (
        <div key={property.label} className="contents">
          <dt className="text-muted-foreground">{property.label}</dt>
          <dd className="min-w-0 break-words text-right">{property.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function MapFeatureInfoPopup({
  status,
  items,
  error,
  onClose,
}: MapFeatureInfoPopupProps) {
  return (
    <section
      aria-label="Feature information"
      aria-live="polite"
      className="bg-popover text-popover-foreground pointer-events-auto max-h-[min(28rem,70vh)] w-[min(22rem,calc(100vw-2rem))] overflow-auto border shadow-lg"
    >
      <header className="bg-popover sticky top-0 z-10 flex items-center justify-between gap-3 border-b px-3 py-2">
        <h2 className="text-sm font-medium">Feature information</h2>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Close feature information"
          onClick={onClose}
        >
          <XIcon />
        </Button>
      </header>

      <div className="p-3">
        {status === "loading" && (
          <div className="space-y-2" role="status">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-3 w-full" />
          </div>
        )}

        {status === "error" && (
          <p className="text-destructive text-sm">
            {error ?? "Unable to load feature information."}
          </p>
        )}

        {status === "success" && items.length === 0 && (
          <p className="text-muted-foreground text-sm">
            No feature information found at this location.
          </p>
        )}

        {status === "success" && items.length > 0 && (
          <div className="divide-y">
            {items.map((item, index) => (
              <article
                key={`${item.sourceLayerName}-${item.title}-${index}`}
                className="py-3 first:pt-0 last:pb-0"
              >
                <p className="text-muted-foreground text-xs font-medium uppercase">
                  {item.sectionLabel}
                </p>
                <h3 className="mt-0.5 text-sm font-semibold">{item.title}</h3>
                <FeatureProperties properties={item.properties} />
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
