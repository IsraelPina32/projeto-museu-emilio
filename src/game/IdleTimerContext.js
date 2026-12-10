import { createContext, useContext } from 'react'

/**
 * `cycle` changes every time the idle countdown restarts (on any touch);
 * `asking` is true while the "Ei, tem alguém aí?" question is on screen.
 */
export const IdleTimerContext = createContext({ active: false, cycle: 0, asking: false })

export function useIdleTimer() {
  return useContext(IdleTimerContext)
}
