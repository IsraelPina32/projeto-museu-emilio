import { useEffect, useRef, useState } from 'react'
import BrandLogo from '../components/BrandLogo.jsx'
import LoadingBar from '../components/LoadingBar.jsx'
import Stage from '../components/Stage.jsx'
import { SCREENS } from '../game/gameState.js'
import { PRELOAD_IMAGES, PRELOAD_MODELS } from '../game/preloadList.js'
import { useAssetPreloader } from '../game/useAssetPreloader.js'
import { useGame, useTexts } from '../game/useGame.js'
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

  useEffect(() => {
    realProgress.current = progress
  }, [progress])

  // Shown value = real progress, capped by elapsed time.
  useEffect(() => {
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
  }, [])

  const finished = done && shownPercent >= 100

  useEffect(() => {
    if (!finished) return
    const timer = setTimeout(() => goTo(SCREENS.START), FINISH_DELAY_MS)
    return () => clearTimeout(timer)
  }, [finished, goTo])

  return (
    <Stage className="loading-screen">
      <img className="loading-screen__background" src={fossilBackground} alt="" />

      <div className="loading-screen__logos">
        <img className="loading-screen__logo-museum" src={logoMuseuGoeldi} alt={texts.institutional.museum} />
        <img className="loading-screen__logo-government" src={logoGovFederalWhite} alt={texts.institutional.government} />
      </div>

      <BrandLogo className="loading-screen__brand" />
      <LoadingBar className="loading-screen__bar" percent={shownPercent} label={texts.loading.label} />
      <p className="loading-screen__percent" aria-hidden="true">
        {shownPercent}%
      </p>
    </Stage>
  )
}
