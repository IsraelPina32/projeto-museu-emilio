import { useState } from 'react'
import creatureCard from '../assets/images/creature-card.png'
import padlock from '../assets/images/padlock.png'
import './CreatureCard.css'

/**
 * One creature slot of the panel (Figma: 130×135 wooden card).
 * `status`: 'seen' | 'available' | 'locked'. Tapping a locked card only
 * shakes it.
 */
export default function CreatureCard({ silhouette, status, label, onPress, style }) {
  const [shaking, setShaking] = useState(false)
  const locked = status === 'locked'

  const handlePress = () => {
    if (locked) setShaking(true)
    else onPress()
  }

  return (
    <button
      type="button"
      className={`creature-card creature-card--${status} ${shaking ? 'creature-card--shaking' : ''}`}
      style={style}
      aria-label={label}
      aria-disabled={locked}
      onClick={handlePress}
      onAnimationEnd={() => setShaking(false)}
    >
      <img className="creature-card__wood" src={creatureCard} alt="" />
      {/* TODO: show the creature's revealed art once seen, when the art exists. */}
      <img className="creature-card__silhouette" src={silhouette} alt="" />
      {locked && <img className="creature-card__padlock" src={padlock} alt="" />}
    </button>
  )
}
