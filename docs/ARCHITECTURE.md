# Architecture

[Português (Brasil)](pt-BR/ARQUITETURA.md)

The current application is a browser-based TypeScript project built by Vite. It has no application backend or database.

| Component | Responsibility |
| --- | --- |
| [index.html](../index.html) | Interface and accessible controls |
| [main.ts](../src/main.ts) | Map initialization, controls and error handling |
| [cartography.ts](../src/cartography.ts) | Initial camera, raster style and coordinate formatting |
| [language.ts](../src/language.ts) | English and Portuguese strings and local language preference |
| [diagnostics.ts](../src/diagnostics.ts) | Local WebGL and frame estimates |
| [style.css](../src/style.css) | Responsive presentation |
| [hydrography.ts](../src/hydrography.ts) | Optional GeoJSON and layer controls |
| [satellite.ts](../src/satellite.ts) | Optional XYZ raster sources |
| [terrain.ts](../src/terrain.ts) | On-demand elevation and camera tilt |
| [local-data.ts](../src/local-data.ts) | Loopback access rules and input validation |
| [tests](../tests) | Cartography and local data checks |

MapLibre GL JS 6 requires WebGL 2. The application configures the module worker URL with `setWorkerUrl` before creating the map. Vite bundles the worker and the dependency license asset locally. See the [migration guide](https://maplibre.org/maplibre-gl-js/docs/guides/v5-to-v6-migration-guide/).

MapLibre GL JS requests visible OpenStreetMap raster tiles over HTTPS. The browser handles caching and rendering. These tiles are not a hydrological dataset. The basemap can be hidden. Experimental terrain is optional and requests remote elevation tiles only when enabled. The camera allows up to 65 degrees of pitch. No river graph or live station integration exists yet.

## Optional research data

The source repository contains code but not third-party geospatial datasets. Local development on loopback loads an optional GeoJSON water collection and a satellite tile manifest from `data/local/`. Missing data does not prevent the base map or terrain controls from working. Satellite source identifiers, zooms and bounds are checked before use; GeoJSON coordinate structure is checked, not its topology or geographic accuracy.

The satellite layers are below the water fill when present. Individual water categories can be hidden and only one satellite scene is selected at a time. Language changes still reload the initial camera and layer selection.

The normal production build does not package research datasets. A local production preview can use manually supplied data in `dist/data/local/` with `?local-data=1`; the application accepts that option only on loopback. Serve private data on loopback and never deploy this populated directory. See [getting started](GETTING_STARTED.md).

Future work will separate river surfaces, connected river networks and hydrological observations. See [roadmap](ROADMAP.md), [privacy](PRIVACY.md) and [data sources](DATA_SOURCES.md).
