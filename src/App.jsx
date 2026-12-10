import { SCREENS } from './game/gameState.js'
import { useGame } from './game/useGame.js'
import CreatureScreen from './screens/CreatureScreen.jsx'
import LoadingScreen from './screens/LoadingScreen.jsx'
import StartScreen from './screens/StartScreen.jsx'

const SCREEN_COMPONENTS = {
  [SCREENS.LOADING]: LoadingScreen,
  [SCREENS.START]: StartScreen,
  [SCREENS.CREATURE]: CreatureScreen,
}

export default function App() {
  const { state } = useGame()
  const Screen = SCREEN_COMPONENTS[state.screen]
  return <Screen />
}
