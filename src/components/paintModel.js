import { BufferAttribute, Color, Matrix3, MeshStandardMaterial, Vector3 } from 'three'

function smoothstep(edge0, edge1, x) {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1)
  return t * t * (3 - 2 * t)
}

// Cheap deterministic noise in [-1, 1] from a position: blotches of two sizes.
function noise(x, y, z) {
  const big = Math.sin(x * 5.1 + z * 3.7) * Math.sin(z * 4.3 - y * 6.1 + x * 1.3)
  const small = Math.sin(x * 23.7 + z * 17.3 + y * 5.1) * Math.sin(z * 29.1 - y * 13.9)
  return big * 0.6 + small * 0.4
}

/**
 * Splits a mesh into its separate pieces (vertices joined by triangles).
 * Vertices at the same position are welded first, so UV/normal seams do not
 * break a piece apart. Returns one piece id per vertex.
 */
function findPieces(geometry) {
  const positions = geometry.attributes.position
  const count = positions.count
  const weld = new Int32Array(count)
  const seen = new Map()
  for (let i = 0; i < count; i++) {
    const key = `${positions.getX(i).toFixed(5)},${positions.getY(i).toFixed(5)},${positions.getZ(i).toFixed(5)}`
    if (!seen.has(key)) seen.set(key, i)
    weld[i] = seen.get(key)
  }
  const parent = Int32Array.from({ length: count }, (_, i) => i)
  const find = (a) => {
    while (parent[a] !== a) {
      parent[a] = parent[parent[a]]
      a = parent[a]
    }
    return a
  }
  const index = geometry.index.array
  for (let t = 0; t < index.length; t += 3) {
    const a = find(weld[index[t]])
    parent[find(weld[index[t + 1]])] = a
    parent[find(weld[index[t + 2]])] = a
  }
  return Int32Array.from({ length: count }, (_, i) => find(weld[i]))
}

/**
 * Sorts the pieces of a sculpted creature: the biggest is the skin, round
 * pieces are eyes, the biggest of the rest (if clearly bigger) is the tongue,
 * and the other small pieces are teeth.
 */
function classifyPieces(pieceOf, worldPositions) {
  const pieces = new Map()
  for (let i = 0; i < pieceOf.length; i++) {
    let piece = pieces.get(pieceOf[i])
    if (!piece) {
      piece = { count: 0, min: new Vector3(Infinity, Infinity, Infinity), max: new Vector3(-Infinity, -Infinity, -Infinity), center: new Vector3() }
      pieces.set(pieceOf[i], piece)
    }
    const p = worldPositions[i]
    piece.count++
    piece.min.min(p)
    piece.max.max(p)
    piece.center.add(p)
  }
  const list = [...pieces.values()].sort((a, b) => b.count - a.count)
  list.forEach((piece) => piece.center.divideScalar(piece.count))
  list[0].part = 'skin'
  const rest = list.slice(1)
  for (const piece of rest) {
    const size = piece.max.clone().sub(piece.min)
    const round = Math.max(size.x, size.y, size.z) / Math.min(size.x, size.y, size.z) < 1.3
    piece.part = round ? 'eye' : 'tooth'
  }
  const teeth = rest.filter((piece) => piece.part === 'tooth')
  if (teeth.length > 1 && teeth[0].count > teeth[1].count * 3) teeth[0].part = 'tongue'
  return pieces
}

/**
 * Paints an untextured model in code, with vertex colors:
 * - skin: `top` on the back, `belly` only where the surface faces down
 *   (belly, under the jaw and tail), lighter `flank` blotches on the sides;
 * - `eye` (with a dark slit pupil), `teeth` and `tongue`, if the model has
 *   those as separate pieces; they get a wet, shiny material.
 * Runs once per loaded scene, with the scene in its own frame (y up).
 */
