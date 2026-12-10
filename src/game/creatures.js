import silhouetteCaiman from '../assets/images/silhouette-caiman.png'
import silhouetteDoedicurus from '../assets/images/silhouette-doedicurus.png'
import silhouetteMegatherium from '../assets/images/silhouette-megatherium.png'
import silhouetteSmilodon from '../assets/images/silhouette-smilodon.png'
import silhouetteTerrorBird from '../assets/images/silhouette-terror-bird.png'
import silhouetteTitanoboa from '../assets/images/silhouette-titanoboa.png'

/**
 * Creatures in panel order (left to right, top to bottom), which is also the
 * unlock order. Names live in the i18n files under `creatures.<id>`.
 * `modelUrl` is null until the creature's 3D model arrives.
 */
export const CREATURES = [
  { id: 'smilodon', silhouette: silhouetteSmilodon, modelUrl: null },
  { id: 'doedicurus', silhouette: silhouetteDoedicurus, modelUrl: null },
  { id: 'caiman', silhouette: silhouetteCaiman, modelUrl: null },
  { id: 'terrorBird', silhouette: silhouetteTerrorBird, modelUrl: null },
  { id: 'megatherium', silhouette: silhouetteMegatherium, modelUrl: '/models/megatherium.glb' },
  { id: 'titanoboa', silhouette: silhouetteTitanoboa, modelUrl: null },
]

export function getCreature(id) {
  return CREATURES.find((creature) => creature.id === id) ?? null
}

/** 'seen', 'available' (the next one to discover) or 'locked'. */
export function getCreatureStatus(index, seenCount) {
  if (index < seenCount) return 'seen'
  if (index === seenCount) return 'available'
  return 'locked'
}
