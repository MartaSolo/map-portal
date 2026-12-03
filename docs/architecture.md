# Map Portal architecture

## Purpose

Map Portal is a React application for exploring spatial data with different web
mapping engines. OpenLayers is the first implemented engine, but the project
structure allows future sections to use MapLibre GL JS or another engine without
coupling their map implementation to OpenLayers.

This document describes the current technical decisions and should be used as
context before changing the application structure. Product scope and planned GIS
features are described separately in [map-portal-project.md](./map-portal-project.md).

## Technology

- React 19 and TypeScript
- React Router in Framework Mode
- SPA rendering (`ssr: false` in `react-router.config.ts`)
- Tailwind CSS 4
- shadcn/ui with the Mira preset, Mist base color, and no border radius
- OpenLayers as the first map engine
- proj4 for registering coordinate reference systems not built into OpenLayers
- Zustand for map-specific React state shared by map UI and map components

## Architectural principles

### Organize routes by map engine

The URL identifies both the engine and the map:

```text
/                       engine catalog
/openlayers             OpenLayers map catalog
/openlayers/poland      Poland implemented with OpenLayers
/maplibre               future MapLibre catalog
/maplibre/world         possible future MapLibre map
```

Routes are declared explicitly in `app/routes.ts`. Route modules in `app/routes/` should remain thin: they provide route metadata and render a feature or engine
component. Map configuration and business logic do not belong in route modules.

This route boundary also provides code splitting. The homepage and engine catalog must not import OpenLayers. OpenLayers code and CSS should only be loaded by routes that render an OpenLayers map.

### Share interface, not map-engine internals

The following can be shared between engines:

- page layout and navigation patterns;
- sidebar shells and generic controls;
- catalog components and metadata;
- visual design and shadcn/ui primitives.

The following remain inside an engine directory:

- map instance creation and lifecycle;
- sources, layers, styles, projections, and controls;
- engine-specific basemap definitions and factories;
- interactions and event handling.

Do not introduce a universal `MapEngine`, `Layer`, or `Source` abstraction before multiple real implementations demonstrate a useful common contract. OpenLayers and MapLibre have different data and rendering models; hiding those differences prematurely would make the code harder to understand.

## Directory structure

```text
app/
├── components/
│   ├── map/                         shared map-related interface
│   │   ├── layer-selector/
│   │   │   ├── collapsible-layer-group.tsx
│   │   │   ├── multi-layer-selector.tsx
│   │   │   ├── single-layer-selector.tsx
│   │   │   └── types.ts
│   │   ├── map-legend/
│   │   │   ├── map-legend.tsx
│   │   │   └── types.ts
│   │   ├── map-sidebar-shell.tsx
│   │   └── map-workspace.tsx
│   └── ui/                          shadcn/ui primitives
├── features/
│   └── catalog/                     engine and map catalogs
├── map-engines/
│   └── openlayers/
│       ├── layers/                  OpenLayers definitions, catalogs, and factory
│       │   ├── definitions/         provider-specific layer definitions
│       │   └── sources/             source-specific loaders and source factories
│       ├── maps/
│       │   └── poland/              Poland map implementation
│       └── projections/             additional OpenLayers CRS definitions
├── routes/                          thin React Router route modules
│   ├── home.tsx
│   └── openlayers/
│       ├── index.tsx
│       └── poland.tsx
├── root.tsx
└── routes.ts
```

### `components/map`

These components are engine-independent:

- `MapWorkspace` builds the collapsible sidebar and map content layout.
- `MapSidebarShell` supplies shared portal and engine navigation.
- `MapLegend` renders one expandable panel containing image, external-link, or
  symbol entries for all active layers without depending on a mapping engine.
  Basemap and thematic-layer state is translated into shared `MapLegendItem`
  objects by the configured map sidebar.
- `CollapsibleLayerGroup` provides the shared expandable section shell.
- `SingleLayerSelector<TLayerId>` renders a radio group for mutually exclusive
  layers, such as basemaps.
- `MultiLayerSelector<TLayerId>` renders checkboxes for independently enabled
  thematic layers. An option can report whether it is inside its current scale
  range; the selector keeps its checkbox enabled and only mutes the label when
  the layer is outside that range.

The selectors are generic because each engine can define its own string IDs. The
shared components do not import OpenLayers types. The single- and multi-select
variants share presentation and collapse behavior without combining their
different state contracts into one component.

### `features/catalog`

