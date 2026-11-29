# Data sources

[Português (Brasil)](pt-BR/FONTES_DE_DADOS.md)

## Experimental basemap

The map requests standard OpenStreetMap raster tiles from `https://tile.openstreetmap.org/{z}/{x}/{y}.png`. The OpenStreetMap Foundation operates the service using contributor data licensed under ODbL 1.0. The map displays attribution linked to the [copyright page](https://www.openstreetmap.org/copyright).

The 256 × 256 pixel tiles use Web Mercator (EPSG:3857). Ground resolution depends on latitude and zoom. The browser requests visible tiles and uses its HTTP cache. Tiles have no common observation date or guaranteed update interval. They provide geographic context and cannot establish the current extent of a river.

Local interactive use requires no key or payment. Keep attribution visible, send the browser referrer and respect caching headers. Bulk downloads and offline area preparation are prohibited. Availability depends on shared resources. See the [tile usage policy](https://operations.osmfoundation.org/policies/tiles/).

## Local research on 2026-11-29

These datasets were inspected locally, not distributed with the source code. The initial geographic window is `[-54.85, -2.55, -54.55, -2.30]` (west, south, east, north; WGS 84). The CBERS urban test uses `[-54.79, -2.49, -54.65, -2.40]`; it is not an official urban boundary.

| Source | Reference and processing | Findings and limitations |
| --- | --- | --- |
| [ANA/SNIRH water bodies](https://portal1.snirh.gov.br/arcgis/rest/services/DADOSABERTOS/Massa_d%C3%A1gua/FeatureServer/0) | 25 intersecting polygon features retrieved via ArcGIS REST, output EPSG:4326 | Tapajós/Arapiuns identified; insufficient representation of the Amazonas in the study window. Source scale and reference period unresolved. |
| [ANA water bodies, 2019 revision, distributed by IBAMA](https://pamgia.ibama.gov.br/server/rest/services/BasesSincronizadas/lim_bho_massa_dagua_ana_p/FeatureServer/0) | 21 features; QGIS 3.40.15 `native:fixgeometries` then `native:extractbyextent` with clipping enabled | Original clipping failed on feature 6238; corrected input retained 21 features with zero invalid geometries. The clipped GeoJSON retained 21 MultiPolygons (528 KiB). Four named features, 17 unnamed. Final topology should be checked again before distribution. |
| [Copernicus Sentinel-2 L2A via Earth Search](https://earth-search.aws.element84.com/v1/) | `S2B_21MYT_20261124_0_L2A` and `S2A_21MYT_20261108_0_L2A`; true-color COG, nominal 10 m | Catalog footprint intersection: 13.89% and 100% respectively; scene-wide cloud cover 6.15% and 13.69%. The November 8 image was used in the web prototype. Fine urban detail remains limited. |
| [INPE CBERS-4A/WPM PCA fusion](https://data.inpe.br/bdc/stac/v1/collections/CB4A-WPM-PCA-FUSED-1) | `CBERS4A_WPM_PCA_RGB321_20260926_218_116` and `CBERS4A_WPM_PCA_RGB321_20260726_218_116`; RGB321 fused product, 2 m pixel spacing confirmed for the September crop | Both urban crops 7797 × 4992 pixels. September: 59.60 MiB, 74.62% pixels nonzero in all three bands; July: 65.28 MiB, 100% by that criterion, but visibly cloudier. The September scene was used in the web prototype. Pixel counts are not cloud or accuracy measurements. |
| [Mapzen terrain tiles on AWS](https://registry.opendata.aws/terrain-tiles/) | Terrarium-encoded elevation tiles, max source zoom 14, exaggeration 1 | Remote service used for experimental terrain and camera tilt. Local elevation accuracy, effective resolution and coverage have not been measured. Not bathymetry. |

The 2019 ANA revision includes mixed source versions, a 1:100,000 chart reference, BC250 2015 identifiers and image references dated 2004/2005. It is not a survey of all waters in 2019 or 2026. Preserve `objectid`, `nmoriginal`, `defonte`, `desatelite` and `deversao`. River colors are categorical, not measured water color or the physical mixing boundary.

For satellite processing, GDAL read remote COG windows using `/vsicurl/` and `Translate` with a WGS 84 window. GeoTIFFs retain their source projection. GDAL generated 256-pixel XYZ tiles with average resampling: Sentinel zooms 10–14, 281 PNGs (26 MiB reported by du); CBERS zooms 12–16, 665 PNGs (52 MiB). The CBERS preparation specified zero as NoData. Tile bounds are derived from the maximum-zoom tile extent, not the valid-pixel footprint. Sources from different dates are selected separately rather than mosaicked.

### Rights and distribution

- ANA/IBAMA: the [ANA open-data plan](https://www.gov.br/ana/pt-br/todos-os-documentos-do-portal/documentos-cor/planos-de-dados-abertos/plano-de-dados-abertos-2025-2027) includes hydrographic datasets, but the specific service's redistribution terms and upstream rights still require confirmation.
- Copernicus: consult the [data access terms](https://dataspace.copernicus.eu/terms-and-conditions). Preserve the attribution “Contains modified Copernicus Sentinel data 2026” for processed imagery, including screenshots where applicable.
- CBERS: the [INPE collection metadata](https://data.inpe.br/bdc/stac/v1/collections/CB4A-WPM-PCA-FUSED-1) and [product documentation](https://data.inpe.br/dados/cbers-4a/) must be reconciled before redistributing the fused product or derived images.
- Terrain: preserve [underlying elevation source attributions](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) and review applicable service and dataset terms before wider deployment.

All acquisition and processing took place on 2026-11-29. This date is not the observation date. Raw and derived datasets remain local and excluded from Git. No dataset is relicensed under the project's GPL. The same review applies to screenshots containing third-party cartography or imagery.

## Sources under consideration

Check provenance, license, coverage and reference period before incorporating a dataset.

| Subject | Candidates | Assessment |
| --- | --- | --- |
| Boundaries | IBGE digital territorial meshes | Official municipal and state boundaries, identifiers, year and scale |
| River network | ANA, SNIRH, Base Hidrográfica Ottocodificada | Reach connectivity and direction, confluences and Tapajós basin coverage |
| Water surfaces | ANA water bodies, IBGE continuous cartography, JRC Global Surface Water, Landsat, Sentinel-2 | Compare polygons with satellite observations by season, resolution and river conditions |
| Hydrological measurements | ANA, Hidroweb, Serviço Geológico do Brasil (SGB) | Stations, levels, discharge, units, gaps and consistency |
| Weather and environment | INPE, INMET, CEMADEN, NASA, NASA FIRMS, Copernicus, MapBiomas | Precipitation, fires, smoke and air quality. Identify what each product measures or estimates |
| Elevation and supplementary mapping | SRTM, OpenStreetMap, Natural Earth, NOAA ETOPO | Coverage, scale and suitability of elevation models and reference maps |

Raster cells represent sampled values. Vector points, lines and polygons represent features. A river centerline can describe connectivity but cannot delineate water extent. Check suitability for banks, beaches and islands near Santarém. Nationwide coverage alone does not ensure sufficient detail at the Encontro das Águas.

Water extent varies between floods and droughts. Static geometries can be outdated. Clouds obscure optical imagery and vegetation can affect elevation estimates. Simplifying adjacent municipalities separately can leave gaps and overlaps, so check shared boundaries. Record missing values as missing. Treating them as zero changes the meaning of a series. Cartographic animation alone is not a hydrodynamic simulation. Identify the time reference before presenting information as current.

For each incorporated dataset record its name, responsible institution, official URL, license, acquisition date, observation period, update frequency, resolution, scale, coordinate reference system, units, processing and limitations as applicable. Preserve dates in cached copies and record attribution in the [third-party notices](THIRD_PARTY_NOTICES.md).
