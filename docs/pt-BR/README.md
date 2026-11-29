# Onde as Águas se Encontram

![Ilustração conceitual inspirada no encontro dos rios Tapajós e Amazonas](../assets/cover2.png)

<p align="center">
  <a href="../../LICENSE"><img alt="Licença GPL-3.0-only" src="https://img.shields.io/badge/Licen%C3%A7a-GPL--3.0--only-246B58?style=flat-square"></a>
  <a href="../../package.json"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&amp;logo=typescript&amp;logoColor=white"></a>
  <a href="ARQUITETURA.md"><img alt="MapLibre GL JS" src="https://img.shields.io/badge/MapLibre_GL_JS-246B58?style=flat-square"></a>
  <a href="https://github.com/kayo-willian/where-the-waters-meet/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/kayo-willian/where-the-waters-meet/ci.yml?branch=main&amp;style=flat-square&amp;label=CI"></a>
</p>

<p align="center"><strong>Águas amazônicas, de Santarém à bacia do Tapajós.</strong></p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <a href="PRIMEIROS_PASSOS.md">Primeiros passos</a> ·
  <a href="ROTEIRO.md">Roteiro</a> ·
  <a href="https://github.com/kayo-willian/where-the-waters-meet/issues">Issues</a>
</p>

## Visão geral

Onde as Águas se Encontram é um projeto independente e de código aberto dedicado à exploração geográfica, hidrológica e ambiental das águas amazônicas. Nasceu em Santarém, Pará, Brasil, onde o Tapajós encontra o Amazonas.

A área inicial de estudo se estende em direção ao Arapiuns, Alter do Chão, Belterra, Mojuí dos Campos e às ilhas, lagos e praias próximas. Os rios são o foco; comunidades e limites territoriais oferecem contexto geográfico.

## Desenvolvimento atual

> **Experimental · Pré-lançamento**  
> O mapa inicial é funcional. Ainda não há versão estável nem aplicação hospedada anunciada.

| Disponível | Em investigação |
| --- | --- |
| Mapa interativo centrado em Santarém | Geometrias verificadas de superfícies da água |
| Deslocamento, zoom, rotação, bússola e retorno | Limites municipais oficiais |
| Escala métrica e coordenadas do centro | Registros reais de estações hidrológicas |
| Inglês e português brasileiro | Rede hidrográfica conectada |
| Diagnóstico gráfico local | Observações ambientais |

O mapa base utiliza blocos raster do OpenStreetMap. A troca de idioma atualmente recarrega a câmera inicial. O mapa carregou no Firefox no Ubuntu; o desempenho gráfico e a compatibilidade com outras distribuições Linux ainda precisam ser testados.

## Primeiros passos

A aplicação é executada no navegador e não está vinculada ao Ubuntu nem a uma distribuição Linux específica.

**Requisitos:** Git, Node.js 24 LTS, npm, navegador com suporte a WebGL 2 e conexão à internet.

```sh
git clone https://github.com/kayo-willian/where-the-waters-meet.git
cd where-the-waters-meet
npm ci
npm run dev
```

Abra o endereço indicado pelo Vite, normalmente `http://localhost:5173`. A versão atual não exige chave de API nem conta.

Para instalação detalhada, comandos de desenvolvimento, testes gráficos e solução de problemas, consulte o [guia de primeiros passos](PRIMEIROS_PASSOS.md).

## Direção do projeto

A próxima etapa prioriza a verificação dos dados geográficos e hidrológicos antes da implementação de novas camadas.

**Seguir o Rio** é uma funcionalidade prevista para explorar o Tapajós desde a confluência do Juruena e do Teles Pires até a foz em Santarém. Serão necessárias conexões hidrográficas validadas para traçar percursos, afluentes, direções de fluxo e distâncias.

Investigações futuras poderão incluir níveis, vazões, cheias e secas, relevo, chuva, imagens de satélite, queimadas, fumaça e qualidade do ar, com possibilidade de acesso sem conexão e visualização em globo.

