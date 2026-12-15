import { useId, useState } from 'react'
import ImageButton from '../components/ImageButton.jsx'
import Modal from '../components/Modal.jsx'
import { LANGUAGES, getLanguage } from '../i18n/languages.js'
import { withClick } from '../game/sounds.js'
import { useGame, useTexts } from '../game/useGame.js'
import closeButton from '../assets/images/close-button.png'
import dropdownArrow from '../assets/images/dropdown-arrow.svg'
import woodSign from '../assets/images/wood-sign.png'
import './LanguageModal.css'

// Figma: "Modal - languages" (626×458), opened by the gear on the start screen.
export default function LanguageModal({ onClose }) {
  const { state, setLanguage } = useGame()
  const texts = useTexts()
  const titleId = useId()
  const listId = useId()
  const [listOpen, setListOpen] = useState(false)
  const current = getLanguage(state.language)

  const chooseLanguage = (code) => {
    setLanguage(code)
    setListOpen(false)
  }

  return (
    <Modal labelId={titleId} onClose={onClose} className="language-modal">
      <img className="language-modal__sign" src={woodSign} alt="" />
      <h2 id={titleId} className="language-modal__title">
        {texts.languageModal.title}
      </h2>

      <button
        type="button"
        className="language-modal__select"
        aria-label={`${texts.languageModal.chooseLanguage}: ${current.label}`}
        aria-haspopup="listbox"
        aria-expanded={listOpen}
        aria-controls={listId}
        onClick={withClick(() => setListOpen((open) => !open))}
      >
        <img className="language-modal__flag" src={current.flag} alt="" />
        <span className="language-modal__label">{current.label}</span>
        <img
          className={`language-modal__arrow ${listOpen ? 'language-modal__arrow--open' : ''}`}
          src={dropdownArrow}
          alt=""
        />
      </button>

      {listOpen && (
        <ul id={listId} role="listbox" aria-labelledby={titleId} className="language-modal__list">
          {/* As in Figma, the list shows only the other languages. */}
          {LANGUAGES.filter((language) => language.code !== current.code).map((language) => (
            <li key={language.code} role="option" aria-selected={false}>
              <button
                type="button"
                className="language-modal__option"
                onClick={withClick(() => chooseLanguage(language.code))}
              >
                <img className="language-modal__flag" src={language.flag} alt="" />
                <span className="language-modal__label">{language.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <ImageButton
        className="language-modal__close"
        image={closeButton}
        label={texts.common.close}
        onPress={onClose}
      />
    </Modal>
  )
}
