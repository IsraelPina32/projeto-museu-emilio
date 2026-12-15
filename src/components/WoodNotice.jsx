import cardImage from '../assets/images/curiosity-card.png'
import './WoodNotice.css'

/**
 * Short message on the curiosity card's wooden board, e.g. why BACK did not
 * work yet. Taps go through it, so it never hides a curiosity point from the
 * finger; the parent decides when it goes away. Give it a new `key` to replay
 * its entrance.
 */
export default function WoodNotice({ title, text, className = '' }) {
  return (
    <div className={`wood-notice ${className}`} role="alert">
      <img className="wood-notice__board" src={cardImage} alt="" />
      <div className="wood-notice__content">
        <h2 className="wood-notice__title">{title}</h2>
        <p className="wood-notice__text">{text}</p>
      </div>
    </div>
  )
}
