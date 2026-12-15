import './ImageButton.css'
import { withClick } from '../game/sounds.js'

// Round wooden icon button (gear, close...). `label` is read by screen readers.
export default function ImageButton({ image, label, onPress, className = '' }) {
  return (
    <button type="button" className={`image-button ${className}`} onClick={withClick(onPress)} aria-label={label}>
      <img src={image} alt="" />
    </button>
  )
}
