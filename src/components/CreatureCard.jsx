import { useState } from 'react'
import creatureCard from '../assets/images/creature-card.png'
import padlock from '../assets/images/padlock.png'
import { playSound } from '../game/sounds.js'
import './CreatureCard.css'

/**
 * One creature slot of the panel (Figma: 130×135 wooden card).
 * `status`: 'seen' | 'available' | 'locked'. Locked and available cards show
 * the dark silhouette; seen cards show the creature's colored art.
 * `justRevealed` plays the silhouette → creature transition once.
 * Tapping a locked card only shakes it, with a padlock sound.
 */
export default function CreatureCard({
  silhouette,
  revealed,
  status,
  justRevealed = false,
  onRevealEnd,
  label,
  onPress,
  style,
}) {
  const [shaking, setShaking] = useState(false)
  const locked = status === 'locked'
  // Without its colored art, a seen creature keeps showing the silhouette.
  const seen = status === 'seen' && Boolean(revealed)

  const handlePress = () => {
    if (locked) {
      setShaking(true)
      playSound('locked')
    } else {
      playSound('click')
      onPress()
    }
  }

  const handleAnimationEnd = (event) => {
    if (event.animationName === 'creature-card-shake') setShaking(false)
    if (event.animationName === 'creature-card-reveal') onRevealEnd?.()
  }

  const classes = [
    'creature-card',
    `creature-card--${status}`,
    shaking && 'creature-card--shaking',
    justRevealed && 'creature-card--just-revealed',
  ]

  return (
    <button
      type="button"
      className={classes.filter(Boolean).join(' ')}
      style={style}
      aria-label={label}
      aria-disabled={locked}
      onClick={handlePress}
      onAnimationEnd={handleAnimationEnd}
    >
      <img className="creature-card__wood" src={creatureCard} alt="" />

      {(!seen || justRevealed) && <img className="creature-card__silhouette" src={silhouette} alt="" />}

      {seen && <img className="creature-card__revealed" src={revealed} alt="" />}

      {locked && <img className="creature-card__padlock" src={padlock} alt="" />}
    </button>
  )
}
