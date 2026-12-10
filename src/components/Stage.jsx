import { useStageScale } from './useStageScale.js'
import './Stage.css'

/**
 * Full-viewport screen. `background` fills the whole viewport; `children`
 * are laid out in Figma pixels on a 1280×832 stage scaled to fit.
 * `overlay` (e.g. a modal) is drawn above everything, over the whole viewport;
 * it can use its own `.stage` element, which gets the same scale.
 */
export default function Stage({ background, overlay, className = '', children }) {
  const scale = useStageScale()

  return (
    <div className={`screen ${className}`} style={{ '--stage-scale': scale }}>
      {background}
      <div className="stage">{children}</div>
      {overlay}
    </div>
  )
}
