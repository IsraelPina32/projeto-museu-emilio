import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/belanosima/400.css'
import '@fontsource/belanosima/600.css'
import '@fontsource/belanosima/700.css'
import './index.css'
import App from './App.jsx'
import GameProvider from './game/GameProvider.jsx'
import { preloadSounds } from './game/sounds.js'

preloadSounds()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GameProvider>
      <App />
    </GameProvider>
  </StrictMode>,
)
