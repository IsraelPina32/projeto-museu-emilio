import { CREATURES } from './creatures.js'
import { LANGUAGES } from '../i18n/languages.js'
import beastsLogo from '../assets/images/beasts-logo.png'
import beastsSubtitle from '../assets/images/beasts-subtitle.png'
import closeButton from '../assets/images/close-button.png'
import gearButton from '../assets/images/gear-button.png'
import jungleBackground from '../assets/images/jungle-background.jpg'
import logoGovFederalOutlined from '../assets/images/logo-gov-federal-outlined.png'
import logoMuseuGoeldi from '../assets/images/logo-museu-goeldi.png'
import sideShadow from '../assets/images/side-shadow.png'
import woodButton from '../assets/images/wood-button.png'
import woodSign from '../assets/images/wood-sign.png'
import creatureCard from '../assets/images/creature-card.png'
import jungleBackgroundNoLeaves from '../assets/images/jungle-background-no-leaves.png'
import padlock from '../assets/images/padlock.png'
import panelFrame from '../assets/images/panel-frame.png'
import panelTitleSign from '../assets/images/panel-title-sign.png'
import trophy from '../assets/images/trophy.svg'
import timerDisplay from '../assets/images/timer-display.png'
import timerHand from '../assets/images/timer-hand.png'
import timerShadow from '../assets/images/timer-shadow.png'
import timerShine from '../assets/images/timer-shine.png'

// Everything the loading screen fetches before the game starts.
export const PRELOAD_IMAGES = [
  beastsLogo,
  beastsSubtitle,
  closeButton,
  gearButton,
  jungleBackground,
  logoGovFederalOutlined,
  logoMuseuGoeldi,
  sideShadow,
  woodButton,
  woodSign,
  creatureCard,
  jungleBackgroundNoLeaves,
  padlock,
  panelFrame,
  panelTitleSign,
  trophy,
  timerDisplay,
  timerHand,
  timerShadow,
  timerShine,
  ...LANGUAGES.map((language) => language.flag),
  ...CREATURES.map((creature) => creature.silhouette),
  ...CREATURES.map((creature) => creature.revealed).filter(Boolean),
]

export const PRELOAD_MODELS = CREATURES.map((creature) => creature.modelUrl).filter(Boolean)
