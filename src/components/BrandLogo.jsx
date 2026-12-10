import beastsLogo from '../assets/images/beasts-logo.png'
import beastsSubtitle from '../assets/images/beasts-subtitle.png'
import { useTexts } from '../game/useGame.js'
import './BrandLogo.css'

// "BEASTS" logo with its subtitle (Figma: "Logo with subtítulo", 798×278).
export default function BrandLogo({ className = '' }) {
  const texts = useTexts()

  return (
    <div className={`brand-logo ${className}`}>
      <h1 className="brand-logo__title">
        <img src={beastsLogo} alt={texts.brand.title} />
      </h1>
      {/* The subtitle is artwork for now; it becomes text when more languages arrive. */}
      <p className="brand-logo__subtitle">
        <img src={beastsSubtitle} alt={texts.brand.subtitle} />
      </p>
    </div>
  )
}
