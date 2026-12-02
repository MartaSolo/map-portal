# GUGiK PRG OGC API Features verification

Verified on 2026-12-02 against the public production endpoint:

```text
https://ogcapi.geoportal.gov.pl/res/ims/maps/PRG/apiFeatures
```

This document records service behavior relevant to the Poland map loader. The
values describe the service at the verification date and may change when GUGiK
publishes a new PRG version.

## Collections

| Administrative level | Collection ID    | `numberMatched` | Geometry       |
| -------------------- | ---------------- | --------------: | -------------- |
| County               | `GranicaPowiatu` |             380 | `MultiPolygon` |
| Municipality         | `GranicaGminy`   |            2479 | `MultiPolygon` |

Official collection metadata:

- [GranicaPowiatu](https://ogcapi.geoportal.gov.pl/res/ims/maps/PRG/apiFeatures/collections/GranicaPowiatu?f=html)
- [GranicaGminy](https://ogcapi.geoportal.gov.pl/res/ims/maps/PRG/apiFeatures/collections/GranicaGminy?f=html)

Both collections advertise the same Poland extent and only:

```text
http://www.opengis.net/def/crs/OGC/1.3/CRS84
```

GeoJSON coordinates therefore use longitude-latitude order. The OpenLayers
reader can treat the data as `EPSG:4326` and transform it to the Poland view's
`EPSG:2180` projection.

The advertised `storageCrs` value is `http://www.opengis.net/def/crs/EPSG/0/0`,
which is not useful as a concrete CRS identifier. The collection CRS and extent
are the reliable metadata for client requests.

## Feature identifiers and properties

The GeoJSON features contain a top-level `id`, for example:

```text
ID-275bb110-6b8f-4f24-873d-abbb862c02a6
```

The same value is present in `properties.idLokalny` and forms part of
`identyfikatorIIP`. It is suitable for deduplicating features loaded more than
once within the current dataset. `idWersja` and `poczatekWersjiObiektu` describe
the published object version and should not be assumed to remain unchanged
after a PRG update.

Observed county properties:

```text
entityType
identyfikatorIIP
idPrzestrzenNazw
idLokalny
idWersja
poczatekWersjiObiektu
waznyOd
nazwaJednostki
kod
powierzchnia
regon
```

Municipalities returned the same property names, with `entityType: "gmina"`.
Counties use `entityType: "powiat"`.

The OpenAPI document declares a generic GeoJSON FeatureCollection schema but no
collection-specific property schema. Application code must therefore tolerate
missing or newly added properties instead of treating every observed property
as guaranteed.

## Limit and pagination

The OpenAPI document declares:

```text
offset: integer, minimum 0, default 0
limit:  integer, minimum 1, maximum 100, default 100
```

A request with `limit=101` returned HTTP 200 and only 100 objects rather than a
validation error. The loader must not request more than 100 and must inspect
`numberReturned` rather than assuming the requested limit was honored.

Pagination uses `offset`. A response that has more results contains a link with
`rel: "next"`, for example:

```text
?f=json&offset=100&limit=100
```

There is a service metadata issue: responses requested from
`ogcapi.geoportal.gov.pl` advertise `ogcapitest.geoportal.gov.pl` in `self`,
`next`, and collection links. The OpenAPI `servers` entry also points to the test host. The application must not blindly fetch the complete `next` URL. It should retain the verified production base URL and derive the next `offset` while preserving the collection, `bbox`, format, and limit.

At the verification date, complete nationwide loading would require at least:

- 4 requests for 380 counties;
- 25 requests for 2479 municipalities.

## `bbox` behavior

The endpoint accepts four- or six-value `bbox` parameters. With CRS84 the
two-dimensional order is:

```text
minLongitude,minLatitude,maxLongitude,maxLatitude
```

Test request extent:

```text
bbox=20,52,21,53
```

Results:

| Collection       | `numberMatched` | `numberReturned` | Next page       |
| ---------------- | --------------: | ---------------: | --------------- |
| `GranicaPowiatu` |              20 |               20 | No              |
| `GranicaGminy`   |             101 |              100 | Yes, offset 100 |

The municipality `next` link preserved the original `bbox`, confirming that
pagination applies within the spatial query. The loader must do the same when
constructing production-host page URLs.

Before sending the request, the current map extent must be transformed from
`EPSG:2180` to `EPSG:4326`/CRS84.

## Response size and loading decision

Measured uncompressed download sizes for the first nationwide page:

| Collection           | Requested features |                     Response size |
| -------------------- | -----------------: | --------------------------------: |
| `GranicaWojewodztwa` |                 16 | 13,066,146 bytes (about 12.5 MiB) |
| `GranicaPowiatu`     |                100 | 15,956,886 bytes (about 15.2 MiB) |
| `GranicaGminy`       |                100 |   6,709,822 bytes (about 6.4 MiB) |

One measured voivodeship request took 8.15 seconds to receive its first byte and
8.65 seconds in total. This confirms that the public response is slow and
geometry-heavy even for a small feature count. Voivodeships should use one
`all` request and retain the result instead of issuing new spatial requests
after map navigation.

County polygons can be more geometrically detailed than municipality polygons,
so feature count alone is not a useful estimate of transfer size.

Decision:

- do not load all counties nationwide;
- do not load all municipalities nationwide;
- use extent-aware `bbox` requests for both collections;
- combine spatial loading with layer zoom limits;
- use pages of at most 100 results;
- deduplicate by top-level GeoJSON feature ID;
- support cancellation or stale-response protection when the view changes or a
  layer is disabled.

The existing 16-voivodeship collection should load once in `all` mode.

## CORS and response format

The tested items response returned:

```text
HTTP 200
Content-Type: application/geo+json
Access-Control-Allow-Origin: *
```

The production service can therefore be requested directly from the browser at
the verification date. A backend proxy is not required for the initial
integration.

## Loader requirements for Stage 4

The shared OGC API Features loader should:

1. accept the production service base URL and collection ID separately;
2. transform an OpenLayers extent from `EPSG:2180` to CRS84;
3. request `f=json`, `limit=100`, `offset`, and the transformed `bbox`;
4. continue while `numberReturned` and `numberMatched` indicate another page;
5. construct subsequent URLs from the production base instead of trusting the
   advertised test-host link;
6. parse GeoJSON with `dataProjection: "EPSG:4326"` and the map feature
   projection `EPSG:2180`;
7. deduplicate features by GeoJSON feature ID;
8. prevent stale or aborted requests from adding data after the view or active
   layer state changes;
9. expose loading and error state in a form that can later be represented in
   the UI.
