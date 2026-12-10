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
  ...LANGUAGES.map((language) => language.flag),
]

export const PRELOAD_MODELS = CREATURES.map((creature) => creature.modelUrl)
