# Histórico de alterações

[English](../../CHANGELOG.md)

## Não lançado

## 0.0.1 - 2026-11-29

- Atualização do MapLibre GL JS para 6.20.0 para corrigir [GHSA-jrc7-96c5-q579](https://github.com/advisories/GHSA-jrc7-96c5-q579). Ajustes no arquivo de licença e na configuração do worker de módulo para o Vite. WebGL 2 passa a ser obrigatório. Testes locais no Ubuntu e Firefox confirmaram o funcionamento do mapa em desenvolvimento e na prévia de produção; o npm audit não apontou vulnerabilidades durante a migração.

- Reforço do teste de atribuição do OpenStreetMap com comparação exata do HTML esperado; o CodeQL reconheceu a correção do alerta.

- Fundação documental, licença GPL-3.0-only e registros de autoria.
- Mapa interativo experimental de Santarém com navegação, escala, coordenadas e diagnóstico gráfico local.
- Interface e documentação em inglês e português brasileiro, com preferência de idioma salva localmente.
- Registro de atribuições de terceiros, assistência de IA e inspiração inicial.
- Políticas de comunidade, modelos de contribuição e documentação de desenvolvimento.

- Publicação do repositório com o nome definitivo, links de contribuição e badges.
- Configuração de CI, CodeQL e Dependency Review, com atualização manual de versões das dependências.
- Reforço das regras de exclusão de credenciais e dados locais.

- Reformulação dos dois READMEs com capas localizadas, badges compactos e distinção entre recursos disponíveis e planejados.
- Transferência da instalação detalhada no Linux e dos testes gráficos para guias bilíngues de primeiros passos e ampliação do roteiro de pesquisa.

O mapa inicial foi testado no Ubuntu com Firefox. Esta versão experimental não inclui hidrografia independente, imagens de satélite ou terreno 3D. Não é uma versão estável.
