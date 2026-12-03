import { parseGugikPrgFeatureInfo } from "./parsers/parse-gugik-prg-feature-info";
import type { MapFeatureInfoItem, WmsFeatureInfoParserId } from "./types";

type WmsFeatureInfoParser = (responseBody: string) => MapFeatureInfoItem[];

const WMS_FEATURE_INFO_PARSERS: Record<
  WmsFeatureInfoParserId,
  WmsFeatureInfoParser
> = {
  "gugik-prg-xml": parseGugikPrgFeatureInfo,
};

/** Selects the provider adapter and returns data in the shared popup format. */
export function parseWmsFeatureInfo(
  parserId: WmsFeatureInfoParserId,
  responseBody: string,
) {
  return WMS_FEATURE_INFO_PARSERS[parserId](responseBody);
}
