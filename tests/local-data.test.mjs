import assert from 'node:assert/strict'
import test from 'node:test'
import { isWaterCollection, localDataEnabled, parseSatelliteSources } from '../src/local-data.ts'

const bounds = [-54.85, -2.55, -54.55, -2.30]
const sentinel = { id: 'sentinel-2026-11-08', minzoom: 10, maxzoom: 14, bounds }
const cbers = { id: 'cbers-2026-09-26', minzoom: 12, maxzoom: 16, bounds }

// Synthetic geometry only; no third-party datasets are included.
const ring = [[-54.8, -2.4], [-54.7, -2.4], [-54.7, -2.5], [-54.8, -2.4]]
const feature = {
  type: 'Feature',
  properties: { nmoriginal: 'Synthetic test' },
  geometry: { type: 'MultiPolygon', coordinates: [[ring]] }
}
const collection = { type: 'FeatureCollection', features: [feature] }

test('local datasets require loopback and explicit opt-in outside development', () => {
  assert.equal(localDataEnabled('localhost', true, ''), true)
  assert.equal(localDataEnabled('127.0.0.1', false, '?local-data=1'), true)
  assert.equal(localDataEnabled('[::1]', false, '?local-data=1'), true)
  assert.equal(localDataEnabled('localhost', false, ''), false)
  assert.equal(localDataEnabled('example.org', true, '?local-data=1'), false)
})

test('recognizes structurally valid water polygons and multipolygons', () => {
  assert.ok(isWaterCollection(collection))
  assert.ok(isWaterCollection({ ...collection, features: [
    { ...feature, geometry: { type: 'Polygon', coordinates: [ring] } }
  ] }))
})

test('rejects absent, empty or malformed water data', () => {
  for (const value of [null, {}, { ...collection, features: [] },
    { ...collection, features: [{ ...feature, geometry: { type: 'Point', coordinates: [0, 0] } }] },
    { ...collection, features: [{ ...feature, geometry: { type: 'Polygon', coordinates: [[...ring.slice(0, 3), [0, 0]]] } }] }]) {
    assert.equal(isWaterCollection(value), false)
  }
})

test('accepts the two known satellite scenes and their zoom ranges', () => {
  assert.deepEqual(parseSatelliteSources([sentinel, cbers]), [sentinel, cbers])
})

test('rejects unknown and duplicate satellite identifiers', () => {
  assert.throws(() => parseSatelliteSources([{ ...sentinel, id: '../private' }]))
  assert.throws(() => parseSatelliteSources([sentinel, sentinel]))
})

test('rejects invalid zoom ranges and geographic bounds', () => {
  for (const item of [
    { ...sentinel, maxzoom: 18 },
    { ...sentinel, bounds: [0, 0, -1, 1] },
    { ...sentinel, bounds: [0, -90, 1, 1] },
    { ...sentinel, bounds: [0, 0, Infinity, 1] },
    { ...sentinel, bounds: [0, 0, 1] }
  ]) assert.throws(() => parseSatelliteSources([item]))
  assert.throws(() => parseSatelliteSources({}))
})
