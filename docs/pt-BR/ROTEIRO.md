# Roteiro

[English](../ROADMAP.md)

Esta sequência é provisória e não estabelece prazos de lançamento.

1. Fundação: v0.0.1 publicada. Testes iniciais em Ubuntu/Firefox realizados; a compatibilidade mais ampla no Linux permanece em aberto.
2. Protótipo local: pesquisa de superfícies no QGIS, hidrografia opcional, blocos XYZ de satélite e terreno 3D testados visualmente. Validação de entradas e prévia de produção testadas localmente; v0.1.0-alpha.1 publicada; revisão dos direitos dos dados ainda pendente.
3. Reformular a interface de exploração, melhorar a cobertura de imagens e avaliar a qualidade da elevação. Investigar registros reais de estações da ANA e limites municipais oficiais.
4. Expandir a cobertura pela bacia do Tapajós e validar a conectividade da rede hidrográfica. Avaliar Rust para construção e percurso do grafo quando houver tarefa concreta.
5. Desenvolver Seguir o Rio da confluência do Juruena e do Teles Pires até a foz em Santarém, depois investigar visualização de fluxo e outras observações ambientais.

## Recorte geográfico

A área inicial de estudo abrange Santarém, os rios Tapajós, Amazonas e Arapiuns, Alter do Chão, Belterra, Mojuí dos Campos e ilhas, praias, lagos e comunidades próximas. A cobertura e a escala dependem dos dados disponíveis e verificados.

## Investigações de longo prazo

- Superfícies da água em diferentes escalas e períodos sazonais.
- Bacias conectadas, afluentes, confluências, limites, relevo e visualização da direção do fluxo.
- Estações hidrológicas, níveis, vazões, séries temporais, cheias e secas.
- Precipitação, imagens de satélite, queimadas, fumaça e qualidade do ar.
- Globo interativo, acesso parcial sem conexão e possível aplicação para computador.

GeoJSON, QGIS e Mapshaper são candidatos à preparação geoespacial. PMTiles, Three.js, GLSL, WebAssembly, Tauri, SQLite e Python poderão ser avaliados apenas quando houver necessidade concreta. Fluxo simulado não equivale a vazão medida.

Não há garantia de funcionalidades ou dados futuros. Consulte as [fontes de dados](FONTES_DE_DADOS.md) e a [arquitetura](ARQUITETURA.md).
