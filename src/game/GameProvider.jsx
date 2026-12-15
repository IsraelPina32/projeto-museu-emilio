import { useMemo, useReducer } from 'react'
import { GameContext } from './GameContext.js'
import { gameReducer, initialState } from './gameState.js'

export default function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, initialState)

  // Stable action functions, safe to use as effect dependencies.
  const actions = useMemo(
    () => ({
      goTo: (screen) => dispatch({ type: 'goTo', screen }),
      setLanguage: (language) => dispatch({ type: 'setLanguage', language }),
      toggleMusic: () => dispatch({ type: 'toggleMusic' }),
      openCreature: (creatureId) => dispatch({ type: 'openCreature', creatureId }),
      clearJustRevealed: () => dispatch({ type: 'clearJustRevealed' }),
      reset: () => dispatch({ type: 'reset' }),
    }),
    [],
  )

  const value = useMemo(() => ({ state, ...actions }), [state, actions])

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}
