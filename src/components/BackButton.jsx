import backButton from '../assets/images/back-button.png'
import './BackButton.css'
import { withClick } from '../game/sounds.js'

// Arrow-shaped wooden plank with a label (Figma: "Back Button", 274×123).
export default function BackButton({ label, onPress, className = '' }) {
  return (
    <button type="button" className={`back-button ${className}`} onClick={withClick(onPress)}>
      <img className="back-button__plank" src={backButton} alt="" />
      <span className="back-button__label">{label}</span>
    </button>
  )
}
