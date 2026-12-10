import { useLayoutEffect, useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { Box3, Vector3 } from 'three'

const ROTATION_SPEED = 0.02

// Loads a .glb, centers it, scales its largest axis to 2 units and lets the
// player spin it by dragging horizontally (touch or mouse).
export default function CreatureModel({ url }) {
  const { scene } = useGLTF(url)
  const lastX = useRef(null)

  useLayoutEffect(() => {
    scene.position.set(0, 0, 0)
    scene.scale.setScalar(1)
    scene.rotation.set(0, 0, 0)

    const box = new Box3().setFromObject(scene)
    const size = box.getSize(new Vector3())
    const center = box.getCenter(new Vector3())
    const scaleFactor = 2 / Math.max(size.x, size.y, size.z)

    scene.scale.setScalar(scaleFactor)
    scene.position.copy(center).multiplyScalar(-scaleFactor)
    scene.rotation.set(0, Math.PI, 0)
  }, [scene])

  const handlePointerDown = (event) => {
    event.stopPropagation()
    event.target.setPointerCapture(event.pointerId)
    lastX.current = event.clientX
  }

  const handlePointerMove = (event) => {
    if (lastX.current === null) return
    scene.rotation.y += (event.clientX - lastX.current) * ROTATION_SPEED
    lastX.current = event.clientX
  }

  const handlePointerUp = (event) => {
    event.target.releasePointerCapture(event.pointerId)
    lastX.current = null
  }

  return (
    <primitive
      object={scene}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    />
  )
}
