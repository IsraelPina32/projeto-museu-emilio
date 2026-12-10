import { useEffect, useState } from 'react'

// Design reference size (Figma frames are 1280×832).
export const STAGE_WIDTH = 1280
export const STAGE_HEIGHT = 832

function getScale() {
  return Math.min(window.innerWidth / STAGE_WIDTH, window.innerHeight / STAGE_HEIGHT)
}

/** Scale that fits the 1280×832 stage in the window, updated on resize. */
export function useStageScale() {
  const [scale, setScale] = useState(getScale)

  useEffect(() => {
    const onResize = () => setScale(getScale())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return scale
}
