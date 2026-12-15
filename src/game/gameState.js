import { CREATURES } from './creatures.js'
import { DEFAULT_LANGUAGE } from '../i18n/languages.js'

export const SCREENS = {
  LOADING: 'loading',
  START: 'start',
  PANEL: 'panel',
  CREATURE: 'creature',
}

// The whole game state lives here, so the idle reset can clear it at once
// (all but the language and the music switch).
export const initialState = {
  screen: SCREENS.LOADING,
  language: DEFAULT_LANGUAGE,
  // Background music on or off (the music button on the start screen).
  musicOn: true,
  // Creatures are unlocked in order, so the ones seen are always the first
  // `seenCount` of CREATURES. Seeing a creature unlocks the next one.
  seenCount: 0,
  currentCreatureId: null,
  // Creature seen for the first time on the last visit, so the panel can
  // play its reveal animation once back.
  justRevealedId: null,
}

export function gameReducer(state, action) {
  switch (action.type) {
    case 'goTo':
      return { ...state, screen: action.screen }
    case 'setLanguage':
      return { ...state, language: action.language }
    case 'toggleMusic':
      return { ...state, musicOn: !state.musicOn }
    case 'openCreature': {
      const index = CREATURES.findIndex((creature) => creature.id === action.creatureId)
      // Locked creatures cannot be opened.
      if (index < 0 || index > state.seenCount) return state
      const firstTime = index === state.seenCount
      return {
        ...state,
        screen: SCREENS.CREATURE,
        currentCreatureId: action.creatureId,
        seenCount: firstTime ? state.seenCount + 1 : state.seenCount,
        justRevealedId: firstTime ? action.creatureId : null,
      }
    }
    case 'clearJustRevealed':
      return { ...state, justRevealedId: null }
    case 'reset':
      // Assets are already loaded, so a reset goes back to the start screen.
      // Language and music stay as they were set on the totem.
      return { ...initialState, screen: SCREENS.START, language: state.language, musicOn: state.musicOn }
    default:
      throw new Error(`Unknown game action: ${action.type}`)
  }
}

export function allCreaturesSeen(state) {
  return state.seenCount >= CREATURES.length
}
