# Changelog

[Português (Brasil)](docs/pt-BR/HISTORICO_DE_ALTERACOES.md)

## Unreleased

- Updated MapLibre GL JS to 6.20.0 to address [GHSA-jrc7-96c5-q579](https://github.com/advisories/GHSA-jrc7-96c5-q579). Adjusted the license asset and module worker configuration for Vite. WebGL 2 is now required. Local testing on Ubuntu and Firefox confirmed map operation in development and production preview; npm audit reported no vulnerabilities during the migration.

- Established the project documentation, GPL-3.0-only licensing and attribution records.
- Implemented an experimental interactive map centered in Santarém, with navigation, scale, coordinates and local graphics diagnostics.
- Added English and Brazilian Portuguese interfaces and documentation, with a locally saved language preference.
- Recorded third-party attribution, AI assistance and the initial project inspiration.
- Added community policies, contribution templates and development documentation.

- Published the repository under its definitive name, added public contribution links and project badges.
- Configured CI, CodeQL and dependency review, with manual dependency version updates.
- Hardened local credential and data exclusions.

- Redesigned both READMEs with shared conceptual artwork, compact badges and a clear distinction between available and planned features.
- Moved detailed Linux setup and graphics testing to bilingual getting started guides and expanded the research roadmap.

The map loaded on the owner's Ubuntu system. Hardware acceleration and performance remain unverified. No stable release or version tag exists yet.
