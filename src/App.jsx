import { useEffect, useState } from 'react'
import BackgroundMusic from './components/BackgroundMusic.jsx'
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

// The loading screen dissolves into the start screen over this time (the
// music fades out with it, see MUSIC_FADE_OUT_MS). Other screens just fade in.
const SCREEN_FADE_OUT_MS = 800
const FADE_OUT_SCREENS = [SCREENS.LOADING]

// Screens where nobody touching the screen resets the game.
const IDLE_RESET_SCREENS = [SCREENS.PANEL, SCREENS.CREATURE]

export default function App() {
  const { state } = useGame()
  const Screen = SCREEN_COMPONENTS[state.screen]

  // The screen being dissolved away, still drawn under the new one for a moment.
  const [shownScreen, setShownScreen] = useState(state.screen)
  const [leavingScreen, setLeavingScreen] = useState(null)
  if (state.screen !== shownScreen) {
    setShownScreen(state.screen)
    setLeavingScreen(FADE_OUT_SCREENS.includes(shownScreen) ? shownScreen : null)
  }
  const LeavingScreen = leavingScreen && SCREEN_COMPONENTS[leavingScreen]

  useEffect(() => {
    if (!leavingScreen) return
    const timer = setTimeout(() => setLeavingScreen(null), SCREEN_FADE_OUT_MS)
    return () => clearTimeout(timer)
  }, [leavingScreen])

  // Keeps the page language in step with the chosen one (screen readers, fonts).
  useEffect(() => {
    document.documentElement.lang = state.language
  }, [state.language])

  return (
    <IdleTimerProvider active={IDLE_RESET_SCREENS.includes(state.screen)}>
      <BackgroundMusic screen={state.screen} on={state.musicOn} />
      {/* Same keys as before, so the leaving screen keeps its state. */}
      {LeavingScreen && (
        <div key={leavingScreen} className="screen-layer screen-layer--leaving">
          <LeavingScreen />
        </div>
      )}
      <div key={state.screen} className="screen-layer screen-layer--entering">
        <Screen />
      </div>
    </IdleTimerProvider>
  )
}
