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
| [tests](../tests) | Automated cartography checks |

MapLibre GL JS 6 requires WebGL 2. The application configures the module worker URL with `setWorkerUrl` before creating the map. Vite bundles the worker and the dependency license asset locally. See the [migration guide](https://maplibre.org/maplibre-gl-js/docs/guides/v5-to-v6-migration-guide/).

MapLibre GL JS requests visible OpenStreetMap raster tiles over HTTPS. The browser handles caching and rendering. These tiles are not a hydrological dataset. No river graph, custom water polygons, terrain or live station integration exists yet.

Future work will separate river surfaces, connected river networks and hydrological observations. See [roadmap](ROADMAP.md), [privacy](PRIVACY.md) and [data sources](DATA_SOURCES.md).
