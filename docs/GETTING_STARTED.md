# Getting started

[Português (Brasil)](pt-BR/PRIMEIROS_PASSOS.md) · [Project overview](../README.md)

## Requirements

The application runs in a browser. The Linux distribution is not a dependency of the project. Ubuntu, Debian, Fedora, Arch Linux and other distributions can be used for testing provided the required software and graphics support are available. Physical testing has been performed on Ubuntu with Firefox; other environments have not been certified.

- Git, Node.js 24 LTS and npm.
- A current browser with WebGL 2 support (required by MapLibre GL JS 6).
- Internet access for installing dependencies and requesting OpenStreetMap tiles.

Install Git and Node.js using the documentation or package manager of your distribution. Check that the installed Node.js version meets the requirement.

```sh
git --version
node --version
npm --version
git clone https://github.com/kayo-willian/where-the-waters-meet.git
cd where-the-waters-meet
npm ci
npm run dev
```

Open the address printed by Vite, usually http://localhost:5173. No account, API key or backend is required for the current map.

## Development commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run typecheck` | Check TypeScript |
| `npm test` | Run automated tests |
| `npm run build` | Generate the production build in dist/ |
| `npm run preview` | Preview the production build locally |

## Optional research layers

A clean clone can run without research files. The layer panel exposes the basemap and experimental 3D terrain; enabling terrain requires internet access. Local hydrography and satellite scenes require separately prepared assets. See [data sources](DATA_SOURCES.md) for provenance and distribution restrictions.

For development, keep the following paths outside Git:

```text
data/local/
  santarem-water-surfaces.geojson
  tiles/
    sources.json
    sentinel-2026-11-08/{z}/{x}/{y}.png
    cbers-2026-09-26/{z}/{x}/{y}.png
```

Use `npm run dev -- --host 127.0.0.1`. The optional tile manifest is a JSON array with entries containing `id`, `minzoom`, `maxzoom` and `bounds` (west, south, east, north in degrees). Supported IDs and zooms are `sentinel-2026-11-08` (10–14) and `cbers-2026-09-26` (12–16).

To test the production bundle with assets you already have permission to use locally, run:

```sh
npm run build
mkdir -p dist/data/local
cp -a data/local/. dist/data/local/
npm run preview -- --host 127.0.0.1
```

Open the address printed by Vite with `?local-data=1` appended. Without the query option the production preview uses the basemap and optional terrain only. Never upload a populated research preview directory. Rebuilding clears the previous dist directory.

## Graphics testing in Firefox

The owner tested the local hydrography prototype in Firefox on Ubuntu with an Intel HD Graphics 4000. The displayed frame estimates during map movement ranged from 50 to 64 FPS at a reported 1366 × 377 rendering area, with 21 MultiPolygon features. These are informal observations, not a controlled benchmark or a terrain performance measurement.

1. Open Graphics in `about:support`. Record the Firefox version, window protocol, compositor and WebGL renderers. Check whether Wayland is active.
2. Locate Santarém, the Tapajós and the Amazonas. Open **Graphics diagnostics** to check the context, renderer and resolution. The browser may hide the GPU model.
3. Drag to pan or hold the right mouse button and drag to rotate. With the map focused, use arrow keys to pan, plus and minus to zoom and Shift with a lateral arrow to rotate. Check the coordinates, scale, compass and return control.
4. With diagnostics open, drag continuously for a few seconds. Compare the latest frame estimates at the same window size and zoom. Samples count rendered frames during movement over intervals of at least half a second. Record stalls, tile failures and graphics errors. Diagnostics stay in the browser.

Check that the browser provides a WebGL 2 context. Do not assume that every renderer or driver is supported. One rendering pixel per CSS pixel limits the load on high-density displays. Check the renderer when testing the Intel HD Graphics 4000. Uncached tiles require a connection.

Other browsers and Linux distributions are welcome. Report the actual environment and results in [issue #5](https://github.com/kayo-willian/where-the-waters-meet/issues/5). Sanitize logs and screenshots before sharing. See the [security policy](../SECURITY.md) and [privacy information](PRIVACY.md).

## Troubleshooting

If the map does not initialize, check browser WebGL 2 support and the graphics driver. If tiles fail to load, check network connectivity and the tile provider. For installation errors, verify the Node.js version and use `npm ci` with the committed lockfile. Do not disable browser security or TLS verification to work around connection failures.
