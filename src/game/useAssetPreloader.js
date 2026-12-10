import { useEffect } from 'react'
import { useGLTF, useProgress } from '@react-three/drei'
import { ImageLoader } from 'three'

/**
 * Starts loading the given images and 3D models and reports progress (0–100).
 * Both go through three.js' default loading manager, which `useProgress`
 * watches, so the browser cache and drei's model cache are warm afterwards.
 * Pass arrays defined outside components so they keep the same identity.
 */
export function useAssetPreloader(images, models) {
  const { progress, active, total } = useProgress()

  useEffect(() => {
    const imageLoader = new ImageLoader()
    images.forEach((url) => imageLoader.load(url))
    models.forEach((url) => useGLTF.preload(url))
  }, [images, models])

  const nothingToLoad = images.length + models.length === 0
  const done = nothingToLoad || (total > 0 && !active && progress === 100)

  return { progress: nothingToLoad ? 100 : progress, done }
}
