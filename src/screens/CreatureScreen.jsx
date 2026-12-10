import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import CreatureModel from '../components/CreatureModel.jsx'
import WoodButton from '../components/WoodButton.jsx'
import { CREATURES } from '../game/creatures.js'
import { SCREENS } from '../game/gameState.js'
import { useGame, useTexts } from '../game/useGame.js'
import jungleBackground from '../assets/images/jungle-background.jpg'
import './CreatureScreen.css'

// Temporary: shows the only available model until the creature panel and the
// real creature screen are built from the Figma design.
export default function CreatureScreen() {
  const { goTo } = useGame()
  const texts = useTexts()

  return (
    <div className="creature-screen">
      <img className="screen__background" src={jungleBackground} alt="" />
      <Canvas className="creature-screen__canvas">
        <ambientLight intensity={1.5} />
        <directionalLight position={[8, 2, 7]} />
        <Suspense fallback={null}>
          <CreatureModel url={CREATURES[0].modelUrl} />
        </Suspense>
        <OrbitControls enableRotate={false} enablePan={false} />
      </Canvas>
      <WoodButton
        className="creature-screen__back"
        label={texts.creature.backButton}
        onPress={() => goTo(SCREENS.START)}
      />
    </div>
  )
}
