import { useEffect, useRef } from 'react'
import { MUSIC_FADE_IN_MS, MUSIC_FADE_OUT_MS, MUSIC_VOLUME, SCREEN_MUSIC } from '../game/music.js'

/**
 * Plays the current screen's track in a loop (see game/music.js) while `on`
 * (the music button). Only the soundtrack: other sounds are not affected.
 * The music fades in and out instead of cutting. Renders nothing. Browsers
 * block sound until the first touch, so while the music is blocked every
 * touch tries to start it again.
 */
export default function BackgroundMusic({ screen, on }) {
  const audio = useRef(null)
  const fade = useRef(null)
  const track = SCREEN_MUSIC[screen]
  // Read by the touch listener, which is added once.
  const onRef = useRef(on)
  useEffect(() => {
    onRef.current = on
  }, [on])

  useEffect(() => {
    if (!audio.current) {
      audio.current = new Audio()
      audio.current.loop = true
      audio.current.volume = 0
    }
    const player = audio.current

    // Moves the volume to `target` over `ms`, then calls `done`. Timed by the
    // clock, so it always ends even if the browser slows the timer down.
    const fadeTo = (target, ms, done) => {
      clearInterval(fade.current)
      const from = player.volume
      const start = performance.now()
      fade.current = setInterval(() => {
        const t = Math.min(1, (performance.now() - start) / ms)
        player.volume = from + (target - from) * t
        if (t < 1) return
        clearInterval(fade.current)
        done?.()
      }, 30)
    }

    // A screen without a track is silent; music off is silent too.
    if (!track || !on) {
      fadeTo(0, MUSIC_FADE_OUT_MS, () => {
        player.pause()
        if (!track) player.removeAttribute('src')
      })
      return
    }
    // Starts `track` from silence and fades it in.
    const startTrack = () => {
      if (player.getAttribute('src') !== track) {
        player.src = track
        player.volume = 0
      }
      player.play().catch(() => {})
      fadeTo(MUSIC_VOLUME, MUSIC_FADE_IN_MS)
    }

    // Changing tracks: the old one fades out before the new one fades in.
    // Screens sharing a track keep playing it without restarting.
    const changing = player.getAttribute('src') && player.getAttribute('src') !== track
    if (changing && !player.paused) fadeTo(0, MUSIC_FADE_OUT_MS, startTrack)
    else startTrack()
  }, [track, on])

  // Unblocks the music on the first touch if the browser refused to start it.
  // Browsers only allow sound after these events: on touch screens a
  // `pointerdown` does not count, the touch has to end (`pointerup`/`click`).
  useEffect(() => {
    const resume = () => {
      const player = audio.current
      if (onRef.current && player?.getAttribute('src') && player.paused) player.play().catch(() => {})
    }
    const events = ['pointerdown', 'pointerup', 'click', 'touchend', 'keydown']
    events.forEach((name) => window.addEventListener(name, resume, true))
    return () => {
      events.forEach((name) => window.removeEventListener(name, resume, true))
      clearInterval(fade.current)
      audio.current?.pause()
    }
  }, [])

  return null
}
