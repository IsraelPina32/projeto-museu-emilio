import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import CreatureModel from '../components/CreatureModel.jsx'
import WoodButton from '../components/WoodButton.jsx'
import { getCreature } from '../game/creatures.js'
import { SCREENS } from '../game/gameState.js'
import { useGame, useTexts } from '../game/useGame.js'
import jungleBackground from '../assets/images/jungle-background.jpg'
import './CreatureScreen.css'

// Temporary: shows the creature's 3D model until the real creature screen
// (curiosity points, Figma back button) is built.
export default function CreatureScreen() {
  const { state, goTo } = useGame()
  const texts = useTexts()
  const creature = getCreature(state.currentCreatureId)

  return (
    <div className="creature-screen">
      <img className="screen__background" src={jungleBackground} alt="" />
      <h1 className="creature-screen__name">{creature && texts.creatures[creature.id].name}</h1>

      {creature?.modelUrl ? (
        <Canvas className="creature-screen__canvas">
          <ambientLight intensity={1.5} />
          <directionalLight position={[8, 2, 7]} />
          <Suspense fallback={null}>
            <CreatureModel url={creature.modelUrl} />
          </Suspense>
          <OrbitControls enableRotate={false} enablePan={false} />
        </Canvas>
      ) : (
        <p className="creature-screen__coming-soon">{texts.creature.modelComingSoon}</p>
      )}

      <WoodButton
        className="creature-screen__back"
        label={texts.creature.backButton}
        onPress={() => goTo(SCREENS.PANEL)}
      />
    </div>
  )
}
