import { useEffect, useRef, useState } from 'react'
import BrandLogo from '../components/BrandLogo.jsx'
import ImageButton from '../components/ImageButton.jsx'
import LoadingBar from '../components/LoadingBar.jsx'
import Stage from '../components/Stage.jsx'
import WoodButton from '../components/WoodButton.jsx'
import { canAutoplay } from '../game/canAutoplay.js'
import { SCREENS } from '../game/gameState.js'
import { PRELOAD_IMAGES, PRELOAD_MODELS } from '../game/preloadList.js'
import { useAssetPreloader } from '../game/useAssetPreloader.js'
import { useGame, useTexts } from '../game/useGame.js'
import LanguageModal from './LanguageModal.jsx'
import gearButton from '../assets/images/gear-button.png'
import fossilBackground from '../assets/images/fossil-background.png'
import logoGovFederalWhite from '../assets/images/logo-gov-federal-white.png'
import logoMuseuGoeldi from '../assets/images/logo-museu-goeldi.png'
import './LoadingScreen.css'

// The bar never fills faster than this, so the screen does not just flash by.
const MIN_LOADING_MS = 2000
// Pause on 100% before moving on.
const FINISH_DELAY_MS = 500

export default function LoadingScreen() {
  const { goTo } = useGame()
  const texts = useTexts()
  const { progress, done } = useAssetPreloader(PRELOAD_IMAGES, PRELOAD_MODELS)
  const [shownPercent, setShownPercent] = useState(0)
  const realProgress = useRef(0)
  // Browsers block sound until the first touch (always on the website), so
  // then the screen waits for a tap and the loading music can play. Where
  // sound is allowed (the totem) the bar starts at once.
  // 'checking' → 'waiting' (tap to start) or 'started'.
  const [gate, setGate] = useState('checking')
  const started = gate === 'started'
  // While waiting, the gear (same place as on the start screen) lets the
  // child pick a language before playing.
  const [languageModalOpen, setLanguageModalOpen] = useState(false)

  useEffect(() => {
    let cancelled = false
    canAutoplay().then((allowed) => {
      if (!cancelled) setGate((current) => (current === 'checking' ? (allowed ? 'started' : 'waiting') : current))
    })
    return () => {
      cancelled = true
    }
  }, [])

  // While waiting, a tap anywhere starts (the touch also unlocks the music),
  // except on the gear and inside the language modal.
  useEffect(() => {
    if (gate !== 'waiting') return
    // The event path is fixed when the tap happens, so it still names the
    // modal even if the tap removed what was tapped (e.g. the language list).
    const start = (event) => {
      const inside = event
        .composedPath()
        .some((element) => element.classList?.contains('modal-backdrop') || element.classList?.contains('loading-screen__settings'))
      if (!inside) setGate('started')
    }
    window.addEventListener('click', start, true)
    return () => window.removeEventListener('click', start, true)
  }, [gate])

  useEffect(() => {
    realProgress.current = progress
  }, [progress])

  // Shown value = real progress, capped by time since the start.
  useEffect(() => {
    if (!started) return
    const start = performance.now()
    let frame
    const tick = (now) => {
      const timeCap = ((now - start) / MIN_LOADING_MS) * 100
      const next = Math.floor(Math.min(realProgress.current, timeCap, 100))
      setShownPercent((previous) => Math.max(previous, next))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [started])

  const finished = done && shownPercent >= 100

  useEffect(() => {
    if (!finished) return
    const timer = setTimeout(() => goTo(SCREENS.START), FINISH_DELAY_MS)
    return () => clearTimeout(timer)
  }, [finished, goTo])

  return (
    <Stage
      className="loading-screen"
      overlay={languageModalOpen && <LanguageModal onClose={() => setLanguageModalOpen(false)} />}
    >
      <img className="loading-screen__background" src={fossilBackground} alt="" />

      <div className="loading-screen__logos">
        <img className="loading-screen__logo-museum" src={logoMuseuGoeldi} alt={texts.institutional.museum} />
        <img className="loading-screen__logo-government" src={logoGovFederalWhite} alt={texts.institutional.government} />
      </div>

      <BrandLogo className="loading-screen__brand" />
      {gate === 'waiting' ? (
        <>
          <WoodButton
            className="loading-screen__play"
            label={texts.loading.playButton}
            onPress={() => setGate('started')}
          />
          <p className="loading-screen__hint">{texts.loading.tapToStart}</p>
          <ImageButton
            className="loading-screen__settings"
            image={gearButton}
            label={texts.start.settingsButton}
            onPress={() => setLanguageModalOpen(true)}
          />
        </>
      ) : (
        <>
          <LoadingBar className="loading-screen__bar" percent={shownPercent} label={texts.loading.label} />
          <p className="loading-screen__percent" aria-hidden="true">
            {shownPercent}%
          </p>
        </>
      )}
    </Stage>
  )
}
