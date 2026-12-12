import { useLayoutEffect, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, useGLTF } from '@react-three/drei'
import { AnimationMixer, Box3, Vector3 } from 'three'
import { paintModel } from './paintModel'

// Largest axis of every model, in scene units.
const MODEL_SIZE = 2
// Starting angle: a three-quarter view with the face toward the player,
// like the Figma creature screen.
const START_ROTATION = -0.3

/**
 * Loads a .glb, centers it, scales its largest axis to MODEL_SIZE and spins
 * it by `rotationRef.current` (radians, set by the screen's drag handler).
 * Curiosity points are pinned to the model, so they follow rotation and zoom.
 *
 * `rotation` ([x, y, z] radians) turns a model that was exported lying down
 * or facing away. Models with an animation are frozen at `poseTime` seconds
 * of their first clip, so the points stay on the body (a snake in its
 * rest pose is just a straight line). `paint` colors a model that came
 * without texture (see paintModel.js).
 */
export default function CreatureModel({
  url,
  rotation = [0, 0, 0],
  poseTime = null,
  paint = null,
  rotationRef,
  points = [],
  renderPoint,
}) {
  const { scene, animations } = useGLTF(url)
  const spin = useRef()
  const [halfSize, setHalfSize] = useState(null)
  const [rotationX, rotationY, rotationZ] = rotation

  useLayoutEffect(() => {
    let mixer = null
    if (poseTime !== null && animations.length > 0) {
      mixer = new AnimationMixer(scene)
      mixer.clipAction(animations[0]).play()
      mixer.setTime(poseTime)
    }

    // Measure without the spin, so the box is in the model's own frame.
    if (spin.current) spin.current.rotation.set(0, 0, 0)
    scene.position.set(0, 0, 0)
    scene.scale.setScalar(1)
    scene.rotation.set(0, 0, 0)
    if (paint) paintModel(scene, paint)
    scene.rotation.set(rotationX, rotationY, rotationZ)

    // `precise` follows the bones of animated (skinned) models, so the bones
    // must reflect the transform set above (they only update on render).
    scene.updateMatrixWorld(true)
    scene.traverse((object) => object.isSkinnedMesh && object.skeleton.update())
    const box = new Box3().setFromObject(scene, true)
    const size = box.getSize(new Vector3())
    const center = box.getCenter(new Vector3())
    const scaleFactor = MODEL_SIZE / Math.max(size.x, size.y, size.z)

    scene.scale.setScalar(scaleFactor)
    scene.position.copy(center).multiplyScalar(-scaleFactor)
    setHalfSize(size.multiplyScalar(scaleFactor / 2))

    return () => mixer?.stopAllAction()
  }, [scene, animations, poseTime, paint, rotationX, rotationY, rotationZ])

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
