import { useEffect } from 'react'
import { SCREENS } from './game/gameState.js'
import IdleTimerProvider from './game/IdleTimerProvider.jsx'
import { useGame } from './game/useGame.js'
import CreatureScreen from './screens/CreatureScreen.jsx'
import LoadingScreen from './screens/LoadingScreen.jsx'
import PanelScreen from './screens/PanelScreen.jsx'
import StartScreen from './screens/StartScreen.jsx'

const SCREEN_COMPONENTS = {
  [SCREENS.LOADING]: LoadingScreen,
  [SCREENS.START]: StartScreen,
  [SCREENS.PANEL]: PanelScreen,
  [SCREENS.CREATURE]: CreatureScreen,
}

// Screens where nobody touching the screen resets the game.
const IDLE_RESET_SCREENS = [SCREENS.PANEL, SCREENS.CREATURE]

export default function App() {
  const { state } = useGame()
  const Screen = SCREEN_COMPONENTS[state.screen]

  // Keeps the page language in step with the chosen one (screen readers, fonts).
  useEffect(() => {
    document.documentElement.lang = state.language
  }, [state.language])

  return (
    <IdleTimerProvider active={IDLE_RESET_SCREENS.includes(state.screen)}>
      <Screen />
    </IdleTimerProvider>
  )
}
