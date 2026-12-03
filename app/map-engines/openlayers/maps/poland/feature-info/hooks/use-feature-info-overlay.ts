import { useCallback, useEffect, useRef } from "react";
import type OlMap from "ol/Map.js";
import Overlay from "ol/Overlay.js";

import type {
  FeatureInfoStatus,
  PopupCoordinate,
} from "../../poland-map-store";

type UseFeatureInfoOverlayOptions = {
  popupCoordinate: PopupCoordinate | null;
  contentVersion: unknown;
  status: FeatureInfoStatus;
};

/** Owns the OpenLayers overlay used to position the React popup. */
export function useFeatureInfoOverlay({
  popupCoordinate,
  contentVersion,
  status,
}: UseFeatureInfoOverlayOptions) {
  const popupElementRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<OlMap>(null);
  const overlayRef = useRef<Overlay>(null);

  const attachToMap = useCallback((map: OlMap) => {
    const element = popupElementRef.current;

    if (!element) return () => undefined;

    const overlay = new Overlay({
      element,
      positioning: "bottom-center",
      offset: [0, -12],
      stopEvent: true,
      autoPan: {
        animation: { duration: 250 },
        margin: 16,
      },
    });

    map.addOverlay(overlay);
    mapRef.current = map;
    overlayRef.current = overlay;

    return () => {
      map.removeOverlay(overlay);
      overlay.setElement(undefined);
      overlayRef.current = null;
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const overlay = overlayRef.current;
    const popupElement = popupElementRef.current;

    if (!map || !overlay || !popupElement) return;

    if (!popupCoordinate) {
      overlay.setPosition(undefined);
      return;
    }

    const animationFrame = requestAnimationFrame(() => {
      const pixel = map.getPixelFromCoordinate(popupCoordinate);
      const popupHeight = popupElement.offsetHeight;
      const placeBelow = pixel[1] < popupHeight + 24;

      overlay.setPositioning(placeBelow ? "top-center" : "bottom-center");
      overlay.setOffset(placeBelow ? [0, 12] : [0, -12]);
      overlay.setPosition(popupCoordinate);
    });

    return () => cancelAnimationFrame(animationFrame);
  }, [contentVersion, popupCoordinate, status]);

  return { popupElementRef, attachToMap };
}
