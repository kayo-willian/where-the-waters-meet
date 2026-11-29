# Primeiros passos

[English](../GETTING_STARTED.md) · [Visão geral](README.md)

## Requisitos

A aplicação é executada no navegador. A distribuição Linux não é uma dependência do projeto. Ubuntu, Debian, Fedora, Arch Linux e outras distribuições podem ser usadas para testes quando os programas necessários e o suporte gráfico estiverem disponíveis. Os testes em hardware físico foram realizados no Ubuntu com Firefox; os demais ambientes ainda não foram certificados.

- Git, Node.js 24 LTS e npm.
- Navegador atualizado com suporte a WebGL 2 (exigido pelo MapLibre GL JS 6).
- Internet para instalar dependências e consultar blocos cartográficos do OpenStreetMap.

Instale Git e Node.js conforme a documentação ou o gerenciador de pacotes da sua distribuição. Confira se a versão instalada do Node.js atende ao requisito.

```sh
git --version
node --version
npm --version
git clone https://github.com/kayo-willian/where-the-waters-meet.git
cd where-the-waters-meet
npm ci
npm run dev
```

Abra o endereço indicado pelo Vite, normalmente http://localhost:5173. O mapa atual não exige conta, chave de API nem servidor de aplicação.

## Comandos de desenvolvimento

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Iniciar o servidor local de desenvolvimento |
| `npm run typecheck` | Verificar os tipos do TypeScript |
| `npm test` | Executar testes automatizados |
| `npm run build` | Gerar a compilação de produção em dist/ |
| `npm run preview` | Visualizar a compilação localmente |

## Camadas opcionais de pesquisa

Uma clonagem limpa funciona sem arquivos de pesquisa. O painel oferece o mapa base e o terreno 3D experimental; ativar o terreno requer internet. A hidrografia local e as cenas de satélite exigem dados preparados separadamente. Consulte as [fontes de dados](FONTES_DE_DADOS.md) para procedência e restrições de distribuição.

No desenvolvimento, mantenha os caminhos a seguir fora do Git:

```text
data/local/
  santarem-water-surfaces.geojson
  tiles/
    sources.json
    sentinel-2026-11-08/{z}/{x}/{y}.png
    cbers-2026-09-26/{z}/{x}/{y}.png
```

Use `npm run dev -- --host 127.0.0.1`. O manifesto opcional é um array JSON com entradas contendo `id`, `minzoom`, `maxzoom` e `bounds` (oeste, sul, leste, norte em graus). Os identificadores e zooms aceitos são `sentinel-2026-11-08` (10–14) e `cbers-2026-09-26` (12–16).

Para testar a compilação de produção com dados que você já tenha autorização para utilizar localmente:

```sh
npm run build
mkdir -p dist/data/local
cp -a data/local/. dist/data/local/
npm run preview -- --host 127.0.0.1
```

Abra o endereço informado pelo Vite acrescentando `?local-data=1`. Sem essa opção, a prévia usa apenas o mapa base e o terreno opcional. Nunca publique um diretório de prévia preenchido com dados de pesquisa. Uma nova compilação limpa o diretório dist anterior.

## Teste gráfico no Firefox

O proprietário testou o protótipo hidrográfico local no Firefox com Ubuntu e Intel HD Graphics 4000. As estimativas exibidas durante a movimentação variaram de 50 a 64 FPS, com área de renderização informada de 1366 × 377 e 21 MultiPolygons. São observações informais, não um benchmark controlado nem uma medição de desempenho do terreno.

1. Consulte a seção **Gráficos** de `about:support` e anote a versão do Firefox, o protocolo de janela, a composição e os renderizadores WebGL informados. No Ubuntu de destino, confira se a sessão usa Wayland.
2. Abra o projeto Onde as Águas se Encontram e confirme que Santarém, o Tapajós e o Amazonas aparecem. Abra **Diagnóstico gráfico**. Registre o contexto usado, o renderizador disponível e a resolução. O navegador pode ocultar o modelo da GPU.
3. Arraste para mover o mapa. Para girá-lo, mantenha o botão direito pressionado enquanto arrasta. Com o foco no mapa, use as setas para navegar, as teclas de mais e menos para ajustar o zoom e Shift com a seta esquerda ou direita para girar. Confira a escala e as coordenadas. Clique na bússola e depois em **Voltar à visão inicial**.
4. Com o diagnóstico aberto, arraste continuamente por alguns segundos e observe a última estimativa de quadros por segundo. Repita com a mesma área de janela e zoom. A amostra cobre quadros renderizados durante o movimento, em intervalos de pelo menos meio segundo. Anote travamentos, falhas de carregamento ou mensagens gráficas. Essas medidas ficam no navegador.

Confira se o navegador oferece um contexto WebGL 2. Nem todos os renderizadores ou drivers são necessariamente suportados. O mapa usa um pixel de renderização por pixel CSS para limitar a carga gráfica em telas de alta densidade. O resultado depende do navegador, driver e GPU. Para identificar o renderizador em uso na Intel HD Graphics 4000, consulte o diagnóstico. O carregamento de blocos fora do cache depende da conexão.

Testes em outros navegadores e distribuições Linux são bem-vindos. Registre o ambiente e os resultados reais na [issue #5](https://github.com/kayo-willian/where-the-waters-meet/issues/5). Remova informações sensíveis de registros e capturas. Consulte a [política de segurança](SEGURANCA.md) e as [informações de privacidade](PRIVACIDADE.md).

## Solução de problemas

Se o mapa não iniciar, confira o suporte a WebGL 2 do navegador e o driver gráfico. Se os blocos não carregarem, verifique a conexão e o provedor cartográfico. Para erros de instalação, confira a versão do Node.js e utilize `npm ci` com o arquivo de dependências versionado. Não desative a segurança do navegador nem a verificação TLS para contornar falhas de conexão.
