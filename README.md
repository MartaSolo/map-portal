# Map Portal

An interactive web mapping application for exploring spatial data from public
OGC services. The currently available module is an OpenLayers map focused on
Poland, its national geospatial services, and the `EPSG:2180` coordinate
reference system.

The project is under active development. Additional datasets, map tools, and
independent map modules are planned.

**[View the live application](https://map-portal-kappa.vercel.app/)**

## Features

- OpenLayers map using the Polish `EPSG:2180` coordinate reference system
- selectable OpenStreetMap and GUGiK WMTS basemaps
- GUGiK PRG administrative boundaries provided through WMS
- scale-dependent visibility for counties and municipalities
- filtered OGC API Features layers presenting peaks by elevation
- WMS GetFeatureInfo popup for overlapping administrative units
- layer legends, attribution, loading states, and responsive sidebar layout
- map-specific state managed by a scoped Zustand store

## Technology

- React 19 and TypeScript
- React Router 8 in SPA mode
- OpenLayers 10
- Zustand
- Tailwind CSS 4 and shadcn/ui
- proj4
- Vite

## Data sources

The application integrates public services from:

- [Główny Urząd Geodezji i Kartografii](https://www.geoportal.gov.pl/)
- [OpenStreetMap](https://www.openstreetmap.org/)

Individual layer definitions link to the service metadata or capabilities used
to verify their configuration.

## Local development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## Verification

```bash
npm run format:check
npm run lint
npm run typecheck
npm run build
```

## Deployment

The application is deployed to Vercel as a static SPA. The production build is
generated in `build/client`, and `vercel.json` provides the fallback required
for direct navigation to React Router paths.

## Documentation

- [Application architecture](docs/architecture.md)
