import silhouetteCaiman from '../assets/images/silhouette-caiman.png'
import silhouetteDoedicurus from '../assets/images/silhouette-doedicurus.png'
import silhouetteMegatherium from '../assets/images/silhouette-megatherium.png'
import silhouetteSmilodon from '../assets/images/silhouette-smilodon.png'
import silhouetteTerrorBird from '../assets/images/silhouette-terror-bird.png'
import silhouetteTitanoboa from '../assets/images/silhouette-titanoboa.png'

// Colored art shown once a creature has been seen. Drop a file named
// `revealed-<image>.png` in src/assets/images (e.g. revealed-smilodon.png,
// same 500×500 framing as the silhouette) and the panel picks it up.
// Until then the card shows a placeholder made from the silhouette.
const revealedImages = import.meta.glob('../assets/images/revealed-*.png', {
  eager: true,
  import: 'default',
})

function revealed(image) {
  return revealedImages[`../assets/images/revealed-${image}.png`] ?? null
}

/**
 * Curiosity points on the 3D model, in the order the "next" arrow follows.
 * `at` is [x, y, z] as a fraction of the model's half-size on each axis
 * (-1 to 1), in the model's own orientation: tune per creature so each point
 * sits on the right body part.
 */
const DEFAULT_CURIOSITY_POINTS = [
  { id: 'head', at: [-0.8, 0, 0] },
  { id: 'body', at: [0, 0.7, 0] },
  { id: 'tail', at: [0.8, 0, 0] },
]

/**
 * Creatures in panel order (left to right, top to bottom), which is also the
 * unlock order. Names live in the i18n files under `creatures.<id>`.
 * `modelUrl` is null until the creature's 3D model arrives.
 */
export const CREATURES = [
  { id: 'smilodon', silhouette: silhouetteSmilodon, revealed: revealed('smilodon'), modelUrl: null },
  { id: 'doedicurus', silhouette: silhouetteDoedicurus, revealed: revealed('doedicurus'), modelUrl: null },
  { id: 'caiman', silhouette: silhouetteCaiman, revealed: revealed('caiman'), modelUrl: null },
  { id: 'terrorBird', silhouette: silhouetteTerrorBird, revealed: revealed('terror-bird'), modelUrl: null },
  {
    id: 'megatherium',
    silhouette: silhouetteMegatherium,
    revealed: revealed('megatherium'),
    modelUrl: '/models/megatherium.glb',
    curiosityPoints: [
      { id: 'head', at: [-0.5, 0.28, 0] },
      { id: 'body', at: [0, 0.6, 0] },
      { id: 'tail', at: [0.62, 0.12, 0] },
    ],
  },
  { id: 'titanoboa', silhouette: silhouetteTitanoboa, revealed: revealed('titanoboa'), modelUrl: null },
]

export function getCuriosityPoints(creature) {
  return creature.curiosityPoints ?? DEFAULT_CURIOSITY_POINTS
}

export function getCreature(id) {
  return CREATURES.find((creature) => creature.id === id) ?? null
}

/** 'seen', 'available' (the next one to discover) or 'locked'. */
export function getCreatureStatus(index, seenCount) {
  if (index < seenCount) return 'seen'
  if (index === seenCount) return 'available'
  return 'locked'
}
