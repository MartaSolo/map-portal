import { useEffect, useRef } from "react";
import Map from "ol/Map.js";
import View from "ol/View.js";
import { transformExtent } from "ol/proj.js";
import "ol/ol.css";

const POLAND_EXTENT = transformExtent(
  [14.12, 49, 24.15, 54.84],
  "EPSG:4326",
  "EPSG:3857",
);

export function PolandMap() {
  const mapElementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapElementRef.current) {
      return;
    }

    const view = new View();
    const map = new Map({
      target: mapElementRef.current,
      view,
    });

    view.fit(POLAND_EXTENT, {
      padding: [48, 48, 48, 48],
    });

    return () => map.setTarget(undefined);
  }, []);

  return (
    <div
      ref={mapElementRef}
      aria-label="Map of Poland"
      className="min-h-0 flex-1 bg-muted/30"
    />
  );
}
