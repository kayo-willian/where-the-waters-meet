# Where the Waters Meet

![Conceptual artwork inspired by the meeting of the Tapajós and Amazonas rivers](docs/assets/cover1.png)

<p align="center">
  <a href="LICENSE"><img alt="GPL-3.0-only license" src="https://img.shields.io/badge/License-GPL--3.0--only-246B58?style=flat-square"></a>
  <a href="package.json"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&amp;logo=typescript&amp;logoColor=white"></a>
  <a href="docs/ARCHITECTURE.md"><img alt="MapLibre GL JS" src="https://img.shields.io/badge/MapLibre_GL_JS-246B58?style=flat-square"></a>
  <a href="https://github.com/kayo-willian/where-the-waters-meet/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/kayo-willian/where-the-waters-meet/ci.yml?branch=main&amp;style=flat-square&amp;label=CI"></a>
</p>

<p align="center"><strong>Amazonian waters, from Santarém to the Tapajós basin.</strong></p>

<p align="center">
  <a href="docs/pt-BR/README.md">Português (Brasil)</a> ·
  <a href="docs/GETTING_STARTED.md">Getting started</a> ·
  <a href="docs/ROADMAP.md">Roadmap</a> ·
  <a href="https://github.com/kayo-willian/where-the-waters-meet/issues">Issues</a>
</p>

## Overview

Where the Waters Meet is an independent, open-source project for geographic, hydrological and environmental exploration of Amazonian waters. It began in Santarém, Pará, Brazil, where the Tapajós meets the Amazonas.

The first study area extends toward the Arapiuns, Alter do Chão, Belterra, Mojuí dos Campos and nearby islands, lakes and beaches. The rivers are the focus; settlements and territorial boundaries provide geographic context.

## Current development

> **Experimental · Pre-release**  
> The [v0.0.1 foundation](https://github.com/kayo-willian/where-the-waters-meet/releases/tag/v0.0.1) is published. The current code targets `v0.1.0-alpha.1` (Hydrographic Exploration). No stable release or hosted application has been announced.

| Available now | Under investigation |
| --- | --- |
| Interactive map centered in Santarém | Verification and redistribution of hydrographic data |
| Pan, zoom, rotation, compass and reset | Official municipal boundaries |
| Metric scale and center coordinates | Real hydrological station records |
| English and Brazilian Portuguese | Connected river network |
| Local graphics diagnostics and optional 3D terrain | Environmental observations |
| Optional local water and satellite layers | Updated coverage, terrain accuracy and visual redesign |

The prototype can hide the OpenStreetMap basemap, classify optional local water polygons and select one local satellite scene at a time. The November 29 laboratory used 21 ANA MultiPolygons, Sentinel-2 imagery (10 m) and CBERS-4A imagery (2 m), with optional Mapzen elevation. Research datasets are not bundled. The [source investigation](docs/DATA_SOURCES.md) records the scenes, processing and limitations.

The hydrography prototype was tested on Ubuntu and Firefox with informal frame estimates of 50–64 FPS on Intel HD Graphics 4000. These observations are not a benchmark. Language changes still reset the camera and layer selections.

## Development evidence

![Experimental 3D terrain with Sentinel-2 imagery over Santarém](docs/assets/evidence/2026-11-29/53-terrain-3d-sentinel-view.png)

*Local research preview, November 29, 2026. Contains modified Copernicus Sentinel data 2026 (Earth Search); © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright); Mapzen/AWS Terrain Tiles ([elevation sources](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)). ANA/IBAMA attribution is visible in the interface; water overlays are switched off. The satellite files are not bundled.*

The [development evidence archive](docs/assets/evidence/2026-11-29/README.md) records the early map, the limits of 10 m imagery and the first terrain experiment.

## Getting started

The application is browser-based and is not tied to Ubuntu or any specific Linux distribution.

**Requirements:** Git, Node.js 24 LTS, npm, a browser with WebGL 2 support and an internet connection.

```sh
git clone https://github.com/kayo-willian/where-the-waters-meet.git
cd where-the-waters-meet
npm ci
npm run dev
```

Open the address printed by Vite, usually `http://localhost:5173`. The current version requires no API key or account.

