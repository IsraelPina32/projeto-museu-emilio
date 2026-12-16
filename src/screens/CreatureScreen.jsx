import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import BackButton from '../components/BackButton.jsx'
import CreatureModel from '../components/CreatureModel.jsx'
import CuriosityCard from '../components/CuriosityCard.jsx'
import CuriosityPoint from '../components/CuriosityPoint.jsx'
import Stage from '../components/Stage.jsx'
import WoodNotice from '../components/WoodNotice.jsx'
import { BACK_NOTICE_MS, MIN_POINTS_TO_LEAVE } from '../game/config.js'
import { getCreature, getCuriosityPoints } from '../game/creatures.js'
import { SCREENS } from '../game/gameState.js'
import { useGame, useTexts } from '../game/useGame.js'
import jungleBackgroundNoLeaves from '../assets/images/jungle-background-no-leaves.png'
import './CreatureScreen.css'

// Radians of turn per pixel dragged.
const ROTATION_SPEED = 0.01
// A press that moves less than this (px) is a tap, not a drag.
const TAP_SLOP = 8

// Figma: "Tela Animal selecionado - animal selected".
export default function CreatureScreen() {
  const { state, goTo } = useGame()
  const texts = useTexts()
  const creature = getCreature(state.currentCreatureId)
  const points = creature ? getCuriosityPoints(creature) : []
  const [openPointId, setOpenPointId] = useState(null)
  const [seenPointIds, setSeenPointIds] = useState([])
  // Counts taps on a locked BACK (0 = notice hidden); a new value replays it.
  const [backNotice, setBackNotice] = useState(0)
  const rotation = useRef(0)
  const drag = useRef({ pointers: new Set(), lastX: 0, moved: 0 })

  const curiosityOf = (pointId) => {
    const custom = texts.creatures[creature.id].curiosities?.[pointId]
    const title = custom?.title ?? texts.curiosity.titles[pointId]
    const text = custom?.text ?? texts.curiosity.placeholderText(texts.creatures[creature.id].subject, texts.curiosity.about[pointId])
    return { title, text }
  }

  const openPoint = (pointId) => {
    setOpenPointId(pointId)
    setSeenPointIds((seen) => (seen.includes(pointId) ? seen : [...seen, pointId]))
  }

  const openNextPoint = () => {
    const index = points.findIndex((point) => point.id === openPointId)
    openPoint(points[(index + 1) % points.length].id)
  }

  // Drag anywhere to spin the model; a tap on empty space closes the card.
  const handlePointerDown = (event) => {
    drag.current.pointers.add(event.pointerId)
    drag.current.lastX = event.clientX
    drag.current.moved = 0
  }

  const handlePointerMove = (event) => {
    const current = drag.current
    // Two fingers = pinch zoom (OrbitControls), not a spin.
    if (!current.pointers.has(event.pointerId) || current.pointers.size !== 1) return
    const deltaX = event.clientX - current.lastX
    rotation.current += deltaX * ROTATION_SPEED
    current.moved += Math.abs(deltaX)
    current.lastX = event.clientX
  }

  const handlePointerUp = (event) => {
    const current = drag.current
    const wasTap = current.pointers.size === 1 && current.moved < TAP_SLOP
    current.pointers.delete(event.pointerId)
    if (wasTap && !event.target.closest('.curiosity-point')) setOpenPointId(null)
  }

  const openCuriosity = openPointId && curiosityOf(openPointId)

  // BACK works only after the child opened a few curiosity points.
  const pointsMissing = Math.max(0, Math.min(MIN_POINTS_TO_LEAVE, points.length) - seenPointIds.length)
  const showBackNotice = backNotice > 0 && pointsMissing > 0

  const handleBack = () => {
    if (pointsMissing === 0) goTo(SCREENS.PANEL)
    else setBackNotice((count) => count + 1)
  }

  useEffect(() => {
    if (backNotice === 0) return
    const timer = setTimeout(() => setBackNotice(0), BACK_NOTICE_MS)
    return () => clearTimeout(timer)
  }, [backNotice])

  return (
    <Stage
      className="creature-screen"
      background={
        <>
          <img className="screen__background" src={jungleBackgroundNoLeaves} alt="" />
          <div className="creature-screen__shade" />
          {creature?.modelUrl && (
            <div
              className="creature-screen__scene"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onPointerLeave={handlePointerUp}
            >
              <Canvas camera={{ position: [0, 0.3, 2.6], fov: 50 }}>
                <ambientLight intensity={1.5 * (creature.modelBrightness ?? 1)} />
                <directionalLight position={[8, 2, 7]} intensity={creature.modelBrightness ?? 1} />
                <Suspense fallback={null}>
                  <CreatureModel
                    url={creature.modelUrl}
                    rotation={creature.modelRotation}
                    poseTime={creature.modelPoseTime}
                    paint={creature.modelPaint}
                    rotationRef={rotation}
                    points={points}
                    renderPoint={(point) => (
                      <CuriosityPoint
                        label={texts.curiosity.pointLabel(curiosityOf(point.id).title)}
                        seen={seenPointIds.includes(point.id)}
                        open={point.id === openPointId}
                        onPress={() => openPoint(point.id)}
                      />
                    )}
                  />
                </Suspense>
                <OrbitControls enableRotate={false} enablePan={false} minDistance={2} maxDistance={6} />
              </Canvas>
            </div>
          )}
        </>
      }
    >
      <h1 className="visually-hidden">{creature && texts.creatures[creature.id].name}</h1>

      {!creature?.modelUrl && <p className="creature-screen__coming-soon">{texts.creature.modelComingSoon}</p>}

      {creature?.modelCredit && (
        <p className="creature-screen__credit">{texts.creature.modelCredit(creature.modelCredit)}</p>
      )}

      <BackButton
        key={`back-${backNotice}`}
        className={`creature-screen__back ${showBackNotice ? 'creature-screen__back--locked' : ''}`}
        label={texts.creature.backButton}
        onPress={handleBack}
        // Locked (points still to open): an alert instead of the pop.
        sound={pointsMissing > 0 ? 'alert' : 'click'}
      />

      {/* Opposite corner from BACK, so it does not cover the button. */}
      {showBackNotice && (
        <WoodNotice
          key={backNotice}
          className="creature-screen__notice"
          title={texts.creature.backLocked.title}
          text={texts.creature.backLocked.text(pointsMissing)}
        />
      )}

      {openCuriosity && (
        <CuriosityCard
          key={openPointId}
          className="creature-screen__card"
          title={openCuriosity.title}
          text={openCuriosity.text}
          nextLabel={texts.curiosity.nextButton}
          onNext={openNextPoint}
        />
      )}
    </Stage>
  )
}
