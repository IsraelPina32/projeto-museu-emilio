import { IDLE_TIMEOUT_MS } from '../game/config.js'
import { useIdleTimer } from '../game/IdleTimerContext.js'
import timerDisplay from '../assets/images/timer-display.png'
import timerHand from '../assets/images/timer-hand.png'
import timerShadow from '../assets/images/timer-shadow.png'
import timerShine from '../assets/images/timer-shine.png'
import './IdleTimer.css'

// Stopwatch in the top-left corner (Figma: "Timer", 72×96). The hand makes
// one full turn during the idle wait and restarts on every touch.
export default function IdleTimer({ label, className = '' }) {
  const { cycle, asking } = useIdleTimer()

  return (
    <div
      className={`idle-timer ${asking ? 'idle-timer--ringing' : ''} ${className}`}
      role="img"
      aria-label={label}
    >
      <img className="idle-timer__display" src={timerDisplay} alt="" />
      <img
        key={cycle}
        className="idle-timer__hand"
        src={timerHand}
        alt=""
        style={{ animationDuration: `${IDLE_TIMEOUT_MS}ms` }}
      />
      <img className="idle-timer__shadow" src={timerShadow} alt="" />
      <img className="idle-timer__shine" src={timerShine} alt="" />
    </div>
  )
}
