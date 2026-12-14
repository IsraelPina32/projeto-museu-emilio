import { useEffect, useState } from 'react'
import CreatureCard from '../components/CreatureCard.jsx'
import IdleTimer from '../components/IdleTimer.jsx'
import ImageButton from '../components/ImageButton.jsx'
import Stage from '../components/Stage.jsx'
import Trophy from '../components/Trophy.jsx'
import { CREATURES, getCreatureStatus } from '../game/creatures.js'
import { allCreaturesSeen } from '../game/gameState.js'
import { useGame, useLanguage } from '../game/useGame.js'
import CongratulationsModal from './CongratulationsModal.jsx'
import LanguageModal from './LanguageModal.jsx'
import gearButton from '../assets/images/gear-button.png'
import jungleBackgroundNoLeaves from '../assets/images/jungle-background-no-leaves.png'
import panelFrame from '../assets/images/panel-frame.png'
import panelTitleSign from '../assets/images/panel-title-sign.png'
import panelTitleSignBlank from '../assets/images/panel-title-sign-blank.png'
import './PanelScreen.css'

// Panel position on the stage and card positions inside the panel (Figma px).
const PANEL_LEFT = 205
const PANEL_TOP = 110
const CARD_WIDTH = 130
const CARD_HEIGHT = 135
const CARD_COLUMNS = [172, 370, 552]
const CARD_ROWS = [145, 339]
// Pause after the last reveal, so the child sees the trophy light up first.
const CONGRATULATIONS_DELAY_MS = 1200

function getCardPosition(index) {
  const column = index % CARD_COLUMNS.length
  const row = Math.floor(index / CARD_COLUMNS.length)
  return { left: CARD_COLUMNS[column], top: CARD_ROWS[row] }
}

// Figma: "Tela secundária - display creatures" (normal and highlight modes).
// Font size (Figma px) that keeps a sign title inside the wood: the font
// shrinks as the title grows (about half a font size per letter).
const SIGN_TITLE_MAX_FONT_SIZE = 50
const SIGN_TITLE_WIDTH = 720

function getSignFontSize(title) {
  return Math.min(SIGN_TITLE_MAX_FONT_SIZE, SIGN_TITLE_WIDTH / (0.51 * title.length))
}

export default function PanelScreen() {
  const { state, openCreature, clearJustRevealed, reset } = useGame()
  const language = useLanguage()
  const { texts } = language
  const [languageModalOpen, setLanguageModalOpen] = useState(false)
  const [congratulationsOpen, setCongratulationsOpen] = useState(false)
  const won = allCreaturesSeen(state)
  // Celebrate once the last creature's reveal animation is over.
  const celebrate = won && !state.justRevealedId

  useEffect(() => {
    if (!celebrate) return
    const timer = setTimeout(() => setCongratulationsOpen(true), CONGRATULATIONS_DELAY_MS)
    return () => clearTimeout(timer)
  }, [celebrate])

  let overlay = null
  if (congratulationsOpen) overlay = <CongratulationsModal onCollect={reset} />
  else if (languageModalOpen) overlay = <LanguageModal onClose={() => setLanguageModalOpen(false)} />

  // Highlight mode: darken everything except the next creature to discover.
  const nextCard = won ? null : getCardPosition(state.seenCount)

  return (
    <Stage
      className="panel-screen"
      background={
        <>
          <img className="screen__background" src={jungleBackgroundNoLeaves} alt="" />
          <div className="panel-screen__shade" />
        </>
      }
      overlay={overlay}
    >
      <div className="panel-screen__panel">
        <img className="panel-screen__frame" src={panelFrame} alt="" />
        <h1 className="panel-screen__title">
          {/* The sign artwork has the Portuguese title painted on; other
              languages write theirs over a blank copy of the sign. */}
          {language.artText ? (
            <img src={panelTitleSign} alt={texts.panel.title} />
          ) : (
            <>
              <img src={panelTitleSignBlank} alt="" />
              <span
                className="panel-screen__title-text"
                style={{ fontSize: getSignFontSize(texts.panel.title) }}
              >
                {texts.panel.title}
              </span>
            </>
          )}
        </h1>

        {CREATURES.map((creature, index) => {
          const status = getCreatureStatus(index, state.seenCount)
          const name = texts.creatures[creature.id].name
          const label = {
            seen: name,
            available: texts.panel.newCreature,
            locked: texts.panel.lockedCreature,
          }[status]

          return (
            <CreatureCard
              key={creature.id}
              silhouette={creature.silhouette}
              revealed={creature.revealed}
              status={status}
              justRevealed={creature.id === state.justRevealedId}
              onRevealEnd={clearJustRevealed}
              label={label}
              onPress={() => openCreature(creature.id)}
              style={getCardPosition(index)}
            />
          )
        })}
      </div>

      <IdleTimer className="panel-screen__timer" label={texts.idle.timerLabel} />

      <Trophy
        className="panel-screen__trophy"
        won={won}
        label={won ? texts.panel.trophyWon : texts.panel.trophyLocked}
      />

      <ImageButton
        className="panel-screen__settings"
        image={gearButton}
        label={texts.start.settingsButton}
        onPress={() => setLanguageModalOpen(true)}
      />

      {/* Drawn last so it dims everything, like in Figma; taps pass through. */}
      {nextCard && (
        <div
          className="panel-screen__highlight"
          style={{
            left: PANEL_LEFT + nextCard.left + CARD_WIDTH / 2,
            top: PANEL_TOP + nextCard.top + CARD_HEIGHT / 2,
          }}
          aria-hidden="true"
        />
      )}
    </Stage>
  )
}