Catalog UI is independent of every map engine. `CatalogItem` is a discriminated
union:

- an `available` item requires an `href` and is rendered as a link;
- a `planned` item has no `href` and cannot accidentally become clickable.

The homepage catalog currently exposes OpenLayers and shows MapLibre as planned.
Mapbox is not included at this stage.

### `map-engines/openlayers`

Everything that imports from `ol` belongs under this directory. Files under
`layers/` have distinct responsibilities:

- `types.ts` defines source-specific OpenLayers layer configuration types;
- `definitions/` contains typed, provider-specific configuration with comments
  linking to the source documentation or capabilities;
- `basemap-catalog.ts` selects definitions offered as mutually exclusive
  basemaps and declares the default selection;
- `thematic-layer-catalog.ts` selects definitions offered as independently
  enabled thematic layers;
- `create-layer.ts` translates every supported source `kind` into an OpenLayers
  layer and contains shared helpers such as attribution formatting.

Basemap and thematic layer are UI roles, not source technologies. A WMTS, WMS,
or vector definition is created once and can be placed in either catalog. The
catalog controls how it is selected; the shared factory controls how OpenLayers
constructs it.

Every real layer definition can optionally declare layer-level visibility as
`visibility.minZoom` and `visibility.maxZoom`. `create-layer.ts` applies these
limits to the OpenLayers layer regardless of its source kind. Source-specific
zoom settings, such as the maximum available OSM tile zoom, remain separate
source options and do not represent layer visibility.

Definitions can also declare a `zIndex`. Named rendering levels live in
`layer-z-index.ts`, with reserved ranges for basemaps, administrative
boundaries, general thematic layers, labels, and selection graphics. The state,
voivodeship, county, and municipality boundaries have descending values within
their administrative range. This makes their visual hierarchy independent of
the order in which the user first enables them.

`is-layer-in-scale-range.ts` mirrors the OpenLayers zoom boundary rules for UI
state: the current zoom must be greater than `minZoom` and less than or equal to
`maxZoom`. A `null` initial zoom is treated as in range to avoid a misleading
muted state before the map view has been fitted.

OpenStreetMap is configured as an OSM tile source. The GUGiK standard-resolution
orthophotomap is configured as WMTS with its verified `EPSG:2180` matrix set,
including matrix identifiers, resolutions, sizes, origin, tile size, format,
style, and attribution. These service-specific grid settings belong to the WMTS
definition, not to the map view.

Additional coordinate systems are registered under `projections/`. The Poland
map registers `EPSG:2180` through proj4 before transforming extents or creating
its OpenLayers view.

The Poland map directory contains:

- `PolandMapWorkspace`, which scopes the Poland store and composes the sidebar
  with the map;
- `PolandMapStoreProvider`, which creates and provides one store instance for
  the mounted Poland workspace;
- `poland-map-store.ts`, which defines the serializable map state and actions;
- `PolandSidebar`, which configures shared sidebar components for this map;
- `PolandMap`, which owns the OpenLayers instance and renders it into the DOM;
- `feature-info/hooks/`, which connects map clicks and popup overlay lifecycle
  to React without putting OpenLayers objects in the store;
- `feature-info/get-wms-feature-info-groups.ts`, a pure grouping helper for
  compatible active WMS layers.

The official GUGiK PRG WMS provides four independently selectable image layers:
the state boundary, voivodeships, counties, and municipalities. They use
`ImageWMS` rather than tiled WMS so one source produces one image covering the
current view. This avoids transferring and rendering the detailed administrative
geometries in the browser. The WMS layers are queryable and support the feature
popup through GetFeatureInfo.

The GUGiK topographic-peaks OGC API Features collection is exposed as five
independent elevation bands from 1,000 metres upward. CQL2 filters keep every
band below the service's 100-feature page limit, while circle styles and symbol
legends communicate elevation. The unfiltered sub-1,000-metre group is omitted
because it contains most of the collection and would add little value at the
country scale.

PRG GetFeatureInfo returns `text/xml` rather than JSON. The provider-specific
parser under `layers/feature-info/parsers/` converts that XML into shared,
serializable `MapFeatureInfoItem` values. Each queryable WMS definition declares
an info format and parser ID. A central dispatcher resolves the provider adapter,
so request and popup code do not contain provider-specific parsing branches.
Parsers extract provider field names and never expose XML DOM nodes to React
state or UI components.

