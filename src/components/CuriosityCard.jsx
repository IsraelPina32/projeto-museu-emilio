import { useEffect, useState } from 'react'
import cardImage from '../assets/images/curiosity-card.png'
import nextImage from '../assets/images/curiosity-next.png'
import './CuriosityCard.css'
import { withClick } from '../game/sounds.js'

// Milliseconds per letter of the typewriter effect.
const TYPE_SPEED_MS = 35

/**
 * Wooden card with a curiosity (Figma: "Curiosity Card", 486×425).
 * The text is typed letter by letter; tapping the card shows it whole.
 * Give it a `key` per curiosity so the typing restarts.
 */
export default function CuriosityCard({ title, text, nextLabel, onNext, className = '' }) {
  const [typed, setTyped] = useState(0)
  const done = typed >= text.length

  useEffect(() => {
    if (done) return
    const timer = setTimeout(() => setTyped((count) => count + 1), TYPE_SPEED_MS)
    return () => clearTimeout(timer)
  }, [typed, done])

  return (
    <div className={`curiosity-card ${className}`} role="region" aria-label={title}>
      <img className="curiosity-card__board" src={cardImage} alt="" />
      <div className="curiosity-card__content" onClick={() => setTyped(text.length)}>
        <h2 className="curiosity-card__title">{title}</h2>
        <p className="curiosity-card__text">
          <span className="visually-hidden">{text}</span>
          <span aria-hidden="true">
            {text.slice(0, typed)}
            {/* The untyped rest keeps its space, so the card never jumps. */}
            <span className="curiosity-card__untyped">{text.slice(typed)}</span>
          </span>
        </p>
      </div>
      <button type="button" className="curiosity-card__next" aria-label={nextLabel} onClick={withClick(onNext)}>
        <img src={nextImage} alt="" />
      </button>
    </div>
  )
}
