import type { FeatureCollection, Polygon, MultiPolygon } from 'geojson'

export type SatelliteSource = {
  id: 'sentinel-2026-11-08' | 'cbers-2026-09-26'
  minzoom: number
  maxzoom: number
  bounds: [number, number, number, number]
}

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function localDataEnabled(host: string, development: boolean, search: string): boolean {
  return ['localhost', '127.0.0.1', '[::1]'].includes(host) &&
    (development || new URLSearchParams(search).get('local-data') === '1')
}

function position(value: unknown): value is number[] {
  return Array.isArray(value) && value.length >= 2 &&
    value.every(n => typeof n === 'number' && Number.isFinite(n)) &&
    Math.abs(value[0]) <= 180 && Math.abs(value[1]) <= 90
}

function ring(value: unknown): boolean {
  if (!Array.isArray(value) || value.length < 4 || !value.every(position)) return false
  const first = value[0]
  const last = value[value.length - 1]
  return first.length === last.length && first.every((n, i) => n === last[i])
}

function polygon(value: unknown): boolean {
  return Array.isArray(value) && value.length > 0 && value.every(ring)
}

function waterGeometry(value: unknown): boolean {
  if (!record(value)) return false
  if (value.type === 'Polygon') return polygon(value.coordinates)
  return value.type === 'MultiPolygon' && Array.isArray(value.coordinates) &&
    value.coordinates.length > 0 && value.coordinates.every(polygon)
}

// Structural validation only; topological validity is checked in QGIS.
export function isWaterCollection(value: unknown): value is FeatureCollection<Polygon | MultiPolygon> {
  return record(value) && value.type === 'FeatureCollection' &&
    Array.isArray(value.features) && value.features.length > 0 &&
    value.features.every(feature => record(feature) && feature.type === 'Feature' &&
      waterGeometry(feature.geometry) &&
      record(feature.properties) &&
      (typeof feature.properties.nmoriginal === 'string' || feature.properties.nmoriginal === null))
}

export function parseSatelliteSources(value: unknown): SatelliteSource[] {
  if (!Array.isArray(value)) throw new Error('Invalid satellite metadata')
  const seen = new Set<string>()
  return value.map((item): SatelliteSource => {
    if (!record(item) || (item.id !== 'sentinel-2026-11-08' && item.id !== 'cbers-2026-09-26')) {
      throw new Error('Unknown satellite source')
    }
    const expected = item.id === 'sentinel-2026-11-08' ? [10, 14] : [12, 16]
    const b = item.bounds
    if (seen.has(item.id) || item.minzoom !== expected[0] || item.maxzoom !== expected[1] ||
        !Array.isArray(b) || b.length !== 4 || !b.every(n => typeof n === 'number' && Number.isFinite(n)) ||
        b[0] < -180 || b[2] > 180 || b[1] < -85.051129 || b[3] > 85.051129 ||
        b[0] >= b[2] || b[1] >= b[3]) {
      throw new Error('Invalid satellite bounds or zoom')
    }
    seen.add(item.id)
    return { id: item.id, minzoom: expected[0], maxzoom: expected[1], bounds: [b[0], b[1], b[2], b[3]] }
  })
}