The shared WMS feature-info request helper uses OpenLayers to construct the
version- and projection-aware URL. It can query multiple compatible layers from
one WMS service in a single request, accepts an `AbortSignal`, checks HTTP
status, and delegates response normalization to the configured parser.

`usePolandMapFeatureInfo` listens for OpenLayers `singleclick` events. It selects
only active WMS definitions that support feature info and are inside their
current zoom range. Compatible definitions from the same endpoint, version,
format, and parser are grouped into one request. A new click aborts the previous
request, and stale results cannot replace the latest selection. Closing the
popup aborts an in-flight request, while changing the active thematic-layer set
clears results that no longer describe the current map state.

The feature-info popup is a React component with no OpenLayers dependency.
`useFeatureInfoOverlay` owns the OpenLayers `Overlay`, attaches it to the map
lifecycle, anchors its host element to the selected coordinate, provides
auto-pan near map edges, and switches the popup above or below the point using
the current map pixel and rendered popup height.

OGC API Features definitions store the service URL and collection ID separately
instead of embedding a complete `items` request. The source factory under
`layers/sources/` supports two explicit loading modes. `all` performs one
collection request and is suitable for small collections. `bbox` transforms
view extents to the data projection and is intended for larger collections.
Definitions select the verified pagination parameter (`offset` or
`startIndex`) and can provide a typed CQL2 filter. The loader builds requests on
the configured production host and parses features into the current view
projection.
Feature IDs let `VectorSource` reject duplicates from overlapping extents.
Multiple valid extent requests may finish concurrently. Failed extents are
removed from the loaded-extent cache so OpenLayers can retry them. Requests are
not aborted merely because a new extent starts: combining cancellation with
retryable loaded extents previously created an abort-and-retry request loop.
The administrative catalog does not use OGC API Features because the detailed
PRG boundary responses proved too slow for interactive navigation. The lighter
topographic-peaks collection demonstrates the same loader with filtered point
features.

## Poland map state and lifecycle

The selected basemap ID, active thematic-layer IDs, current view zoom, and
serializable feature-info request state live in a Zustand store scoped by
`PolandMapStoreProvider`. Feature-info state includes its lifecycle status,
normalized items, an optional error message, and the popup coordinate. The
OpenLayers overlay and request controller remain runtime objects outside the
store. The sidebar and map subscribe only to the slices they consume:

```text
PolandMapWorkspace
└── PolandMapStoreProvider
    └── MapWorkspace
        ├── PolandSidebar
        │   ├── SingleLayerSelector
        │   └── MultiLayerSelector
        └── PolandMap
```

`PolandSidebar` and `PolandMap` subscribe only to the store slices they use. The
provider creates a fresh store instance when the workspace mounts instead of
using an application-wide singleton. OpenLayers instances and other mutable
runtime objects remain in `PolandMap` refs and are not stored in Zustand.

`PolandMap` initializes `currentZoom` after fitting the initial Poland extent.
It updates the value after a map `moveend` only when the zoom actually changed,
so panning does not create redundant state updates. Scale-dependent layer
limits and sidebar presentation remain definition- and UI-level concerns built
on top of this shared zoom value.

`PolandMap` uses refs because OpenLayers owns mutable objects outside the
React render cycle:

```text
mapElementRef       DOM element used as the OpenLayers target
mapRef              OpenLayers Map instance
basemapLayerRef     currently mounted basemap layer
thematicLayersRef   currently mounted thematic layers, keyed by ID
```

It also uses three effects with separate responsibilities:

1. The lifecycle effect creates the map once, fits the initial Poland extent, and detaches the target during cleanup.
2. The basemap effect reacts to `basemapId` and replaces only the basemap layer,
   preserving the current view and zoom.
3. The thematic-layer effect synchronizes the selected checkbox IDs with the
   OpenLayers layers without rebuilding the map or basemap. A thematic
   layer is created on first selection and then cached for the lifetime of the
   workspace; later checkbox changes use `setVisible()` so downloaded features
   are retained.

When `PolandMap` unmounts, its lifecycle cleanup removes the view listener,
clears the map layer collection, disposes every cached layer and source, calls
`map.dispose()`, and clears the runtime refs. Temporary checkbox hiding must not
dispose a layer; disposal is reserved for permanent replacement or workspace
unmounting.

Keep these responsibilities separate when adding more OpenLayers functionality.

### Poland map projection

