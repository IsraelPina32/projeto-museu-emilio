// 0.025 s of silence (8 kHz, 8-bit WAV), only used to ask the browser whether
// it lets the page play sound yet.
const SILENCE = `data:audio/wav;base64,UklGRuwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YcgAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==`

// Opening the page with `?tap` always shows "tap to start", to test it in a
// browser that allows sound (like the totem or Claude's browser).
const FORCE_TAP = new URLSearchParams(window.location.search).has('tap')

/**
 * Resolves true if the browser plays sound without a touch first (the totem,
 * opened with --autoplay-policy=no-user-gesture-required), false if it
 * blocks sound until the first touch (a normal browser on the website).
 */
export async function canAutoplay() {
  if (FORCE_TAP) return false
  try {
    await new Audio(SILENCE).play()
    return true
  } catch {
    return false
  }
}
