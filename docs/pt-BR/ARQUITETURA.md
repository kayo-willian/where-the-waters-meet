# Arquitetura

[English](../ARCHITECTURE.md)

A aplicação atual é um projeto TypeScript executado no navegador e compilado pelo Vite. Não possui servidor de aplicação próprio nem banco de dados.

| Componente | Responsabilidade |
| --- | --- |
| [index.html](../../index.html) | Interface e controles acessíveis |
| [main.ts](../../src/main.ts) | Inicialização, controles e tratamento de erros |
| [cartography.ts](../../src/cartography.ts) | Câmera inicial, estilo raster e formatação de coordenadas |
| [language.ts](../../src/language.ts) | Traduções e preferência local de idioma |
| [diagnostics.ts](../../src/diagnostics.ts) | Diagnóstico WebGL e estimativas de quadros locais |
| [style.css](../../src/style.css) | Apresentação responsiva |
| [hydrography.ts](../../src/hydrography.ts) | GeoJSON opcional e controles de camadas |
| [satellite.ts](../../src/satellite.ts) | Fontes raster XYZ opcionais |
| [terrain.ts](../../src/terrain.ts) | Elevação sob demanda e inclinação da câmera |
| [local-data.ts](../../src/local-data.ts) | Regras de acesso em loopback e validação de entradas |
| [testes](../../tests) | Verificações de cartografia e dados locais |

O MapLibre GL JS 6 exige WebGL 2. A aplicação configura a URL do worker de módulo com `setWorkerUrl` antes de criar o mapa. O Vite inclui o worker e o arquivo de licença da dependência na compilação local. Consulte o [guia de migração](https://maplibre.org/maplibre-gl-js/docs/guides/v5-to-v6-migration-guide/).

MapLibre GL JS consulta blocos raster visíveis do OpenStreetMap por HTTPS. O navegador gerencia cache e renderização. Os blocos não constituem um conjunto de dados hidrológicos. O mapa base pode ser ocultado. O terreno experimental é opcional e consulta blocos de elevação remotos somente quando ativado. A câmera permite inclinação de até 65 graus. Ainda não existem grafo hidrográfico nem integração de estações.

## Dados opcionais de pesquisa

O repositório contém o código, mas não os conjuntos geoespaciais de terceiros. Em desenvolvimento local por loopback, a aplicação carrega opcionalmente um GeoJSON de massas d'água e um manifesto de blocos de satélite em `data/local/`. A ausência desses dados não impede o funcionamento do mapa base nem do controle de terreno. Identificadores, zooms e limites das fontes de satélite são verificados antes do uso; a verificação de coordenadas do GeoJSON é estrutural, não topológica nem de precisão geográfica.

As camadas de satélite ficam abaixo do preenchimento hidrográfico quando presente. Categorias de água podem ser ocultadas individualmente e apenas uma cena de satélite é selecionada por vez. A troca de idioma ainda recarrega a câmera e a seleção inicial de camadas.

A compilação de produção normal não inclui os dados de pesquisa. Uma prévia local pode utilizar dados inseridos manualmente em `dist/data/local/` com `?local-data=1`, aceito apenas em loopback. Sirva dados privados em loopback e nunca publique esse diretório preenchido. Consulte [primeiros passos](PRIMEIROS_PASSOS.md).

O trabalho futuro separará superfícies dos rios, redes conectadas e observações hidrológicas. Consulte o [roteiro](ROTEIRO.md), a [privacidade](PRIVACIDADE.md) e as [fontes de dados](FONTES_DE_DADOS.md).
