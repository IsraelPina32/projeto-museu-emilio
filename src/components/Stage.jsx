import { useEffect, useState } from 'react'
import './Stage.css'

// Design reference size (Figma frames are 1280×832).
export const STAGE_WIDTH = 1280
export const STAGE_HEIGHT = 832

function getScale() {
  return Math.min(window.innerWidth / STAGE_WIDTH, window.innerHeight / STAGE_HEIGHT)
}

/**
 * Full-viewport screen. `background` fills the whole viewport; `children`
 * are laid out in Figma pixels on a 1280×832 stage scaled to fit.
 * `overlay` (e.g. a modal) is drawn above everything, over the whole viewport;
 * it can use its own `.stage` element, which gets the same scale.
 */
export default function Stage({ background, overlay, className = '', children }) {
  const [scale, setScale] = useState(getScale)

  useEffect(() => {
    const onResize = () => setScale(getScale())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <div className={`screen ${className}`} style={{ '--stage-scale': scale }}>
      {background}
      <div className="stage">{children}</div>
      {overlay}
    </div>
  )
}
