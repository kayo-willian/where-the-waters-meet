# Third-party notices

[Português (Brasil)](pt-BR/CREDITOS_DE_TERCEIROS.md)

| Component | Maintainer | Version | License | Use |
| --- | --- | --- | --- | --- |
| [MapLibre GL JS](https://maplibre.org/maplibre-gl-js/docs/) | MapLibre contributors | 6.20.0 | BSD-3-Clause | WebGL rendering, interactions and controls |
| [Vite](https://vite.dev/guide/) | Evan You and contributors | 7.3.8 | MIT | Local server and build |
| [TypeScript](https://www.typescriptlang.org/docs/) | Microsoft and contributors | 5.9.3 | Apache-2.0 | Static type checking |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | OpenStreetMap contributors and the OpenStreetMap Foundation | Continuous service | ODbL 1.0 data and tile service policy | On-demand raster cartography |

The packages are used without local modifications. The [lockfile](../package-lock.json) records versions and sources, including indirect dependencies. Preserve their copyright notices, conditions and disclaimers. The About dialog links to the original MapLibre license and notices included in the build. Installed packages include their respective license texts.

The map displays “© OpenStreetMap contributors” with a link to the copyright page. See [data sources](DATA_SOURCES.md) for service terms. The project's original code uses the [GNU GPL version 3](../LICENSE), obtained from the [GNU Project](https://www.gnu.org/licenses/gpl-3.0.txt).

The experimental terrain requests Mapzen/AWS tiles and links to their [underlying elevation attributions](https://github.com/tilezen/joerd/blob/master/docs/attribution.md). Local research includes ANA/IBAMA polygons, Copernicus Sentinel-2 imagery (Earth Search) and INPE CBERS-4A/WPM imagery. These datasets are not bundled. Preserve their independent terms and credits; see the [research record and distribution restrictions](DATA_SOURCES.md#local-research-on-2026-11-29).