For detailed installation, development commands, graphics testing and troubleshooting, read the [getting started guide](docs/GETTING_STARTED.md).

## Direction

The next phase focuses on validating the optional layers, clarifying dataset rights, redesigning the exploration interface and investigating real hydrological observations.

**Follow the River** is a planned feature to explore the Tapajós from the Juruena and Teles Pires confluence to its mouth in Santarém. It will require validated river connections to trace routes, tributaries, flow directions and distances.

Later research may include water levels, discharge, floods and droughts, improved terrain and satellite coverage, rainfall, fires, smoke and air quality, with possible offline access and a globe view.

See the [roadmap](docs/ROADMAP.md) and [data sources](docs/DATA_SOURCES.md) for scope, sequencing and limitations.

## Technology

| Component | Role |
| --- | --- |
| TypeScript, HTML and CSS | Browser interface |
| MapLibre GL JS 6 and WebGL 2 | Map rendering and interaction |
| OpenStreetMap | Experimental geographic basemap |
| Vite and Node.js | Development and production build |
| GitHub Actions | Type checking, automated tests and build |

CodeQL and dependency review are configured for security checks. Dependency version updates are reviewed manually. See [architecture](docs/ARCHITECTURE.md) for technical details and [contributing](CONTRIBUTING.md) for development checks.

## Documentation

| Explore | Project and community |
| --- | --- |
| [Getting started](docs/GETTING_STARTED.md) | [Contributing](CONTRIBUTING.md) |
| [Roadmap](docs/ROADMAP.md) | [Code of conduct](CODE_OF_CONDUCT.md) |
| [Architecture](docs/ARCHITECTURE.md) | [Security policy](SECURITY.md) |
| [Data sources](docs/DATA_SOURCES.md) | [Privacy](docs/PRIVACY.md) |
| [Changelog](CHANGELOG.md) | [Third-party notices](docs/THIRD_PARTY_NOTICES.md) |

## Contributing

Linux testing, geographic research, documentation and code contributions are welcome. Choose a task from the [open issues](https://github.com/kayo-willian/where-the-waters-meet/issues), or share questions and ideas in [Discussions](https://github.com/kayo-willian/where-the-waters-meet/discussions). Review the contribution and conduct guidelines before submitting changes.

Never commit credentials or confidential API keys, including in client-side configuration. Report vulnerabilities privately according to the [security policy](SECURITY.md).

## Authorship and license

Created by Kayo Willian in Santarém, Pará, Brazil. Copyright © 2026 Kayo Willian. Original code is distributed under [GPL-3.0-only](LICENSE). External material retains its own terms.

For research and academic use, consult [citation metadata](CITATION.cff). Additional information is available in [authorship](docs/AUTHORS.md), [legal notice](docs/NOTICE.md) and [proposed attribution terms](docs/ADDITIONAL_TERMS.md), which remain pending approval.

This is an informational and educational project, not an official navigation, environmental monitoring or safety service. The cover is conceptual artwork, not satellite data. See the [disclaimer](docs/DISCLAIMER.md).

## AI-Assisted Development (Vibe Coding)

Where the Waters Meet is developed using an AI-assisted approach commonly known as vibe coding. A substantial portion of its source code, architecture, documentation and automated tests has been generated or refined through collaboration with artificial intelligence.

The project's original concept, creative direction, geographic scope, practical experiments, local testing and final decisions are led by its creator, Kayo Willian.

The project serves as both an experimental software initiative and a learning experience at the intersection of technology, geospatial data and Amazonian waters. It has not undergone scientific validation.

### AI tools and models

- ChatGPT Plus (GPT-6.2): project planning, architectural discussions, technical guidance and review.
- OpenAI Codex (Astra GPT-6.2): software implementation, testing, documentation and repository maintenance.
- Claude (Sonnet 5.5): independent technical analysis, critical review and recommendations.

These tools assist the development process and do not imply institutional affiliation, sponsorship or endorsement.

The project draws initial inspiration from [Where the Water Goes](https://github.com/thecrownjoel/where-the-water-goes), an open-source project licensed under Apache 2.0.
