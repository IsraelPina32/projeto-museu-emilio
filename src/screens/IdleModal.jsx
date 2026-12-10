import { useId } from 'react'
import Modal from '../components/Modal.jsx'
import WoodButton from '../components/WoodButton.jsx'
import { useTexts } from '../game/useGame.js'
import woodSign from '../assets/images/wood-sign.png'
import './IdleModal.css'

// "Ei, tem alguém aí?" question shown after the idle timeout.
// Any answer (SIM or a tap outside) means someone is still playing.
export default function IdleModal({ secondsLeft, onAnswer }) {
  const texts = useTexts()
  const titleId = useId()

  return (
    <Modal labelId={titleId} onClose={onAnswer} className="idle-modal">
      <img className="idle-modal__sign" src={woodSign} alt="" />
      <h2 id={titleId} className="idle-modal__title">
        {texts.idle.title}
      </h2>
      <p className="idle-modal__countdown" aria-live="assertive">
        {texts.idle.countdown(secondsLeft)}
      </p>
      <WoodButton className="idle-modal__yes" label={texts.idle.yesButton} onPress={onAnswer} />
    </Modal>
  )
}