The Poland map view uses `EPSG:2180` because it is focused on Polish spatial data
and GUGiK services. Its initial extent is based on the WGS84 bounding box
advertised by the GUGiK orthophotomap capabilities and is transformed from
`EPSG:4326` to `EPSG:2180` after that projection has been registered.

The view does not adopt the resolutions of any selected basemap. Each tiled
source owns its own tile grid: the GUGiK WMTS uses its advertised matrix
resolutions, while OpenStreetMap tiles remain native to `EPSG:3857` and are
reprojected by OpenLayers for display in the `EPSG:2180` view. This keeps zoom and
view state stable when the basemap changes.

## Adding functionality

### Add an OpenLayers layer

1. Verify the provider's usage policy, attribution, CORS support, supported CRS,
   zoom range, and service capabilities.
2. Add or extend the appropriate discriminated configuration type in
   `map-engines/openlayers/layers/types.ts`.
3. Add a typed configuration under `layers/definitions/`, including a comment
   linking to the source used to verify it.
4. Add the definition to `basemap-catalog.ts`, `thematic-layer-catalog.ts`, or
   both, according to its role on the map.
5. Handle a new source `kind`, if needed, in `create-layer.ts`.
6. Keep service-specific tile grids in the definition rather than applying them
   to the map view.
7. Confirm that selection preserves the view and that attribution is displayed.

WMTS, WMS, XYZ, and vector tile settings should reflect their real OpenLayers
requirements rather than being forced into an overly generic source model.

### Add another OpenLayers map

1. Create `map-engines/openlayers/maps/<map-name>/`.
2. Keep the engine map, configured sidebar, and workspace composition there.
3. Add the map to the OpenLayers catalog.
4. Add a thin route module under `routes/openlayers/`.
5. Register the URL in `app/routes.ts`.

Share code with the Poland map only when it represents a genuine reusable
OpenLayers concept. Different maps may have different sidebar contents.

### Add another map engine

1. Install the engine only when its first map is implemented.
2. Create `map-engines/<engine-name>/` with its own sources, layers, and maps.
3. Add an engine catalog route and its first map route.
4. Change its homepage catalog item from `planned` to `available` and add `href`.
5. Reuse shared layout and controls where their props remain engine-neutral.
6. Confirm through the production build that the new SDK is not included in
   unrelated route chunks.

Do not import types or runtime code from one engine into another engine.

## Deployment

The application is deployed to Vercel as a static SPA. React Router remains in
SPA mode (`ssr: false`), and the existing `npm run build` command generates the
publishable client in `build/client`.

Root-level `vercel.json` is the deployment source of truth:

- `buildCommand` runs `npm run build`;
- `outputDirectory` publishes `build/client`;
- a rewrite sends application routes to `/index.html`, allowing direct visits
  and browser refreshes on paths such as `/openlayers/poland` while preserving
  the requested URL for React Router.

The Vercel React Router preset is not installed because its current peer
dependencies target React Router 7, while this project uses React Router 8. The
static configuration does not require that adapter. External map services are
requested directly by the browser; Vercel does not proxy GUGiK or OpenStreetMap
traffic.

## Naming conventions

- `*Workspace`: composes the complete map area and owns state shared by map UI.
- `*Map`: creates and manages a mapping-engine instance.
- `*Sidebar`: configures sidebar content for a particular map.
- `create*`: converts typed configuration into an engine runtime object.
- `T*`: a generic type parameter, for example `TBasemapId`.

Use the `~/` alias for imports rooted at `app/`.

## Current decisions and non-goals

- OpenLayers is implemented; MapLibre is planned but not installed.
- Mapbox is not currently presented in the portal.
- The Poland module is the current product focus; a World module has not been
  designed yet.
- The Poland map view uses `EPSG:2180`; future maps choose their projection
  independently according to their data and purpose.
- Layer configuration is static TypeScript data, not server data or global
  application state.
- There is no backend, proxy, authentication, or spatial database at this stage.
- There is no cross-engine abstraction for layers or sources.

Revisit these decisions when a concrete feature requires it, not speculatively.

## Verification

Run the following before completing an architectural or map-related change:

```bash
npm run format:check
npm run lint
npm run typecheck
npm run build
```

For map changes, also verify manually:

- direct navigation and refresh on the map route;
- sidebar collapse and mobile behavior;
- zoom controls and initial extent;
- basemap switching without resetting the view;
- attribution and provider policy requirements;
- loading and error behavior of external services.
