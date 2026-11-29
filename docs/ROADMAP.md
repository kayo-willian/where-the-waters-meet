# Roadmap

[Português (Brasil)](pt-BR/ROTEIRO.md)

This is a tentative sequence, not a release schedule.

1. Foundation: v0.0.1 published. Initial Ubuntu/Firefox testing completed; broader Linux compatibility remains open.
2. Local prototype: QGIS water surface research, optional hydrography, satellite XYZ tiles and 3D terrain tested visually. Input validation and local production preview tested; v0.1.0-alpha.1 published; dataset rights review remains pending.
3. Redesign the exploration interface; improve imagery coverage and evaluate elevation quality. Investigate real ANA station records and official municipal boundaries.
4. Expand coverage along the Tapajós basin and validate river network connectivity. Evaluate Rust for graph construction and traversal when the task warrants it.
5. Develop Follow the River from the Juruena and Teles Pires confluence to the mouth at Santarém, then investigate flow visualization and further environmental observations.

## Geographic scope

The initial study area includes Santarém, the Tapajós, Amazonas and Arapiuns rivers, Alter do Chão, Belterra, Mojuí dos Campos and nearby islands, beaches, lakes and communities. Coverage and scale depend on available verified data.

## Longer-term research

- Water surfaces at different scales and seasonal reference periods.
- Connected drainage basins, tributaries, confluences, boundaries, terrain and flow direction visualization.
- Hydrological stations, levels, discharge, time series, floods and droughts.
- Precipitation, satellite imagery, fires, smoke and air quality.
- An interactive globe, partial offline access and a possible desktop application.

GeoJSON, QGIS and Mapshaper are candidates for geospatial preparation. PMTiles, Three.js, GLSL, WebAssembly, Tauri, SQLite and Python may be evaluated only when a concrete requirement warrants them. No simulated flow is a measured discharge.

No future feature or dataset is guaranteed. See [data sources](DATA_SOURCES.md) and [architecture](ARCHITECTURE.md).
