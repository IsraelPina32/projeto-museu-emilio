import silhouettePurussaurus from '../assets/images/silhouette-purussaurus.png'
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
 * `modelUrl` is null until the creature's 3D model arrives. Optional:
 * `modelRotation` ([x, y, z] radians) for models exported lying down or
 * facing away, and `modelPoseTime` (seconds) to freeze an animated model in
 * a pose from its animation. `modelPaint` ({ top, belly }) colors a model
 * that has no texture, and `modelBrightness` multiplies the scene lights for
 * a model that looks too dark. `modelCredit` is shown on the creature screen:
 * Creative Commons licenses require crediting the author. Original files
 * live outside the repo (~/projects/models-originals); the .glb files here
 * were compressed with gltf-transform (meshopt + webp).
 */
export const CREATURES = [
  {
    id: 'smilodon',
    silhouette: silhouetteSmilodon,
    revealed: revealed('smilodon'),
    modelUrl: '/models/smilodon.glb',
    modelRotation: [0, -Math.PI / 2, 0],
    modelPoseTime: 0,
    // https://sketchfab.com/3d-models/ice-age-big-cat-2887bc87fbba4118905a49924a2cb0b9
    modelCredit: '"Ice Age Big Cat", kenchoo (Sketchfab) - CC BY-NC-SA 4.0',
    curiosityPoints: [
      { id: 'head', at: [-0.75, 0.62, 0] },
      { id: 'body', at: [0.05, 0.45, 0] },
      { id: 'tail', at: [0.86, 0.32, 0] },
    ],
  },
  {
    id: 'doedicurus',
    silhouette: silhouetteDoedicurus,
    revealed: revealed('doedicurus'),
    modelUrl: '/models/doedicurus.glb',
    modelRotation: [0, -Math.PI / 2, 0],
    // Its texture is dark: brighter lights on its screen only.
    modelBrightness: 2.2,
    curiosityPoints: [
      { id: 'head', at: [-0.82, -0.15, 0] },
      { id: 'body', at: [-0.45, 0.45, 0] },
      { id: 'tail', at: [0.82, -0.45, 0] },
    ],
    // Origin uncertain (looks like a re-upload of "Dino Raul" models): replace
    // with a model from the museum if one arrives.
    // https://sketchfab.com/3d-models/dinorauls-doedicurus-85a2cd9874534d63be6fe6c04ad3df4a
    modelCredit: '"Dinoraul\'s Doedicurus", SammyTheCitipati (Sketchfab) - CC BY 4.0',
  },
  {
    id: 'purussaurus',
    silhouette: silhouettePurussaurus,
    revealed: revealed('purussaurus'),
    modelUrl: '/models/purussaurus.glb',
    modelRotation: [0, -Math.PI / 2, 0],
    curiosityPoints: [
      // On the skin: the body curves in depth, so head and tail are off z = 0.
      { id: 'head', at: [-0.86, 0.8, 0.84] },
      { id: 'body', at: [-0.2, 0.59, -0.13] },
      { id: 'tail', at: [0.5, -0.28, -0.67] },
    ],
    // The model has no texture, so it is painted in code.
    // Colors taken from a Purussaurus reference illustration chosen by the owner.
    modelPaint: {
      top: '#3f4429',
      flank: '#7a7548',
      belly: '#cfc6a6',
      eye: '#c4161c',
      teeth: '#f3eedc',
      tongue: '#b5524f',
    },
    // Origin uncertain (same author made a version from a game model):
    // replace with a model from the museum if one arrives.
    // https://sketchfab.com/3d-models/purussaurus-need-texture-73344fc577774be6b8f6ee8d6dcd951c
    modelCredit: '"Purussaurus (need texture)", Wenac (Sketchfab) - CC BY 4.0',
  },
  {
    id: 'terrorBird',
    silhouette: silhouetteTerrorBird,
    revealed: revealed('terror-bird'),
    modelUrl: '/models/terror_bird.glb',
    modelRotation: [0, Math.PI / 2, 0],
    // https://sketchfab.com/3d-models/patagornis-marshi-terror-bird-31a09128a2114480b62feeef92a9fba0
    modelCredit: '"Patagornis marshi", Museo [UV] Historia Natural / Julio Pitarch Reig (Sketchfab) - CC BY 4.0',
    curiosityPoints: [
      { id: 'head', at: [-0.72, 0.72, 0] },
      { id: 'body', at: [0.45, 0.62, 0] },
      { id: 'tail', at: [0.9, 0.12, 0] },
    ],
  },
  {
    id: 'megatherium',
    silhouette: silhouetteMegatherium,
    revealed: revealed('megatherium'),
    modelUrl: '/models/megatherium.glb',
    curiosityPoints: [
      { id: 'head', at: [-0.85, 0.4, 0] },
      { id: 'body', at: [0, 0.6, 0] },
      { id: 'tail', at: [0.62, 0.12, 0] },
    ],
  },
  {
    id: 'titanoboa',
    silhouette: silhouetteTitanoboa,
    revealed: revealed('titanoboa'),
    modelUrl: '/models/titanoboa.glb',
    // Tilted toward the camera: the snake slithers flat on the ground, so a
    // side view would show a straight line.
    modelRotation: [0.9, 0, 0],
    modelPoseTime: 1,
    // https://sketchfab.com/3d-models/snake-titanoboa-by-dino-raul-ce8d56f440ea4259b3e328eb9a1a90ca
    modelCredit: '"Snake Titanoboa by Dino Raul", Raul Lunia / kenchoo (Sketchfab) - CC BY-NC 4.0',
    curiosityPoints: [
      { id: 'head', at: [-0.9, -0.1, 0] },
      { id: 'body', at: [-0.05, 0.5, 0] },
      { id: 'tail', at: [0.85, 0.05, 0] },
    ],
  },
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
