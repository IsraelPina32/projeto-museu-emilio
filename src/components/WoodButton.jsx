import woodButton from '../assets/images/wood-button.png'
import './WoodButton.css'
import { withClick } from '../game/sounds.js'

// Big wooden plank button with a text label (Figma: "Botão iniciar").
export default function WoodButton({ label, onPress, className = '' }) {
  return (
    <button type="button" className={`wood-button ${className}`} onClick={withClick(onPress)}>
      <img className="wood-button__plank" src={woodButton} alt="" />
      <span className="wood-button__label">{label}</span>
    </button>
  )
}
