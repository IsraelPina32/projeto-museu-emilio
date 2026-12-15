import { useState } from 'react'
import BrandLogo from '../components/BrandLogo.jsx'
import ImageButton from '../components/ImageButton.jsx'
import MusicButton from '../components/MusicButton.jsx'
import Stage from '../components/Stage.jsx'
import WoodButton from '../components/WoodButton.jsx'
import { SCREENS } from '../game/gameState.js'
import { useGame, useTexts } from '../game/useGame.js'
import LanguageModal from './LanguageModal.jsx'
import gearButton from '../assets/images/gear-button.png'
import jungleBackground from '../assets/images/jungle-background.jpg'
import logoGovFederalOutlined from '../assets/images/logo-gov-federal-outlined.png'
import logoMuseuGoeldi from '../assets/images/logo-museu-goeldi.png'
import sideShadow from '../assets/images/side-shadow.png'
import './StartScreen.css'

// Figma: "Tela Inicial - main screen".
export default function StartScreen() {
  const { state, goTo, toggleMusic } = useGame()
  const texts = useTexts()
  const [languageModalOpen, setLanguageModalOpen] = useState(false)

  return (
    <Stage
      className="start-screen"
      background={<img className="screen__background" src={jungleBackground} alt="" />}
      overlay={languageModalOpen && <LanguageModal onClose={() => setLanguageModalOpen(false)} />}
    >
      <div className="start-screen__corner">
        <img className="start-screen__shadow" src={sideShadow} alt="" />
        <img className="start-screen__logo-museum" src={logoMuseuGoeldi} alt={texts.institutional.museum} />
        <img
          className="start-screen__logo-government"
          src={logoGovFederalOutlined}
          alt={texts.institutional.government}
        />
      </div>

      <BrandLogo className="start-screen__brand" />

      <WoodButton
        className="start-screen__start"
        label={texts.start.startButton}
        onPress={() => goTo(SCREENS.PANEL)}
      />

      <ImageButton
        className="start-screen__settings"
        image={gearButton}
        label={texts.start.settingsButton}
        onPress={() => setLanguageModalOpen(true)}
      />

      {/* Opposite corner from the gear: turns only the soundtrack on/off. */}
      <MusicButton
        className="start-screen__music"
        on={state.musicOn}
        label={state.musicOn ? texts.start.musicOffButton : texts.start.musicOnButton}
        onPress={toggleMusic}
      />
    </Stage>
  )
}