export function paintModel(scene, paint) {
  if (scene.userData.painted) return
  scene.updateMatrixWorld(true)
  const colors = {
    top: new Color(paint.top),
    flank: new Color(paint.flank ?? paint.top),
    belly: new Color(paint.belly),
    eye: new Color(paint.eye ?? paint.top),
    pupil: new Color('#120a06'),
    teeth: new Color(paint.teeth ?? paint.belly),
    tongue: new Color(paint.tongue ?? paint.belly),
  }
  const skin = new MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0 })
  const wet = new MeshStandardMaterial({ vertexColors: true, roughness: 0.2, metalness: 0 })

  scene.traverse((object) => {
    if (!object.isMesh) return
    const geometry = object.geometry
    const positions = geometry.attributes.position
    const normals = geometry.attributes.normal
    const normalMatrix = new Matrix3().getNormalMatrix(object.matrixWorld)
    const world = Array.from({ length: positions.count }, (_, i) =>
      new Vector3().fromBufferAttribute(positions, i).applyMatrix4(object.matrixWorld),
    )
    const pieceOf = findPieces(geometry)
    const pieces = classifyPieces(pieceOf, world)

    // Each eye looks toward its exposed side: the eye vertices that sit outside
    // the skin (in front of the nearest skin vertex, along its normal).
    const worldNormal = (i) => new Vector3().fromBufferAttribute(normals, i).applyMatrix3(normalMatrix).normalize()
    for (const piece of pieces.values()) {
      if (piece.part !== 'eye') continue
      const reach = piece.max.distanceTo(piece.min) * 1.5
      const socket = []
      world.forEach((p, i) => {
        if (pieces.get(pieceOf[i]).part === 'skin' && p.distanceTo(piece.center) < reach) socket.push(i)
      })
      piece.look = new Vector3()
      world.forEach((p, i) => {
        if (pieces.get(pieceOf[i]) !== piece || socket.length === 0) return
        const nearest = socket.reduce((best, s) => (world[s].distanceTo(p) < world[best].distanceTo(p) ? s : best))
        const outside = p.clone().sub(world[nearest]).dot(worldNormal(nearest)) > 0
        if (outside) piece.look.add(p.clone().sub(piece.center).normalize())
      })
      if (piece.look.lengthSq() === 0) piece.look.set(0, 1, 0)
      piece.look.normalize()
      piece.across = new Vector3(0, 1, 0).cross(piece.look).normalize()
    }

    const out = new Float32Array(positions.count * 3)
    const normal = new Vector3()
    const color = new Color()
    for (let i = 0; i < positions.count; i++) {
      const p = world[i]
      const piece = pieces.get(pieceOf[i])
      if (piece.part === 'skin') {
        normal.fromBufferAttribute(normals, i).applyMatrix3(normalMatrix).normalize()
        const blotch = noise(p.x, p.y, p.z)
        color.copy(colors.top)
        // Sides: lighter olive blotches, like the scales in the reference art.
        color.lerp(colors.flank, smoothstep(0.1, 0.8, blotch) * (1 - Math.abs(normal.y)) * 0.8)
        // Back: a little darker along the spine.
        color.multiplyScalar(1 - smoothstep(0.5, 0.95, normal.y) * 0.25)
        color.lerp(colors.belly, smoothstep(-0.25, -0.65, normal.y))
        color.multiplyScalar(0.94 + blotch * 0.08)
      } else if (piece.part === 'eye') {
        // A soft vertical slit pupil where the eye faces out.
        const direction = p.clone().sub(piece.center).normalize()
        const pupil =
          smoothstep(0.35, 0.75, direction.dot(piece.look)) *
          (1 - smoothstep(0.25, 0.55, Math.abs(direction.dot(piece.across))))
        color.copy(colors.eye).lerp(colors.pupil, pupil)
      } else {
        color.copy(piece.part === 'tongue' ? colors.tongue : colors.teeth)
      }
      color.toArray(out, i * 3)
    }
    geometry.setAttribute('color', new BufferAttribute(out, 3))

    // Two materials: skin triangles first, then the wet parts.
    const index = geometry.index.array
    const skinTris = []
    const wetTris = []
    for (let t = 0; t < index.length; t += 3) {
      const target = pieces.get(pieceOf[index[t]]).part === 'skin' ? skinTris : wetTris
      target.push(index[t], index[t + 1], index[t + 2])
    }
    geometry.setIndex([...skinTris, ...wetTris])
    geometry.clearGroups()
    geometry.addGroup(0, skinTris.length, 0)
    geometry.addGroup(skinTris.length, wetTris.length, 1)
    object.material = [skin, wet]
  })
  scene.userData.painted = true
}
