import { useContext } from 'react'
import { GameContext } from './GameContext.js'
import { getLanguage } from '../i18n/languages.js'

export function useGame() {
  const game = useContext(GameContext)
  if (!game) throw new Error('useGame must be used inside <GameProvider>')
  return game
}

// Texts of the current language, e.g. `useTexts().start.startButton`.
export function useTexts() {
  return getLanguage(useGame().state.language).texts
}
