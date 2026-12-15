import buttonImage from '../assets/images/round-button-blank.png'
import './MusicButton.css'
import { withClick } from '../game/sounds.js'

/**
 * Round wooden button (same art as the gear) with a music note; the note is
 * crossed out while the music is off. `label` says what a tap will do.
 */
export default function MusicButton({ on, label, onPress, className = '' }) {
  return (
    <button
      type="button"
      className={`music-button ${on ? '' : 'music-button--off'} ${className}`}
      onClick={withClick(onPress)}
      aria-label={label}
      aria-pressed={!on}
    >
      <img src={buttonImage} alt="" />
      <svg className="music-button__icon" viewBox="0 0 48 48" aria-hidden="true">
        {/* Two eighth notes joined by a beam. */}
        <path d="M18 34V12l20-5v22" />
        <path className="music-button__beam" d="M18 12l20-5v6l-20 5z" />
        <ellipse cx="13" cy="34" rx="6" ry="5" />
        <ellipse cx="33" cy="29" rx="6" ry="5" />
        {!on && <path className="music-button__slash" d="M8 8l32 32" />}
      </svg>
    </button>
  )
}
