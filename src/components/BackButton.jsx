import backButton from '../assets/images/back-button.png'
import './BackButton.css'

// Arrow-shaped wooden plank with a label (Figma: "Back Button", 274×123).
export default function BackButton({ label, onPress, className = '' }) {
  return (
    <button type="button" className={`back-button ${className}`} onClick={onPress}>
      <img className="back-button__plank" src={backButton} alt="" />
      <span className="back-button__label">{label}</span>
    </button>
  )
}
