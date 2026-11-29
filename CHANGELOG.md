# Changelog

[Português (Brasil)](docs/pt-BR/HISTORICO_DE_ALTERACOES.md)

## Unreleased

## 0.1.0-alpha.1 - 2026-11-29

- Added optional local hydrographic GeoJSON, categorized water body controls and basemap visibility.
- Added optional Sentinel-2 and CBERS-4A XYZ imagery with explicit scene selection and validated metadata.
- Added experimental on-demand elevation terrain and camera tilt.
- Restricted research data loading to loopback; clean clones do not require third-party research files. Production previews require explicit opt-in and manually supplied local files.
- Added synthetic tests for local access rules, GeoJSON structure and satellite metadata.
- Recorded the November 29 QGIS, GDAL and Firefox experiments, dataset provenance and redistribution limitations.
- Updated bilingual documentation and added three attributed development screenshots.
- Local validation on Ubuntu: 10 tests passed, TypeScript and production build succeeded, npm audit reported zero vulnerabilities. The owner confirmed operation in development and production preview.

The alpha distributes code and selected screenshots, not the underlying research datasets. The interface is experimental; visual redesign, broader Linux testing, dataset rights and hydrological station research remain pending.

## 0.0.1 - 2026-11-29

- Updated MapLibre GL JS to 6.20.0 to address [GHSA-jrc7-96c5-q579](https://github.com/advisories/GHSA-jrc7-96c5-q579). Adjusted the license asset and module worker configuration for Vite. WebGL 2 is now required. Local testing on Ubuntu and Firefox confirmed map operation in development and production preview; npm audit reported no vulnerabilities during the migration.

- Strengthened the OpenStreetMap attribution test by checking the exact expected HTML; CodeQL subsequently marked the alert as fixed.

- Established the project documentation, GPL-3.0-only licensing and attribution records.
- Implemented an experimental interactive map centered in Santarém, with navigation, scale, coordinates and local graphics diagnostics.
- Added English and Brazilian Portuguese interfaces and documentation, with a locally saved language preference.
- Recorded third-party attribution, AI assistance and the initial project inspiration.
- Added community policies, contribution templates and development documentation.

- Published the repository under its definitive name, added public contribution links and project badges.
- Configured CI, CodeQL and dependency review, with manual dependency version updates.
- Hardened local credential and data exclusions.

- Redesigned both READMEs with localized cover artwork, compact badges and a clear distinction between available and planned features.
- Moved detailed Linux setup and graphics testing to bilingual getting started guides and expanded the research roadmap.

The initial map was tested on Ubuntu with Firefox. This experimental release does not include independent hydrography, satellite imagery or 3D terrain. It is not a stable release.
