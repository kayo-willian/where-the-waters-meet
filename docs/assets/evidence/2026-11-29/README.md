# Development evidence / Evidências de desenvolvimento

29 November 2026 · Santarém, Pará, Brazil

Actual development captures, not conceptual artwork. / Capturas reais de desenvolvimento, não ilustrações conceituais.

## Hydrography / Hidrografia

![Hydrographic layer controls](27-hydrography-layer-controls.png)

Layer selection in the web prototype. / Seleção de camadas no protótipo web.

![Independent hydrography](28-hydrography-without-basemap.png)

Water polygons isolated from the basemap. / Polígonos de água isolados do mapa base.

![Categorized geometry in QGIS](20-categorized-hydrography-without-basemap.png)

QGIS classification of repaired and clipped geometries. / Classificação no QGIS das geometrias corrigidas e recortadas.

Sources / Fontes: [ANA/IBAMA — water bodies, 2019 revision](https://pamgia.ibama.gov.br/server/rest/services/BasesSincronizadas/lim_bho_massa_dagua_ana_p/FeatureServer/0); © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). The ANA open-data portal permits reuse generally; specific upstream dataset terms remain under review. These are illustrative map outputs, not redistribution of the source GeoJSON. / O portal de dados abertos da ANA permite reutilização de forma geral; as condições específicas das bases de origem continuam em revisão. São resultados cartográficos ilustrativos, não redistribuição do GeoJSON original. [ANA open data / Dados abertos](https://www.gov.br/ana/pt-br/acesso-a-informacao/dados-abertos/dados-abertos).

## Satellite observations / Observações por satélite

![Sentinel-2 at the confluence](37-sentinel-2026-11-08-confluence-true-color.png)

Sentinel-2A, 2026-11-08, nominal 10 m. / Sentinel-2A, 08/11/2026, 10 m nominais.

Contains modified Copernicus Sentinel data 2026 (Earth Search); © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

![CBERS-4A detail of the waterfront](47-cbers-2026-07-26-waterfront-2m-detail.png)

Waterfront detail from the July 26 CBERS scene; clouds are visible. / Detalhe da orla na cena CBERS de 26 de julho; há nuvens visíveis.

[INPE CBERS-4A/WPM, PCA RGB321](https://data.inpe.br/bdc/stac/v1/collections/CB4A-WPM-PCA-FUSED-1), orbit/point 218/116; [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) per collection metadata. CBERS-derived visual adaptations: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), respecting the broader INPE product notice. Other sources retain their own terms. © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) where visible / quando visível.

## Terrain / Terreno

![3D terrain on the basemap](52-terrain-3d-cartographic-view.png)

Camera tilt over the cartographic basemap. / Inclinação da câmera sobre o mapa base.

![3D terrain with Sentinel-2](53-terrain-3d-sentinel-view.png)

Sentinel-2, 2026-11-08. Contains modified Copernicus Sentinel data 2026 (Earth Search).

![3D terrain with CBERS-4A](54-terrain-3d-cbers-view.png)

CBERS-4A, 2026-09-26. [INPE CBERS-4A/WPM, PCA RGB321](https://data.inpe.br/bdc/stac/v1/collections/CB4A-WPM-PCA-FUSED-1), orbit/point 218/116; [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) per collection metadata. CBERS-derived visual adaptations: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), respecting the broader INPE product notice. Other sources retain their own terms.

All three views / Todas as três vistas: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright); Mapzen/AWS Terrain Tiles ([elevation sources](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)). ANA/IBAMA is credited in the interface; water overlays are disabled. / ANA/IBAMA é creditada na interface; as camadas de água estão desativadas. Elevation is experimental, not bathymetry. / Elevação experimental, não batimetria.

## Software validation / Validação do software

![WebGL 2 diagnostics](26-hydrography-webgl2-performance-test.png)

Informal graphics diagnostics, not a controlled benchmark. / Diagnóstico gráfico informal, não um benchmark controlado.

![Brazilian Portuguese interface](24-hydrography-portuguese-interface.png)

Portuguese interface test. / Teste da interface em português.

Sources / Fontes: [ANA/IBAMA — water bodies, 2019 revision](https://pamgia.ibama.gov.br/server/rest/services/BasesSincronizadas/lim_bho_massa_dagua_ana_p/FeatureServer/0); © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

<details>
<summary>Earlier experiments / Experimentos iniciais</summary>

![Early Pérola map](02-perola-initial-portuguese-map.png)

Initial prototype before renaming. / Protótipo inicial antes da mudança de nome. © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

![Sentinel-2 urban resolution limit](38-sentinel-2026-11-08-urban-resolution-limit.png)

Documented limitation at close zoom. / Limitação documentada em zoom elevado. Contains modified Copernicus Sentinel data 2026 (Earth Search); © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) where visible / quando visível.

</details>

## Distribution / Distribuição

12 of the 54 local screenshots are published here. Raw data, GeoJSON, raster tiles and remaining captures stay local. The original code GPL does not replace third-party terms. / 12 das 54 capturas locais são publicadas aqui. Dados brutos, GeoJSON, blocos raster e demais capturas permanecem locais. A GPL do código não substitui as condições de terceiros.

CBERS collection metadata specifies CC BY 4.0; the [general INPE CBERS product notice](https://data.inpe.br/dados/cbers-4a/) specifies CC BY-SA 4.0. The CBERS-derived visual adaptations are offered under CC BY-SA 4.0 as a conservative choice, without relicensing other sources or the original code. / Os metadados da coleção CBERS indicam CC BY 4.0; o aviso geral do produto indica CC BY-SA 4.0. As adaptações visuais derivadas do CBERS são oferecidas sob CC BY-SA 4.0 por cautela, sem relicenciar outras fontes ou o código original.

[Data sources](../../../DATA_SOURCES.md) · [Fontes de dados](../../../pt-BR/FONTES_DE_DADOS.md)
