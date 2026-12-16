// Sound effects (files in public/audio/). Unlike the background music, the
// music button does not mute them. All sounds must be free to use (CC0).
export const SOUNDS = {
  // "lock_open_01" from "100 CC0 metal and wood SFX" by rubberduck, CC0
  // (https://opengameart.org/content/100-cc0-metal-and-wood-sfx), trimmed to
  // 0.62 s; the full pack is kept outside git.
  locked: '/audio/sfx-locked.ogg',
  // "Win Jingle" (winfretless.ogg) by Fupi, CC0
  // (https://opengameart.org/content/win-jingle), trailing silence cut to
  // 2.3 s; played when the congratulations modal opens.
  victory: '/audio/sfx-victory.ogg',
  // "pop5.wav" from "Pop sounds" by EZduzziteh, CC0
  // (https://opengameart.org/content/pop-sounds-0), made louder; every
  // button tap except the curiosity points and locked creature cards.
  click: '/audio/sfx-click.ogg',
  // "Ping Ping.wav" by LilMati, CC0
  // (https://freesound.org/people/LilMati/sounds/445058/), from the site's
  // public HQ preview (the WAV needs a login), cut to 2.2 s; plays instead of
  // the pop when VOLTAR is tapped before 2 curiosity points were opened.
  alert: '/audio/sfx-alert.ogg',
}

// Effects volume (0 to 1): heard over the music (MUSIC_VOLUME) without startling.
export const SOUND_VOLUME = 0.6

// One loaded copy per sound, so the first tap plays without delay.
const loaded = {}

function getSound(name) {
  if (!loaded[name]) {
    loaded[name] = new Audio(SOUNDS[name])
    loaded[name].preload = 'auto'
  }
  return loaded[name]
}

/** Loads every effect ahead of time (called once when the app starts). */
export function preloadSounds() {
  Object.keys(SOUNDS).forEach(getSound)
}

/** Plays an effect. Quick repeated taps overlap instead of cutting each other. */
export function playSound(name) {
  const sound = getSound(name).cloneNode()
  sound.volume = SOUND_VOLUME
  sound.play().catch(() => {})
}

/**
 * Wraps a button's action so the tap also plays a sound: the "pop" (`click`)
 * unless another sound name is given.
 */
export function withClick(action, sound = 'click') {
  return (...args) => {
    playSound(sound)
    action?.(...args)
  }
}
