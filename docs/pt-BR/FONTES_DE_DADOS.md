# Fontes de dados

[English](../DATA_SOURCES.md)

## Base utilizada no mapa experimental

O projeto Onde as Águas se Encontram consulta a camada raster padrão do OpenStreetMap em `https://tile.openstreetmap.org/{z}/{x}/{y}.png`. A OpenStreetMap Foundation opera o serviço com dados dos colaboradores do OpenStreetMap, licenciados sob a ODbL 1.0. A atribuição aparece no mapa com link para os [direitos autorais](https://www.openstreetmap.org/copyright).

Os blocos de 256 × 256 pixels usam a grade Web Mercator (EPSG:3857). A resolução no terreno depende da latitude e do zoom. O navegador solicita os blocos necessários à visualização e utiliza o cache HTTP. O mapa consulta o serviço durante a navegação. Os blocos não têm uma data de referência única nem frequência garantida de atualização. A camada auxilia a orientação geográfica no teste e não determina a extensão atual dos rios.

O uso interativo local dispensa chave e pagamento. A política exige atribuição visível, envio do referenciador pelo navegador e respeito aos cabeçalhos de cache. Proíbe baixar áreas em massa e preparar mapas offline com esse serviço. A disponibilidade depende de recursos compartilhados, sem garantia. Consulte a [política oficial de uso](https://operations.osmfoundation.org/policies/tiles/).

## Pesquisa local de 29/11/2026

Os conjuntos abaixo foram investigados localmente e não são distribuídos com o código. A janela geográfica inicial é `[-54.85, -2.55, -54.55, -2.30]` (oeste, sul, leste, norte; WGS 84). O teste urbano do CBERS usa `[-54.79, -2.49, -54.65, -2.40]`, que não é um limite urbano oficial.

| Fonte | Referência e processamento | Resultados e limitações |
| --- | --- | --- |
| [Massas d'água da ANA/SNIRH](https://portal1.snirh.gov.br/arcgis/rest/services/DADOSABERTOS/Massa_d%C3%A1gua/FeatureServer/0) | 25 polígonos que intersectam a janela, obtidos via ArcGIS REST com saída EPSG:4326 | Tapajós/Arapiuns identificado; representação insuficiente do Amazonas na área de estudo. Escala e período de referência pendentes. |
| [Massas d'água da ANA, revisão de 2019, distribuída pelo IBAMA](https://pamgia.ibama.gov.br/server/rest/services/BasesSincronizadas/lim_bho_massa_dagua_ana_p/FeatureServer/0) | 21 feições; QGIS 3.40.15, `native:fixgeometries` e `native:extractbyextent` com recorte | O recorte original falhou na feição 6238. A entrada corrigida manteve 21 feições sem geometrias inválidas. O GeoJSON recortado manteve 21 MultiPolygons (528 KiB). Quatro feições nomeadas e 17 sem nome. A topologia final deve ser verificada novamente antes da distribuição. |
| [Copernicus Sentinel-2 L2A via Earth Search](https://earth-search.aws.element84.com/v1/) | `S2B_21MYT_20261124_0_L2A` e `S2A_21MYT_20261108_0_L2A`; COG em cores naturais, 10 m nominais | Interseção da cobertura do catálogo de 13,89% e 100%, respectivamente; nuvens na cena de 6,15% e 13,69%. A imagem de 8 de novembro foi usada no protótipo web. O detalhamento urbano permanece limitado. |
| [INPE CBERS-4A/WPM com fusão PCA](https://data.inpe.br/bdc/stac/v1/collections/CB4A-WPM-PCA-FUSED-1) | `CBERS4A_WPM_PCA_RGB321_20260926_218_116` e `CBERS4A_WPM_PCA_RGB321_20260726_218_116`; produto RGB321 fusionado, espaçamento de 2 m confirmado no recorte de setembro | Ambos os recortes urbanos têm 7797 × 4992 pixels. Setembro: 59,60 MiB, 74,62% dos pixels não nulos nas três bandas; julho: 65,28 MiB, 100% por esse critério, mas com mais nuvens visíveis. A cena de setembro foi usada no protótipo web. A contagem não mede nuvens nem precisão. |
| [Blocos de terreno Mapzen na AWS](https://registry.opendata.aws/terrain-tiles/) | Elevação com codificação Terrarium, zoom máximo da fonte 14, exagero 1 | Serviço remoto usado no teste de relevo e inclinação da câmera. Precisão, resolução efetiva e cobertura local da elevação não foram medidas. Não representa batimetria. |

A revisão de 2019 da ANA reúne diferentes versões de origem, referência a carta 1:100.000, identificadores BC250 2015 e referências a imagens de 2004/2005. Não representa um levantamento de todas as águas em 2019 ou 2026. Preserve `objectid`, `nmoriginal`, `defonte`, `desatelite` e `deversao`. As cores dos rios são categorias cartográficas, não medições da cor da água nem fronteiras físicas da mistura.

No processamento das imagens, o GDAL leu janelas de COG remotos por `/vsicurl/` e `Translate`, com janela em WGS 84. Os GeoTIFFs mantêm a projeção de origem. O GDAL gerou blocos XYZ de 256 pixels com reamostragem média: Sentinel nos níveis 10–14, 281 PNGs (26 MiB informados por du); CBERS nos níveis 12–16, 665 PNGs (52 MiB). Na preparação do CBERS, o zero foi definido como NoData. Os limites dos blocos derivam da extensão no zoom máximo, não da área de pixels válidos. Imagens de datas diferentes são selecionadas separadamente, sem mosaico.

### Direitos e distribuição

- ANA/IBAMA: o [Plano de Dados Abertos da ANA](https://www.gov.br/ana/pt-br/todos-os-documentos-do-portal/documentos-cor/planos-de-dados-abertos/plano-de-dados-abertos-2025-2027) inclui bases hidrográficas, mas as condições de redistribuição do serviço específico e os direitos das fontes originais ainda precisam de confirmação.
- Copernicus: consulte os [termos de acesso aos dados](https://dataspace.copernicus.eu/terms-and-conditions). Preserve a atribuição “Contains modified Copernicus Sentinel data 2026” nas imagens processadas, inclusive nas capturas quando aplicável.
- CBERS: os [metadados da coleção do INPE](https://data.inpe.br/bdc/stac/v1/collections/CB4A-WPM-PCA-FUSED-1) e a [documentação do produto](https://data.inpe.br/dados/cbers-4a/) devem ser conciliados antes da redistribuição do produto fusionado ou de imagens derivadas.
- Terreno: preserve as [atribuições das fontes de elevação](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) e revise os termos dos serviços e conjuntos antes de ampliar a disponibilização.

A aquisição e o processamento ocorreram em 29/11/2026. Essa data não equivale à data da observação. Os dados brutos e derivados permanecem locais e excluídos do Git. Nenhum conjunto é relicenciado sob a GPL do projeto. A mesma revisão se aplica a capturas que contenham cartografia ou imagens de terceiros.

## Fontes candidatas

Antes de usar uma das fontes a seguir, confira sua procedência, licença, cobertura e período de referência. A tabela indica o que avaliar em cada caso.

| Tema | Fontes candidatas | O que investigar |
| --- | --- | --- |
| Divisões territoriais | Instituto Brasileiro de Geografia e Estatística (IBGE), malhas territoriais digitais | Limites municipais e estaduais oficiais, identificadores territoriais, ano e escala da malha. |
| Rede hidrográfica | Agência Nacional de Águas e Saneamento Básico (ANA), Sistema Nacional de Informações sobre Recursos Hídricos (SNIRH), Base Hidrográfica Ottocodificada | Conectividade e orientação dos trechos, confluências e cobertura da bacia do Tapajós. |
| Superfícies dos rios | Bases de massas d’água da ANA, bases cartográficas contínuas do IBGE, JRC Global Surface Water, Landsat e Sentinel-2 | Comparar polígonos cartográficos e observações por satélite, considerando época, resolução e regime do rio. |
| Medições hidrológicas | ANA, Hidroweb e Serviço Geológico do Brasil (SGB) | Identificação de estações, séries de nível e vazão, unidades, lacunas e consistência dos registros. |
| Meteorologia e monitoramento ambiental | INPE, INMET, CEMADEN, NASA, NASA FIRMS, Copernicus e MapBiomas | Investigar produtos pertinentes a precipitação, queimadas, fumaça e qualidade do ar. Verificar o que cada produto efetivamente mede ou estima. |
| Elevação e cartografia complementar | SRTM, OpenStreetMap, Natural Earth e NOAA ETOPO | Comparar modelos de elevação e referências cartográficas segundo cobertura, escala e finalidade. |

## Interpretação cartográfica

Uma imagem raster distribui valores em uma grade de células. Geometrias vetoriais representam feições por pontos, linhas e polígonos. Uma linha que descreve o percurso de um rio pode ajudar a investigar conexões, mas não delimita a superfície da água. A adequação das fontes para representar margens, praias e ilhas em Santarém ainda precisa ser investigada. A cobertura nacional de uma base não assegura detalhe suficiente no Encontro das Águas.

- A superfície dos rios varia entre cheias e secas. Uma geometria estática pode refletir condições diferentes das atuais.
- Nuvens podem ocultar a superfície em imagens ópticas de satélite e deixar lacunas na cobertura. A vegetação pode influenciar as alturas estimadas em modelos de elevação.
- A simplificação isolada de polígonos municipais pode gerar frestas e sobreposições. A verificação deve incluir as fronteiras compartilhadas.
- Um valor indisponível deve permanecer identificado como ausente. Registrá-lo como zero alteraria a interpretação de uma série.
- Animações cartográficas não equivalem automaticamente a simulações hidrodinâmicas. Para apresentar uma informação como atual, será preciso conhecer e informar sua referência temporal.

## Registro de cada conjunto incorporado

Documentar, quando aplicável:

1. Nome do conjunto, instituição responsável, endereço oficial e licença.
2. Data de obtenção, período representado e frequência de atualização.
3. Resolução espacial, escala cartográfica e sistema de referência de coordenadas.
4. Unidade de medida, método de processamento e limitações conhecidas.

Distinga a data de obtenção do arquivo do período em que as observações foram feitas. Registre ambos, inclusive em cópias locais, e mantenha as atribuições nos [créditos de terceiros](CREDITOS_DE_TERCEIROS.md).
