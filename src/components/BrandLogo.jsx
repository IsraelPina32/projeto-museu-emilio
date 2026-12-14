import beastsLogo from '../assets/images/beasts-logo.png'
import beastsSubtitle from '../assets/images/beasts-subtitle.png'
import { useLanguage } from '../game/useGame.js'
import './BrandLogo.css'

// "BEASTS" logo with its subtitle (Figma: "Logo with subtítulo", 798×278).
export default function BrandLogo({ className = '' }) {
  const { texts, artText } = useLanguage()

  return (
    <div className={`brand-logo ${className}`}>
      <h1 className="brand-logo__title">
        <img src={beastsLogo} alt={texts.brand.title} />
      </h1>
      {/* The subtitle artwork is in Portuguese; other languages get live text. */}
      <p className={`brand-logo__subtitle ${artText ? '' : 'brand-logo__subtitle--text'}`}>
        {artText ? <img src={beastsSubtitle} alt={texts.brand.subtitle} /> : texts.brand.subtitle}
      </p>
    </div>
  )
}
