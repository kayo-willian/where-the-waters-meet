# Where the Waters Meet

![Conceptual artwork inspired by the meeting of the Tapajós and Amazonas rivers](docs/assets/cover1.png)

**An independent, open-source exploration of Amazonian waters, beginning in Santarém, Brazil.**

[![Pre-release](https://img.shields.io/github/v/release/kayo-willian/where-the-waters-meet?include_prereleases&style=flat-square&label=release&color=216E64)](https://github.com/kayo-willian/where-the-waters-meet/releases) [![CI checks](https://img.shields.io/github/actions/workflow/status/kayo-willian/where-the-waters-meet/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/kayo-willian/where-the-waters-meet/actions/workflows/ci.yml) [![GPL-3.0-only](https://img.shields.io/badge/license-GPL--3.0--only-216E64?style=flat-square)](LICENSE) [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](package.json) [![MapLibre GL JS](https://img.shields.io/badge/MapLibre_GL_JS-216E64?style=flat-square)](docs/ARCHITECTURE.md) [![QGIS](https://img.shields.io/badge/QGIS-589632?style=flat-square&logo=qgis&logoColor=white)](docs/DATA_SOURCES.md)

[Português (Brasil)](docs/pt-BR/README.md) · [Releases](https://github.com/kayo-willian/where-the-waters-meet/releases) · [Data sources](docs/DATA_SOURCES.md) · [Roadmap](docs/ROADMAP.md) · [Discussions](https://github.com/kayo-willian/where-the-waters-meet/discussions)

## Why this project exists

In Santarém, Pará, the Tapajós and Amazon rivers are part of everyday life. Their changing waters, islands, beaches and tributaries offer a starting point for understanding a much larger river system.

Where the Waters Meet began with a local question: how can technology make the geography and environmental dynamics of Amazonian waters easier to explore and understand?

The goal is to bring cartography, satellite observations and eventually hydrological measurements into an accessible, interactive learning environment. The project is developed independently, with particular attention to the region's geographic context and the reliability of its data.

## From the confluence to the basin

| Objective | Direction |
| --- | --- |
| Explore | Visualize rivers, lakes, islands and terrain through interactive maps and imagery. |
| Understand | Connect geographic features to documented water levels, discharge and seasonal change. |
| Follow the River | Trace the Tapajós from the Juruena and Teles Pires confluence to its mouth in Santarém using a validated river network. |
| Make information accessible | Build a bilingual experience that can support learning, local curiosity and future research. |

The initial study area includes Santarém, the lower Tapajós, the Amazon and Arapiuns rivers, Alter do Chão and nearby communities. Wider basin coverage is a goal, not a current capability.

## What exists today

> **[v0.1.0-alpha.1 — Hydrographic Exploration](https://github.com/kayo-willian/where-the-waters-meet/releases/tag/v0.1.0-alpha.1)**  
> Published November 29, 2026. Early software prototype; no public application is hosted yet.

![Experimental terrain and Sentinel-2 satellite imagery in Santarém](docs/assets/evidence/2026-11-29/53-terrain-3d-sentinel-view.png)

*Actual local prototype, not a conceptual rendering. Contains modified Copernicus Sentinel data 2026 (Earth Search); © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright); Mapzen/AWS Terrain Tiles ([elevation sources](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)). Water overlays are disabled; ANA/IBAMA is credited in the interface.*

| Working in the prototype | Still to be developed |
| --- | --- |
| Interactive map, camera tilt and rotation, experimental 3D terrain | Immersive interface, full map localization and globe exploration |
| Optional water polygons and individual layer controls | Validated hydrographic network and official boundaries |
| Optional Sentinel-2 and CBERS-4A imagery | Hydrological station records and time series |

The local research session evaluated two ANA water-body datasets, prepared 21 MultiPolygons and generated 946 raster tiles from satellite imagery. The alpha passed 10 automated tests, TypeScript checks and production builds; local development and production preview were tested on Ubuntu/Firefox with Intel HD Graphics 4000.

**Research datasets are not included in the release.** A clean clone provides the base map and optional terrain; water and satellite layers require separately prepared local files.

## How it is being built

Data preparation and software development are treated as separate activities.

1. **Investigate:** identify sources, dates, coverage, resolution and licensing.
2. **Prepare:** inspect and repair geometries in QGIS; extract satellite imagery and generate XYZ tiles with GDAL.
3. **Integrate:** render optional vector and raster layers in a TypeScript application using MapLibre GL JS and WebGL 2.
4. **Test and document:** validate inputs, test locally and record failures, limitations, sources and release history.

| Source investigated | Role |
| --- | --- |
| ANA/SNIRH and IBAMA | Water-surface polygons and hydrographic references |
| Copernicus Sentinel-2 | Regional optical imagery, nominal 10 m |
| INPE CBERS-4A | Higher-detail fused imagery, 2 m pixel spacing |
| OpenStreetMap and Mapzen/AWS | Cartographic context and experimental elevation |

See the [data investigation](docs/DATA_SOURCES.md), [architecture](docs/ARCHITECTURE.md) and [third-party notices](docs/THIRD_PARTY_NOTICES.md) for provenance, processing and limitations.

## Hydrographic exploration and remote sensing

**Interactive hydrographic layers** — individual controls for river and lake surfaces over the Santarém basemap.

![Hydrographic layer controls in the prototype](docs/assets/evidence/2026-11-29/27-hydrography-layer-controls.png)

*[ANA/IBAMA — water bodies, 2019 revision](https://pamgia.ibama.gov.br/server/rest/services/BasesSincronizadas/lim_bho_massa_dagua_ana_p/FeatureServer/0); © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Categorical colors, not the physical water mixing boundary.*

**Meeting of the Waters observed from space** — Sentinel-2A scene from November 8, 2026, inspected in QGIS.

![Tapajós and Amazon confluence in Sentinel-2 imagery](docs/assets/evidence/2026-11-29/37-sentinel-2026-11-08-confluence-true-color.png)

*Contains modified Copernicus Sentinel data 2026 (Earth Search); © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).*

**3D terrain and higher-detail imagery** — CBERS-4A scene from September 26, 2026, fused 2 m product. The local crop does not cover the entire region.

![Experimental terrain with CBERS-4A](docs/assets/evidence/2026-11-29/54-terrain-3d-cbers-view.png)

*[INPE CBERS-4A/WPM, PCA RGB321](https://data.inpe.br/bdc/stac/v1/collections/CB4A-WPM-PCA-FUSED-1), orbit/point 218/116; [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) per collection metadata. CBERS-derived visual adaptations: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), respecting the broader INPE product notice. Other sources retain their own terms. © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright); Mapzen/AWS Terrain Tiles ([elevation sources](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)). Water overlays are disabled; ANA/IBAMA is credited in the interface.*

[Full technical gallery](docs/assets/evidence/2026-11-29/README.md) — hydrography, QGIS, graphics diagnostics, bilingual interface and urban resolution tests.

## Where it is going

- Redesign the interface around the landscape, with a fully bilingual experience and a public web deployment when data rights and service requirements are resolved.
- Investigate actual hydrological station records, municipal boundaries, terrain quality and seasonal water extent.
- Expand coverage along the Tapajós basin and develop **Follow the River**.
- Explore rainfall, floods, droughts, fires and other environmental observations when appropriate data and methods are available.

These are research and development goals, not a promised release schedule. See the [roadmap](docs/ROADMAP.md).

## Run the prototype

Requires Git, Node.js 24 LTS, npm, a WebGL 2 browser and internet access.

```sh
git clone https://github.com/kayo-willian/where-the-waters-meet.git
cd where-the-waters-meet
npm ci
npm run dev -- --host 127.0.0.1
```

Open the address printed by Vite. No account or API key is required for the base map. See the [getting started guide](docs/GETTING_STARTED.md) for optional research files, production preview and troubleshooting.

## Open to scientific and technical feedback

This is an experimental software and learning project, **not a scientifically validated hydrological model**. Water colors in the vector layer are categories, satellite images are dated observations, and terrain elevation does not represent river depth. The project does not provide official navigation, environmental monitoring or safety guidance.

Feedback from researchers, educators, students and developers is welcome, particularly on regional datasets, geographic accuracy, hydrological methodology and software design. Use [Discussions](https://github.com/kayo-willian/where-the-waters-meet/discussions) or [Issues](https://github.com/kayo-willian/where-the-waters-meet/issues) to share suggestions, and consult the [contribution guidelines](CONTRIBUTING.md).

| Technical documentation | Project records |
| --- | --- |
| [Getting started](docs/GETTING_STARTED.md) · [Architecture](docs/ARCHITECTURE.md) | [Changelog](CHANGELOG.md) · [Releases](https://github.com/kayo-willian/where-the-waters-meet/releases) |
| [Data sources](docs/DATA_SOURCES.md) · [Third-party notices](docs/THIRD_PARTY_NOTICES.md) | [Roadmap](docs/ROADMAP.md) · [Evidence](docs/assets/evidence/2026-11-29/README.md) |
| [Security](SECURITY.md) · [Privacy](docs/PRIVACY.md) | [Code of conduct](CODE_OF_CONDUCT.md) · [Citation](CITATION.cff) |

## AI-Assisted Development (Vibe Coding)

A substantial portion of the source code, architecture, documentation and automated tests is generated or refined with AI using an approach commonly known as vibe coding. The original concept, creative direction, geographic scope, practical experiments, local testing and final decisions are led by Kayo Willian.

| Tool and model | Role |
| --- | --- |
| ChatGPT Plus (GPT-6.2) | Planning, architectural discussions, technical guidance and review |
| OpenAI Codex (Astra GPT-6.2) | Implementation, testing, documentation and repository maintenance |
| Claude (Sonnet 5.5) | Independent technical analysis, critical review and recommendations |

AI assistance does not imply institutional affiliation, sponsorship or endorsement. Scientific validation remains an open requirement.

## Authorship and license

Created by **Kayo Willian**, Santarém, Pará, Brazil. Copyright © 2026 Kayo Willian. Original code is licensed under [GPL-3.0-only](LICENSE); external data and imagery retain their own terms. The cover is conceptual artwork, not a satellite observation.

[Authorship](docs/AUTHORS.md) · [Citation](CITATION.cff) · [Legal notice](docs/NOTICE.md) · [Proposed attribution terms (pending)](docs/ADDITIONAL_TERMS.md) · [Disclaimer](docs/DISCLAIMER.md)

The project draws initial inspiration from [Where the Water Goes](https://github.com/thecrownjoel/where-the-water-goes), an open-source project licensed under Apache 2.0.
