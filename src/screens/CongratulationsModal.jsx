import { useId } from 'react'
import Modal from '../components/Modal.jsx'
import { useTexts } from '../game/useGame.js'
import congratulationsBoard from '../assets/images/congratulations-board.png'
import goldButton from '../assets/images/gold-button.png'
import trophyLarge from '../assets/images/trophy-large.png'
import './CongratulationsModal.css'

// Titles longer than this (e.g. "CONGRATULATIONS!") fit the board only with a
// smaller font; "PARABÉNS!" and "¡FELICIDADES!" keep the Figma size.
const LONG_TITLE_LENGTH = 13

// Figma: "Congratulations Card" next to the big trophy, shown when every
// creature was seen. COLETAR ends the game, so the next child starts fresh.
export default function CongratulationsModal({ onCollect }) {
  const texts = useTexts()
  const titleId = useId()

  return (
    <Modal labelId={titleId} className="congratulations-modal">
      <img className="congratulations-modal__trophy" src={trophyLarge} alt={texts.congratulations.trophyLabel} />

      <div className="congratulations-modal__card">
        <img className="congratulations-modal__board" src={congratulationsBoard} alt="" />
        {/* Long titles (e.g. "CONGRATULATIONS!") get a smaller font to fit the board. */}
        <h2
          id={titleId}
          className={`congratulations-modal__title ${
            texts.congratulations.title.length > LONG_TITLE_LENGTH ? 'congratulations-modal__title--long' : ''
          }`}
        >
          {texts.congratulations.title}
        </h2>
        <p className="congratulations-modal__message">
          {texts.congratulations.message.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <button type="button" className="congratulations-modal__collect" onClick={onCollect}>
          <img src={goldButton} alt="" />
          <span>{texts.congratulations.collectButton}</span>
        </button>
      </div>
    </Modal>
  )
}