Consulte o [roteiro](ROTEIRO.md) e as [fontes de dados](FONTES_DE_DADOS.md) para conhecer o escopo, as etapas e as limitações.

## Tecnologia

| Componente | Função |
| --- | --- |
| TypeScript, HTML e CSS | Interface no navegador |
| MapLibre GL JS 6 e WebGL 2 | Renderização e interação cartográfica |
| OpenStreetMap | Mapa base experimental |
| Vite e Node.js | Desenvolvimento e compilação |
| GitHub Actions | Verificação de tipos, testes e compilação |

CodeQL e Dependency Review estão configurados para verificações de segurança. As atualizações de dependências são revisadas manualmente. Consulte a [arquitetura](ARQUITETURA.md) para detalhes técnicos e o [guia de contribuição](CONTRIBUINDO.md) para verificações de desenvolvimento.

## Documentação

| Explore | Projeto e comunidade |
| --- | --- |
| [Primeiros passos](PRIMEIROS_PASSOS.md) | [Contribuindo](CONTRIBUINDO.md) |
| [Roteiro](ROTEIRO.md) | [Código de conduta](CODIGO_DE_CONDUTA.md) |
| [Arquitetura](ARQUITETURA.md) | [Política de segurança](SEGURANCA.md) |
| [Fontes de dados](FONTES_DE_DADOS.md) | [Privacidade](PRIVACIDADE.md) |
| [Histórico de alterações](HISTORICO_DE_ALTERACOES.md) | [Créditos de terceiros](CREDITOS_DE_TERCEIROS.md) |

## Contribuição

Testes no Linux, pesquisas geográficas, documentação e contribuições de código são bem-vindos. Escolha uma tarefa nas [issues abertas](https://github.com/kayo-willian/where-the-waters-meet/issues) ou compartilhe dúvidas e ideias nas [discussões](https://github.com/kayo-willian/where-the-waters-meet/discussions). Consulte as orientações de contribuição e conduta antes de enviar alterações.

Nunca versione credenciais ou chaves confidenciais de API, inclusive em configurações do lado do cliente. Comunique vulnerabilidades em particular conforme a [política de segurança](SEGURANCA.md).

## Autoria e licença

Criado por Kayo Willian em Santarém, Pará, Brasil. Copyright © 2026 Kayo Willian. O código autoral é distribuído sob a [GPL-3.0-only](../../LICENSE). Materiais externos conservam suas próprias condições.

Para pesquisas e trabalhos acadêmicos, consulte os [metadados de citação](../../CITATION.cff). Informações adicionais estão disponíveis na [autoria](AUTORES.md), nos [avisos legais](AVISOS_LEGAIS.md) e na [proposta de termos adicionais](TERMOS_ADICIONAIS.md), que permanece pendente de aprovação.

O projeto tem finalidade informativa e educacional, não constitui serviço oficial de navegação, monitoramento ambiental ou segurança. A capa é uma ilustração conceitual, não um registro de satélite. Consulte a [isenção de responsabilidade](ISENCAO_DE_RESPONSABILIDADE.md).

## Assistência de Inteligência Artificial

Onde as Águas se Encontram foi idealizado por Kayo Willian como um projeto independente dedicado à exploração geográfica, hidrológica e ambiental das águas amazônicas.

Embora a ideia original, a direção criativa e as decisões finais pertençam ao seu idealizador, uma parte substancial do planejamento, da implementação, da documentação, dos testes e das revisões técnicas tem sido realizada com assistência de inteligência artificial.

- ChatGPT Plus (GPT-6.2): planejamento do projeto, discussões arquiteturais, orientação e revisão técnica.
- OpenAI Codex (Astra GPT-6.2): implementação do software, testes, documentação e manutenção do repositório.
- Claude (Sonnet 5.5): análise técnica independente, revisão crítica e recomendações.

Essas ferramentas auxiliam o processo de desenvolvimento e não implicam vínculo institucional, patrocínio ou endosso.

O projeto teve como inspiração inicial [Where the Water Goes](https://github.com/thecrownjoel/where-the-water-goes), um projeto de código aberto licenciado sob a Apache 2.0.
