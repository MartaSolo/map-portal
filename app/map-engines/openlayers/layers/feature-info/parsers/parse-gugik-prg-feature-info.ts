import type { MapFeatureInfoItem, MapFeatureInfoProperty } from "../types";

const FEATURE_TYPE_LABELS: Record<string, string> = {
  panstwo: "State",
  wojewodztwo: "Voivodeship",
  powiat: "County",
  gmina: "Municipality",
};

const FEATURE_TYPE_PROPERTY = "Rodzaj jednostki";
const FEATURE_NAME_PROPERTY = "Nazwa jednostki";

function readProperties(layerElement: Element): MapFeatureInfoProperty[] {
  return Array.from(layerElement.children)
    .filter((element) => element.localName === "Attribute")
    .map((element) => ({
      label: element.getAttribute("Name")?.trim() ?? "",
      value: element.textContent?.trim() ?? "",
    }))
    .filter((property) => property.label && property.value);
}

/** Parses the XML returned by the GUGiK PRG WMS GetFeatureInfo request. */
export function parseGugikPrgFeatureInfo(xml: string): MapFeatureInfoItem[] {
  const document = new DOMParser().parseFromString(xml, "application/xml");

  if (document.querySelector("parsererror")) {
    throw new Error("The PRG GetFeatureInfo response is not valid XML.");
  }

  const featureMembers = Array.from(
    document.getElementsByTagNameNS("*", "featureMember"),
  );

  return featureMembers.flatMap((featureMember) => {
    const layerElement = Array.from(featureMember.children).find(
      (element) => element.localName === "Layer",
    );

    if (!layerElement) return [];

    const properties = readProperties(layerElement);
    const featureType = properties.find(
      (property) => property.label === FEATURE_TYPE_PROPERTY,
    )?.value;
    const featureName = properties.find(
      (property) => property.label === FEATURE_NAME_PROPERTY,
    )?.value;

    return [
      {
        sourceLayerName: layerElement.getAttribute("Name")?.trim() ?? "",
        sectionLabel:
          (featureType && FEATURE_TYPE_LABELS[featureType]) ||
          featureType ||
          "Feature",
        title: featureName || "Unnamed feature",
        properties: properties.filter(
          (property) =>
            property.label !== FEATURE_TYPE_PROPERTY &&
            property.label !== FEATURE_NAME_PROPERTY,
        ),
      },
    ];
  });
}
