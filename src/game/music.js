import { SCREENS } from './gameState.js'

// Background music per screen (files in public/audio/). A screen without a
// track here is silent. All tracks must be free to use (CC0 or similar).
export const SCREEN_MUSIC = {
  // 0:01-0:15 of "Krakatoa" by Kistol, CC0
  // (https://opengameart.org/content/krakatoa); full file kept outside git.
  [SCREENS.LOADING]: '/audio/loading-krakatoa.ogg',
  // "Bamboo Blitz" by Tsorthan Grove, CC0
  // (https://opengameart.org/comment/112117); full FLAC kept outside git.
  // The same track goes on from the start screen to the creatures, without
  // restarting.
  [SCREENS.START]: '/audio/bamboo-blitz.ogg',
  [SCREENS.PANEL]: '/audio/bamboo-blitz.ogg',
  [SCREENS.CREATURE]: '/audio/bamboo-blitz.ogg',
}

// Light background volume (0 to 1), so the music does not cover the game.
export const MUSIC_VOLUME = 0.2

// The music fades instead of cutting. Fading out takes as long as the
// loading screen dissolving into the start screen (SCREEN_FADE_OUT_MS).
export const MUSIC_FADE_IN_MS = 600
export const MUSIC_FADE_OUT_MS = 800
