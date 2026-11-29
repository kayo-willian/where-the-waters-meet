import { localDataEnabled } from './local-data'
import { addLocalHydrography } from './hydrography'
import { text, language, applyLanguage } from './language'
import mapLibreLicense from "../node_modules/maplibre-gl/LICENSE.txt?url"
import { trackDiagnostics } from "./diagnostics"
import { Map, NavigationControl, ScaleControl, setWorkerUrl } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import './style.css'
import { coordinates, mapStyle, initialView } from './cartography'

setWorkerUrl(workerUrl)

applyLanguage()
document.querySelector<HTMLAnchorElement>("#map-license")!.href = mapLibreLicense
const about = document.querySelector<HTMLDialogElement>('#about')!
document.querySelector('#open')!.addEventListener('click', () => about.showModal())
const reset = document.querySelector<HTMLButtonElement>('#reset')!
const status = document.querySelector('#status')!
const notice = document.querySelector<HTMLElement>('#notice')!
document.querySelector('#retry')!.addEventListener('click', () => location.reload())

function reportError(summary: string, message: string) {
  status.textContent = summary
  notice.querySelector('span')!.textContent = message
  notice.hidden = false
}

function initialize() {
  let map: Map
  try {
    map = new Map({
      container: 'map', style: mapStyle(language), ...initialView,
      pixelRatio: 1, maxZoom: 19, maxPitch: 65,
      attributionControl: { compact: false },
      locale: {
        'Map.Title': text('mapTitle'),
        'NavigationControl.ZoomIn': text('zoomIn'),
        'NavigationControl.ZoomOut': text('zoomOut'),
        'NavigationControl.ResetBearing': text('north'),
        'AttributionControl.ToggleAttribution': text('attribution'),
      },
    })
  } catch {
    document.querySelector('#webgl')!.textContent = text('noContext')
    reportError(text('failed'), text('webglError'))
    return
  }

  const local = localDataEnabled(location.hostname, import.meta.env.DEV, location.search)
  map.once('load', () => { void addLocalHydrography(map, language, local) })

  map.addControl(new NavigationControl(), 'top-right')
  map.addControl(new ScaleControl({ unit: 'metric' }), 'bottom-left')
  reset.disabled = false
  reset.addEventListener('click', () => map.jumpTo(initialView))
  function updateCenter() {
    const { lat, lng } = map.getCenter()
    document.querySelector('#center')!.textContent = coordinates(lat, lng, language)
  }
  updateCenter()
  trackDiagnostics(map)
  map.on('move', updateCenter)
  map.on('dataloading', () => {
    if (notice.hidden) status.textContent = text('loadingMap')
  })
  map.on('idle', () => {
    if (notice.hidden) status.textContent = text('loaded')
  })
  map.on('error', () => reportError(text('loadError'), text('networkError')))
  map.on('webglcontextlost', () => reportError(text('lost'), text('interrupted')))
}
initialize()
