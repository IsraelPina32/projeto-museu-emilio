import pointImage from '../assets/images/curiosity-point.png'
import pointSeenImage from '../assets/images/curiosity-point-seen.png'
import './CuriosityPoint.css'

// Pulsing dot pinned to the 3D model (Figma: "Point curiosity").
// Grey and pulsing until read, then green ("Ativo").
export default function CuriosityPoint({ label, seen, open, onPress }) {
  return (
    <button
      type="button"
      className={`curiosity-point ${seen ? 'curiosity-point--seen' : ''} ${open ? 'curiosity-point--open' : ''}`}
      aria-label={label}
      aria-pressed={open}
      onClick={onPress}
    >
      <img src={seen ? pointSeenImage : pointImage} alt="" />
    </button>
  )
}
