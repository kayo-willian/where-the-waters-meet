# Onde as Águas se Encontram

![Ilustração conceitual inspirada no encontro dos rios Tapajós e Amazonas](../assets/cover2.png)

**Uma exploração independente e de código aberto das águas amazônicas, a partir de Santarém, Brasil.**

[![Pré-lançamento](https://img.shields.io/github/v/release/kayo-willian/where-the-waters-meet?include_prereleases&style=flat-square&label=vers%C3%A3o&color=216E64)](https://github.com/kayo-willian/where-the-waters-meet/releases) [![Verificações CI](https://img.shields.io/github/actions/workflow/status/kayo-willian/where-the-waters-meet/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/kayo-willian/where-the-waters-meet/actions/workflows/ci.yml) [![GPL-3.0-only](https://img.shields.io/badge/license-GPL--3.0--only-216E64?style=flat-square)](../../LICENSE) [![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](../../package.json) [![MapLibre GL JS](https://img.shields.io/badge/MapLibre_GL_JS-216E64?style=flat-square)](ARQUITETURA.md) [![QGIS](https://img.shields.io/badge/QGIS-589632?style=flat-square&logo=qgis&logoColor=white)](FONTES_DE_DADOS.md)

[English](../../README.md) · [Versões](https://github.com/kayo-willian/where-the-waters-meet/releases) · [Fontes de dados](FONTES_DE_DADOS.md) · [Roteiro](ROTEIRO.md) · [Discussões](https://github.com/kayo-willian/where-the-waters-meet/discussions)

## Por que este projeto existe

Em Santarém, no Pará, os rios Tapajós e Amazonas fazem parte da vida cotidiana. Suas águas em constante mudança, ilhas, praias e afluentes são um ponto de partida para compreender um sistema hidrográfico muito maior.

Onde as Águas se Encontram nasceu de uma questão local: como a tecnologia pode tornar a geografia e a dinâmica ambiental das águas amazônicas mais fáceis de explorar e compreender?

O objetivo é reunir cartografia, observações por satélite e, futuramente, medições hidrológicas em um ambiente interativo e acessível de aprendizado. O projeto é desenvolvido de forma independente, com atenção ao contexto geográfico regional e à confiabilidade dos dados.

## Do encontro das águas à bacia hidrográfica

| Objetivo | Direção |
| --- | --- |
| Explorar | Visualizar rios, lagos, ilhas e relevo por meio de mapas e imagens interativas. |
| Compreender | Relacionar feições geográficas a registros de níveis, vazões e mudanças sazonais. |
| Seguir o Rio | Percorrer o Tapajós da confluência do Juruena e do Teles Pires até a foz em Santarém, utilizando uma rede hidrográfica validada. |
| Tornar a informação acessível | Construir uma experiência bilíngue que favoreça o aprendizado, a curiosidade local e pesquisas futuras. |

A área inicial de estudo inclui Santarém, o baixo Tapajós, os rios Amazonas e Arapiuns, Alter do Chão e comunidades próximas. A cobertura mais ampla da bacia é uma meta, não uma capacidade atual.

## O que existe hoje

> **[v0.1.0-alpha.1 — Hydrographic Exploration](https://github.com/kayo-willian/where-the-waters-meet/releases/tag/v0.1.0-alpha.1)**  
> Publicada em 29 de novembro de 2026. Protótipo inicial de software; ainda não há aplicação hospedada publicamente.

![Terreno experimental e imagem de satélite Sentinel-2 em Santarém](../assets/evidence/2026-11-29/53-terrain-3d-sentinel-view.png)

*Protótipo local real, não uma ilustração conceitual. Contains modified Copernicus Sentinel data 2026 (Earth Search); © [colaboradores do OpenStreetMap](https://www.openstreetmap.org/copyright); Mapzen/AWS Terrain Tiles ([fontes de elevação](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)). As camadas de água estão desativadas; a ANA/IBAMA é creditada na interface.*

| Funcional no protótipo | Ainda por desenvolver |
| --- | --- |
| Mapa interativo, inclinação e rotação da câmera, terreno 3D experimental | Interface imersiva, tradução integral da cartografia e exploração em globo |
| Polígonos de água opcionais e controles individuais de camadas | Rede hidrográfica validada e limites oficiais |
| Imagens opcionais Sentinel-2 e CBERS-4A | Registros de estações hidrológicas e séries temporais |

O laboratório local avaliou duas bases de massas d'água da ANA, preparou 21 MultiPolygons e gerou 946 blocos raster de imagens de satélite. A versão alpha passou por 10 testes automatizados, verificação TypeScript e compilação de produção; o desenvolvimento e a prévia de produção foram testados no Ubuntu/Firefox com Intel HD Graphics 4000.

**Os conjuntos de pesquisa não acompanham a versão.** Uma clonagem limpa oferece o mapa base e o terreno opcional; as camadas de água e satélite exigem arquivos locais preparados separadamente.

## Como está sendo construído

A preparação dos dados e o desenvolvimento do software são tratados como atividades distintas.

1. **Investigar:** identificar fontes, datas, cobertura, resolução e licenciamento.
2. **Preparar:** inspecionar e corrigir geometrias no QGIS; extrair imagens de satélite e gerar blocos XYZ com GDAL.
3. **Integrar:** renderizar camadas vetoriais e raster opcionais em uma aplicação TypeScript com MapLibre GL JS e WebGL 2.
4. **Testar e documentar:** validar entradas, realizar testes locais e registrar falhas, limitações, fontes e histórico de versões.

| Fonte investigada | Finalidade |
| --- | --- |
| ANA/SNIRH e IBAMA | Polígonos de superfícies da água e referências hidrográficas |
| Copernicus Sentinel-2 | Imagens ópticas regionais, 10 m nominais |
| INPE CBERS-4A | Imagens fusionadas de maior detalhe, espaçamento de 2 m |
| OpenStreetMap e Mapzen/AWS | Contexto cartográfico e elevação experimental |

Consulte a [investigação das fontes](FONTES_DE_DADOS.md), a [arquitetura](ARQUITETURA.md) e os [créditos de terceiros](CREDITOS_DE_TERCEIROS.md) para conhecer a procedência, o processamento e as limitações.

## Exploração hidrográfica e sensoriamento remoto

**Camadas hidrográficas interativas** — controle individual das superfícies dos rios e lagos sobre a cartografia de Santarém.

![Camadas hidrográficas no protótipo](../assets/evidence/2026-11-29/27-hydrography-layer-controls.png)

*[ANA/IBAMA — massas d’água, revisão de 2019](https://pamgia.ibama.gov.br/server/rest/services/BasesSincronizadas/lim_bho_massa_dagua_ana_p/FeatureServer/0); © [colaboradores do OpenStreetMap](https://www.openstreetmap.org/copyright). Cores categóricas, não a fronteira física da mistura das águas.*

**Encontro das Águas observado por satélite** — cena Sentinel-2A de 8 de novembro de 2026, investigada no QGIS.

![Encontro dos rios Tapajós e Amazonas no Sentinel-2](../assets/evidence/2026-11-29/37-sentinel-2026-11-08-confluence-true-color.png)

*Contains modified Copernicus Sentinel data 2026 (Earth Search); © [colaboradores do OpenStreetMap](https://www.openstreetmap.org/copyright).*

**Terreno 3D e imagens de maior detalhe** — cena CBERS-4A de 26 de setembro de 2026, produto fusionado de 2 m. O recorte local não cobre toda a região.

![Terreno experimental com CBERS-4A](../assets/evidence/2026-11-29/54-terrain-3d-cbers-view.png)

*[INPE CBERS-4A/WPM, PCA RGB321](https://data.inpe.br/bdc/stac/v1/collections/CB4A-WPM-PCA-FUSED-1), órbita/ponto 218/116; [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) conforme os metadados da coleção. Adaptações visuais derivadas do CBERS: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), respeitando o aviso geral do INPE. As demais fontes conservam seus próprios termos. © [colaboradores do OpenStreetMap](https://www.openstreetmap.org/copyright); Mapzen/AWS Terrain Tiles ([fontes de elevação](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)). Camadas de água desativadas; ANA/IBAMA creditada na interface.*

[Galeria técnica completa](../assets/evidence/2026-11-29/README.md) — testes de hidrografia, QGIS, diagnóstico gráfico, interface bilíngue e resolução urbana.

## Para onde o projeto caminha

- Reformular a interface em torno da paisagem, com experiência integralmente bilíngue e hospedagem pública quando os direitos dos dados e requisitos dos serviços estiverem resolvidos.
- Investigar registros reais de estações hidrológicas, limites municipais, qualidade da elevação e variação sazonal da superfície da água.
- Ampliar a cobertura pela bacia do Tapajós e desenvolver **Seguir o Rio**.
- Explorar chuva, cheias, secas, queimadas e outras observações ambientais quando houver dados e métodos adequados.

São metas de pesquisa e desenvolvimento, não um cronograma de lançamentos garantidos. Consulte o [roteiro](ROTEIRO.md).

## Executar o protótipo

Requer Git, Node.js 24 LTS, npm, navegador com WebGL 2 e acesso à internet.

```sh
git clone https://github.com/kayo-willian/where-the-waters-meet.git
cd where-the-waters-meet
npm ci
npm run dev -- --host 127.0.0.1
```

Abra o endereço exibido pelo Vite. O mapa base não exige conta nem chave de API. Consulte o [guia de primeiros passos](PRIMEIROS_PASSOS.md) para arquivos opcionais de pesquisa, prévia de produção e solução de problemas.

## Aberto a contribuições científicas e técnicas

Este é um projeto experimental de software e aprendizado, **não um modelo hidrológico validado cientificamente**. As cores da camada vetorial são categorias, as imagens de satélite são observações de datas específicas e a elevação do terreno não representa a profundidade dos rios. O projeto não oferece orientações oficiais de navegação, monitoramento ambiental ou segurança.

Contribuições de pesquisadores, educadores, estudantes e desenvolvedores são bem-vindas, especialmente sobre fontes regionais, precisão geográfica, metodologia hidrológica e desenvolvimento de software. Compartilhe sugestões nas [discussões](https://github.com/kayo-willian/where-the-waters-meet/discussions) ou [issues](https://github.com/kayo-willian/where-the-waters-meet/issues) e consulte o [guia de contribuição](CONTRIBUINDO.md).

| Documentação técnica | Registros do projeto |
| --- | --- |
| [Primeiros passos](PRIMEIROS_PASSOS.md) · [Arquitetura](ARQUITETURA.md) | [Histórico de alterações](HISTORICO_DE_ALTERACOES.md) · [Versões](https://github.com/kayo-willian/where-the-waters-meet/releases) |
| [Fontes de dados](FONTES_DE_DADOS.md) · [Créditos de terceiros](CREDITOS_DE_TERCEIROS.md) | [Roteiro](ROTEIRO.md) · [Evidências](../assets/evidence/2026-11-29/README.md) |
| [Segurança](SEGURANCA.md) · [Privacidade](PRIVACIDADE.md) | [Código de conduta](CODIGO_DE_CONDUTA.md) · [Citação](../../CITATION.cff) |

## Desenvolvimento assistido por IA (Vibe Coding)

Uma parte substancial do código-fonte, da arquitetura, da documentação e dos testes automatizados é gerada ou aprimorada com IA por uma abordagem conhecida como vibe coding. A concepção original, a direção criativa, o recorte geográfico, os experimentos práticos, os testes locais e as decisões finais são conduzidos por Kayo Willian.

| Ferramenta e modelo | Participação |
| --- | --- |
| ChatGPT Plus (GPT-6.2) | Planejamento, discussões arquiteturais, orientação e revisão técnica |
| OpenAI Codex (Astra GPT-6.2) | Implementação, testes, documentação e manutenção do repositório |
| Claude (Sonnet 5.5) | Análise técnica independente, revisão crítica e recomendações |

A assistência de IA não implica vínculo institucional, patrocínio ou endosso. A validação científica permanece uma necessidade em aberto.

## Autoria e licença

Criado por **Kayo Willian**, em Santarém, Pará, Brasil. Copyright © 2026 Kayo Willian. O código autoral é licenciado sob [GPL-3.0-only](../../LICENSE); dados e imagens externos conservam suas próprias condições. A capa é uma ilustração conceitual, não uma observação de satélite.

[Autoria](AUTORES.md) · [Citação](../../CITATION.cff) · [Avisos legais](AVISOS_LEGAIS.md) · [Proposta de termos adicionais (pendente)](TERMOS_ADICIONAIS.md) · [Isenção de responsabilidade](ISENCAO_DE_RESPONSABILIDADE.md)

O projeto teve como inspiração inicial [Where the Water Goes](https://github.com/thecrownjoel/where-the-water-goes), um projeto de código aberto licenciado sob a Apache 2.0.
