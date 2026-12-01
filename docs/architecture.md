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
│   │   ├── basemap-selector.tsx
│   │   ├── map-sidebar-shell.tsx
│   │   └── map-workspace.tsx
│   └── ui/                          shadcn/ui primitives
├── features/
│   └── catalog/                     engine and map catalogs
├── map-engines/
│   └── openlayers/
│       ├── basemaps/                OpenLayers basemap model and factory
│       └── maps/
│           └── poland/              Poland map implementation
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
- `BasemapSelector<TBasemapId>` renders a typed list of basemap choices.

`BasemapSelector` is generic because each engine can define its own string IDs.
For OpenLayers, TypeScript currently infers `"none" | "osm-standard"`. A future
MapLibre configuration could use different IDs without importing OpenLayers types into the shared component.

### `features/catalog`

Catalog UI is independent of every map engine. `CatalogItem` is a discriminated
union:

- an `available` item requires an `href` and is rendered as a link;
- a `planned` item has no `href` and cannot accidentally become clickable.

The homepage catalog currently exposes OpenLayers and shows MapLibre as planned.
Mapbox is not included at this stage.

### `map-engines/openlayers`

Everything that imports from `ol` belongs under this directory. The current
basemap files have distinct responsibilities:

- `types.ts` defines OpenLayers basemap configuration types;
- `basemaps.ts` contains typed configuration data and the default selection;
- `create-basemap-layer.ts` translates configuration into an OpenLayers layer.

The Poland map directory contains:

- `PolandMapWorkspace`, which owns page-level map state and composes the sidebar
  with the map;
- `PolandSidebar`, which configures shared sidebar components for this map;
- `PolandMap`, which owns the OpenLayers instance and renders it into the DOM.

## Poland map state and lifecycle

The selected basemap ID lives in `PolandMapWorkspace` because both the sidebar and the map need it:

```text
PolandMapWorkspace
├── PolandSidebar
│   └── BasemapSelector
└── PolandMap
```

The value flows down through props, and selection changes flow up through the
callback. A global state library is not needed for this local state.

`PolandMap` uses three refs because OpenLayers owns mutable objects outside the
React render cycle:

```text
mapElementRef       DOM element used as the OpenLayers target
mapRef              OpenLayers Map instance
basemapLayerRef     currently mounted basemap layer
```

It also uses two effects with separate responsibilities:

1. The lifecycle effect creates the map once, fits the initial Poland extent, and detaches the target during cleanup.
2. The basemap effect reacts to `basemapId` and replaces only the basemap layer,
   preserving the current view and zoom.

Keep these responsibilities separate when adding more OpenLayers functionality.

## Adding functionality

### Add an OpenLayers basemap

1. Verify the provider's usage policy, attribution, CORS support, supported CRS,
   zoom range, and service capabilities.
2. Add or extend the appropriate discriminated configuration type in
   `map-engines/openlayers/basemaps/types.ts`.
3. Add a typed configuration object to `basemaps.ts`.
4. Handle its `kind` in `create-basemap-layer.ts`.
5. Confirm that selection preserves the view and that attribution is displayed.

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
- Basemap configuration is static TypeScript data, not server data or global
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
