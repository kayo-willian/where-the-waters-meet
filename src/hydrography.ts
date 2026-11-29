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

export function addLocalHydrography(map: Map, language: string): void {
  const pt = language === 'pt-BR'

  map.addSource('water-surfaces', {
    type: 'geojson',
    data: '/data/local/santarem-water-surfaces.geojson',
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

  const note = document.createElement('small')
  note.textContent = pt
    ? 'Hidrografia experimental · ANA 2019'
    : 'Experimental hydrography · ANA 2019'

  void addLocalSatellite(map, panel, language)

  addExperimentalTerrain(map, panel, language)

  panel.appendChild(note)

  map.addControl({
    onAdd: () => panel,
    onRemove: () => panel.remove()
  }, 'top-left')
}
