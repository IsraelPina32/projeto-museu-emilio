import { useLayoutEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, useGLTF } from '@react-three/drei'
import { Box3, Vector3 } from 'three'

// Largest axis of every model, in scene units.
const MODEL_SIZE = 2
// Starting angle: a three-quarter view with the face toward the player,
// like the Figma creature screen.
const START_ROTATION = -0.3

/**
 * Loads a .glb, centers it, scales its largest axis to MODEL_SIZE and spins
 * it by `rotationRef.current` (radians, set by the screen's drag handler).
 * Curiosity points are pinned to the model, so they follow rotation and zoom.
 */
export default function CreatureModel({ url, rotationRef, points = [], renderPoint }) {
  const { scene } = useGLTF(url)
  const spin = useRef()
  const [halfSize, setHalfSize] = useState(null)

  useLayoutEffect(() => {
    scene.position.set(0, 0, 0)
    scene.scale.setScalar(1)
    scene.rotation.set(0, 0, 0)

    const box = new Box3().setFromObject(scene)
    const size = box.getSize(new Vector3())
    const center = box.getCenter(new Vector3())
    const scaleFactor = MODEL_SIZE / Math.max(size.x, size.y, size.z)

    scene.scale.setScalar(scaleFactor)
    scene.position.copy(center).multiplyScalar(-scaleFactor)
    setHalfSize(size.multiplyScalar(scaleFactor / 2))
  }, [scene])

  useFrame(() => {
    if (spin.current) spin.current.rotation.y = START_ROTATION + rotationRef.current
  })

  return (
    <group ref={spin}>
      <primitive object={scene} />
      {halfSize &&
        points.map((point) => (
          <Html
            key={point.id}
            position={[point.at[0] * halfSize.x, point.at[1] * halfSize.y, point.at[2] * halfSize.z]}
            center
            zIndexRange={[20, 10]}
          >
            {renderPoint(point)}
          </Html>
        ))}
    </group>
  )
}
