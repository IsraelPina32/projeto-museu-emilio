import { useContext } from 'react'
import { GameContext } from './GameContext.js'
import { getLanguage } from '../i18n/languages.js'

export function useGame() {
  const game = useContext(GameContext)
  if (!game) throw new Error('useGame must be used inside <GameProvider>')
  return game
}

// The current language entry from LANGUAGES.
export function useLanguage() {
  return getLanguage(useGame().state.language)
}

// Texts of the current language, e.g. `useTexts().start.startButton`.
export function useTexts() {
  return useLanguage().texts
}
