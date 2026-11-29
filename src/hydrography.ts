import { isWaterCollection } from './local-data'
import { addExperimentalTerrain } from './terrain'
import { addLocalSatellite } from './satellite'
import type { Map } from 'maplibre-gl'

const waterBodies = [
  { name: 'Rio Tapajós', color: '#168AAD' },
  { name: 'Rio Amazonas', color: '#A67C52' },
  { name: 'Rio Ituqui', color: '#598392' },
  { name: 'Lago Pacoval', color: '#76A5AF' },
]

const unknownColor = '#9CA3AF'

export async function addLocalHydrography(map: Map, language: string, local: boolean): Promise<void> {
  const pt = language === 'pt-BR'

  const panel = document.createElement('details')
  panel.className = 'maplibregl-ctrl hydrography-control'
  panel.open = true

  const summary = document.createElement('summary')
  summary.textContent = pt ? 'Camadas' : 'Layers'
  panel.appendChild(summary)

  const selected = waterBodies.map(() => true)
  let showUnknown = true

  function updateFilter() {
    map.setFilter('water-surfaces-fill', [
      'match',
      ['get', 'nmoriginal'],
      'Rio Tapajós', selected[0],
      'Rio Amazonas', selected[1],
      'Rio Ituqui', selected[2],
      'Lago Pacoval', selected[3],
      showUnknown
    ])
  }

  function checkbox(
    name: string,
    color: string,
    onChange: (checked: boolean) => void
  ) {
    const label = document.createElement('label')
    const input = document.createElement('input')
    const swatch = document.createElement('span')

    input.type = 'checkbox'
    input.checked = true
    swatch.className = 'layer-swatch'
    swatch.style.backgroundColor = color

    input.addEventListener('change', () => {
      onChange(input.checked)
    })

    label.append(input, swatch, document.createTextNode(name))
    panel.appendChild(label)
  }

  checkbox('OpenStreetMap', '#DCE4DF', checked => {
    map.setLayoutProperty(
      'cartography',
      'visibility',
      checked ? 'visible' : 'none'
    )
  })

  addExperimentalTerrain(map, panel, language)

  map.addControl({
    onAdd: () => panel,
    onRemove: () => panel.remove()
  }, 'top-left')

  if (!local) return

  const note = document.createElement('small')
  try {
    const response = await fetch('/data/local/santarem-water-surfaces.geojson')
    if (!response.ok) throw new Error('Local hydrography unavailable')
    const data: unknown = await response.json()
    if (!isWaterCollection(data)) throw new Error('Invalid water collection')

    map.addSource('water-surfaces', {
      type: 'geojson',
      data: data,
      attribution: pt
        ? 'ANA / IBAMA (revisão da base de 2019)'
        : 'ANA / IBAMA (2019 dataset revision)',
    })
  
    map.addLayer({
      id: 'water-surfaces-fill',
      type: 'fill',
      source: 'water-surfaces',
      paint: {
        'fill-color': [
          'match',
          ['get', 'nmoriginal'],
          'Rio Tapajós', '#168AAD',
          'Rio Amazonas', '#A67C52',
          'Rio Ituqui', '#598392',
          'Lago Pacoval', '#76A5AF',
          unknownColor
        ],
        'fill-opacity': 0.85
      }
    })

    waterBodies.forEach((body, index) => {
      checkbox(body.name, body.color, checked => {
        selected[index] = checked
        updateFilter()
      })
    })
  
    checkbox(
      pt ? 'Sem identificação' : 'Unidentified water bodies',
      unknownColor,
      checked => {
        showUnknown = checked
        updateFilter()
      }
    )
    note.textContent = pt ? 'Hidrografia experimental · ANA 2019' : 'Experimental hydrography · ANA 2019'
  } catch {
    note.textContent = pt ? 'Hidrografia local indisponível' : 'Local hydrography unavailable'
  }

  panel.appendChild(note)
  await addLocalSatellite(map, panel, language)
}
