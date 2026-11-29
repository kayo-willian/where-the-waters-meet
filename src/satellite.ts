import type { Map } from 'maplibre-gl'

import { parseSatelliteSources } from './local-data'

export async function addLocalSatellite(
  map: Map,
  panel: HTMLElement,
  language: string
): Promise<void> {
  const pt = language === 'pt-BR'

  const label = document.createElement('label')
  label.className = 'satellite-selector'

  const title = document.createElement('span')
  title.textContent = pt ? 'Imagem de satélite' : 'Satellite imagery'

  const select = document.createElement('select')
  select.disabled = true

  select.add(new Option(pt ? 'Nenhuma' : 'None', 'none'))

  label.append(title, select)
  panel.appendChild(label)

  try {
    const response = await fetch('/data/local/tiles/sources.json')

    if (!response.ok) {
      throw new Error('Satellite metadata unavailable')
    }

    const sources = parseSatelliteSources(await response.json())
    if (sources.length === 0) throw new Error('No satellite sources')

    for (const source of sources) {
      const sentinel = source.id.startsWith('sentinel')

      map.addSource(source.id, {
        type: 'raster',
        tiles: [
          `/data/local/tiles/${source.id}/{z}/{x}/{y}.png`
        ],
        tileSize: 256,
        minzoom: source.minzoom,
        maxzoom: source.maxzoom,
        bounds: source.bounds,
        attribution: sentinel
          ? 'Contains modified Copernicus Sentinel data 2026, Earth Search'
          : 'CBERS-4A / INPE (2026)',
      })

      map.addLayer({
        id: source.id,
        type: 'raster',
        source: source.id,
        layout: {
          visibility: 'none',
        },
        paint: {
          'raster-fade-duration': 0,
        },
      }, map.getLayer('water-surfaces-fill') ? 'water-surfaces-fill' : undefined)

      select.add(new Option(
        sentinel
          ? 'Sentinel-2A · 2026-11-08 · 10 m'
          : 'CBERS-4A · 2026-09-26 · 2 m',
        source.id
      ))
    }

    select.addEventListener('change', () => {
      for (const source of sources) {
        map.setLayoutProperty(
          source.id,
          'visibility',
          select.value === source.id ? 'visible' : 'none'
        )
      }
    })

    select.disabled = false
  } catch {
    select.options[0].textContent = pt
      ? 'Dados indisponíveis'
      : 'Data unavailable'
  }
}
