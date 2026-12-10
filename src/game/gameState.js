import { DEFAULT_LANGUAGE } from '../i18n/languages.js'

export const SCREENS = {
  LOADING: 'loading',
  START: 'start',
  CREATURE: 'creature',
}

// The whole game state lives here, so the idle reset can clear it at once.
export const initialState = {
  screen: SCREENS.LOADING,
  language: DEFAULT_LANGUAGE,
}

export function gameReducer(state, action) {
  switch (action.type) {
    case 'goTo':
      return { ...state, screen: action.screen }
    case 'setLanguage':
      return { ...state, language: action.language }
    case 'reset':
      // Assets are already loaded, so a reset goes back to the start screen.
      return { ...initialState, screen: SCREENS.START }
    default:
      throw new Error(`Unknown game action: ${action.type}`)
  }
}
