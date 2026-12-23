import * as THREE from 'three'
import { mergeGeometries, toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js'

// The sculpture is a sphere cut into flat plates. Every plate has a wedge
// removed, and each wedge is turned a little further than the last, so the
// openings line up into a spiral that shows the core.
const RADIUS = 1.5
const COUNT = 9
const HEIGHT = 0.286
const GAP = 0.034
const BEVEL = 0.02
const ARC = Math.PI * 2 * 0.76
const TWIST = 0.36

const sphereRadius = (y) => Math.sqrt(Math.max(RADIUS * RADIUS - y * y, 0.04))

function profile(y) {
  const half = HEIGHT / 2
  const top = sphereRadius(y + half)
  const bottom = sphereRadius(y - half)
  const inner = Math.min(0.66, Math.min(top, bottom) * 0.5)
  const points = [
    [inner, -half + BEVEL],
    [inner + BEVEL, -half],
    [bottom - BEVEL, -half],
  ]
  for (let i = 0; i <= 5; i++) {
    const t = -half + BEVEL + ((HEIGHT - BEVEL * 2) * i) / 5
    points.push([sphereRadius(y + t), t])
  }
  points.push([top - BEVEL, half], [inner + BEVEL, half], [inner, half - BEVEL])
  return points.map(([x, py]) => new THREE.Vector2(x, py))
}

// Direction of the brushed grain: around the axis on turned faces, outward on the cut ends.
// Setting it per vertex keeps the highlight smooth.
function addGrain(geometry, radial) {
  const { array, count } = geometry.attributes.position
  const tangents = new Float32Array(count * 4)
  for (let i = 0; i < count; i++) {
    const x = array[i * 3]
    const z = array[i * 3 + 2]
    const r = Math.hypot(x, z) || 1
    tangents.set(radial ? [x / r, 0, z / r, 1] : [z / r, 0, -x / r, 1], i * 4)
  }
  geometry.setAttribute('tangent', new THREE.BufferAttribute(tangents, 4))
  return geometry
}

function cap(points, phi) {
  const geometry = new THREE.ShapeGeometry(new THREE.Shape(points)).toNonIndexed()
  geometry.rotateY(phi - Math.PI / 2)
  return geometry
}

export function createPlates(segments) {
  return Array.from({ length: COUNT }, (_, i) => {
    const step = i - (COUNT - 1) / 2
    const y = step * (HEIGHT + GAP)
    const points = profile(y)
    const body = toCreasedNormals(new THREE.LatheGeometry([...points, points[0]], segments, 0, ARC), 0.45)
    const geometry = mergeGeometries([addGrain(body, false), addGrain(cap(points, 0), true), addGrain(cap(points, ARC), true)])
    return { geometry, step, y, twist: i * TWIST }
  })
}
