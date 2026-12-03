import GeoJSON from "ol/format/GeoJSON.js";
import {
  all as allStrategy,
  bbox as bboxStrategy,
} from "ol/loadingstrategy.js";
import { transformExtent } from "ol/proj.js";
import VectorSource from "ol/source/Vector.js";
import type Projection from "ol/proj/Projection.js";
import type { Extent } from "ol/extent.js";

type OgcApiFeaturesSourceOptions = {
  serviceUrl: string;
  collectionId: string;
  pageSize: number;
  pagination: {
    parameter: "offset" | "startIndex";
  };
  filter?: {
    expression: string;
    language: "cql2-text";
  };
  loadingMode: "all" | "bbox";
  dataProjection: string;
  attributions: string;
};

type FeatureCollectionResponse = {
  type: "FeatureCollection";
  features: object[];
  numberMatched: number;
  numberReturned: number;
};

// Checks the response fields required for GeoJSON parsing and pagination.
function isFeatureCollectionResponse(
  value: unknown,
): value is FeatureCollectionResponse {
  if (!value || typeof value !== "object") return false;

  const response = value as Partial<FeatureCollectionResponse>;

  return (
    response.type === "FeatureCollection" &&
    Array.isArray(response.features) &&
    typeof response.numberMatched === "number" &&
    typeof response.numberReturned === "number"
  );
}

// Builds a production-host items URL for one collection page.
function createItemsUrl(
  options: OgcApiFeaturesSourceOptions,
  bbox: Extent | undefined,
  pageStart: number,
) {
  const serviceUrl = options.serviceUrl.replace(/\/$/, "");
  const url = new URL(
    `${serviceUrl}/collections/${encodeURIComponent(options.collectionId)}/items`,
  );

  url.searchParams.set("f", "json");

  if (bbox) {
    url.searchParams.set("bbox", bbox.join(","));
  }

  if (options.filter) {
    url.searchParams.set("filter", options.filter.expression);
    url.searchParams.set("filter-lang", options.filter.language);
  }

  url.searchParams.set("limit", String(options.pageSize));
  url.searchParams.set(options.pagination.parameter, String(pageStart));

  return url;
}

// Fetches and parses all pages for the full collection or the requested bbox.
async function fetchFeaturePages(
  options: OgcApiFeaturesSourceOptions,
  extent: Extent,
  featureProjection: Projection,
  format: GeoJSON,
) {
  const requestBbox =
    options.loadingMode === "bbox"
      ? transformExtent(extent, featureProjection, options.dataProjection)
      : undefined;
  const features = [];
  let pageStart = 0;

  while (true) {
    const response = await fetch(
      createItemsUrl(options, requestBbox, pageStart),
    );

    if (!response.ok) {
      throw new Error(
        `OGC API Features request failed with status ${response.status}`,
      );
    }

    const data: unknown = await response.json();

    if (!isFeatureCollectionResponse(data)) {
      throw new Error("OGC API Features returned an invalid FeatureCollection");
    }

    features.push(
      ...format.readFeatures(data, {
        dataProjection: options.dataProjection,
        featureProjection,
      }),
    );

    if (
      data.numberReturned === 0 ||
      pageStart + data.numberReturned >= data.numberMatched
    ) {
      return features;
    }

    pageStart += data.numberReturned;
  }
}

// Creates an OpenLayers vector source with the configured loading strategy.
export function createOgcApiFeaturesSource(
  options: OgcApiFeaturesSourceOptions,
) {
  const format = new GeoJSON({
    dataProjection: options.dataProjection,
  });

  const source = new VectorSource({
    attributions: options.attributions,
    format,
    strategy: options.loadingMode === "all" ? allStrategy : bboxStrategy,
    wrapX: false,
  });

  source.setLoader(async (extent, _resolution, projection) => {
    try {
      return await fetchFeaturePages(options, extent, projection, format);
    } catch (error) {
      source.removeLoadedExtent(extent);
      throw error;
    }
  });

  return source;
}
