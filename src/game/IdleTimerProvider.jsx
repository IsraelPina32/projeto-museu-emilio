import { useEffect, useMemo, useState } from 'react'
import { useStageScale } from '../components/useStageScale.js'
import IdleModal from '../screens/IdleModal.jsx'
import { IDLE_COUNTDOWN_SECONDS, IDLE_TIMEOUT_MS } from './config.js'
import { IdleTimerContext } from './IdleTimerContext.js'
import { useGame } from './useGame.js'

// Any of these counts as someone being there.
const ACTIVITY_EVENTS = ['pointerdown', 'wheel', 'keydown']

/**
 * While `active`, waits IDLE_TIMEOUT_MS without any touch, then asks
 * "Ei, tem alguém aí?" with a countdown. Answering keeps playing; no answer
 * resets the whole game (unlocks and trophy) back to the start screen.
 */
export default function IdleTimerProvider({ active, children }) {
  const { reset } = useGame()
  const scale = useStageScale()
  const [cycle, setCycle] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(null)
  const asking = secondsLeft !== null

  // Idle wait: any activity restarts it.
  useEffect(() => {
    if (!active || asking) return
    const restart = () => setCycle((value) => value + 1)
    ACTIVITY_EVENTS.forEach((type) => window.addEventListener(type, restart, true))
    const timer = setTimeout(() => setSecondsLeft(IDLE_COUNTDOWN_SECONDS), IDLE_TIMEOUT_MS)
    return () => {
      clearTimeout(timer)
      ACTIVITY_EVENTS.forEach((type) => window.removeEventListener(type, restart, true))
    }
  }, [active, asking, cycle])

  // Countdown while asking; reaching zero resets the game.
  useEffect(() => {
    if (!asking) return
    const timer = setTimeout(() => {
      if (secondsLeft > 1) {
        setSecondsLeft(secondsLeft - 1)
      } else {
        setSecondsLeft(null)
        reset()
      }
    }, 1000)
    return () => clearTimeout(timer)
  }, [asking, secondsLeft, reset])

  const stillHere = () => {
    setSecondsLeft(null)
    setCycle((value) => value + 1)
  }

  const value = useMemo(() => ({ active, cycle, asking }), [active, cycle, asking])

  return (
    <IdleTimerContext.Provider value={value}>
      {children}
      {active && asking && (
        <div className="idle-layer" style={{ '--stage-scale': scale }}>
          <IdleModal secondsLeft={secondsLeft} onAnswer={stillHere} />
        </div>
      )}
    </IdleTimerContext.Provider>
  )
}
