import type { Map } from 'maplibre-gl'

export function addExperimentalTerrain(
  map: Map,
  panel: HTMLElement,
  language: string
): void {
  const pt = language === 'pt-BR'

  const button = document.createElement('button')
  button.className = 'terrain-toggle'
  button.type = 'button'
  button.textContent = pt ? 'Ativar terreno 3D' : 'Enable 3D terrain'
  button.setAttribute('aria-pressed', 'false')

  let enabled = false

  button.addEventListener('click', () => {
    if (!enabled) {
      if (!map.getSource('terrain-dem')) {
        map.addSource('terrain-dem', {
          type: 'raster-dem',
          tiles: [
            'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'
          ],
          tileSize: 256,
          maxzoom: 14,
          encoding: 'terrarium',
          attribution: 'Mapzen / AWS Terrain Tiles · <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Elevation sources</a>'
        })
      }

      map.setTerrain({
        source: 'terrain-dem',
        exaggeration: 1
      })

      map.easeTo({
        pitch: 55,
        duration: 700
      })
    } else {
      map.setTerrain(null)
      map.easeTo({
        pitch: 0,
        bearing: 0,
        duration: 700
      })
    }

    enabled = !enabled
    button.setAttribute('aria-pressed', String(enabled))

    button.textContent = enabled
      ? (pt ? 'Voltar ao mapa 2D' : 'Return to 2D map')
      : (pt ? 'Ativar terreno 3D' : 'Enable 3D terrain')
  })

  panel.appendChild(button)
}
