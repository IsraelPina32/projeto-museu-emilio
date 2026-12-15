import ptBR from './pt-BR.js'
import en from './en.js'
import es from './es.js'
import zh from './zh.js'
import flagBrazil from '../assets/images/flag-brazil.png'
import flagUk from '../assets/images/flag-uk.svg'
import flagSpain from '../assets/images/flag-spain.svg'
import flagChina from '../assets/images/flag-china.svg'

// Languages offered in the language modal. `label` is shown in the
// language's own name, so it is not translated. `artText` marks the language
// of the texts painted inside images (start subtitle, panel sign); other
// languages show those texts as live text instead.
export const LANGUAGES = [
  { code: 'pt-BR', label: 'Português', flag: flagBrazil, texts: ptBR, artText: true },
  { code: 'en', label: 'English', flag: flagUk, texts: en },
  { code: 'es', label: 'Español', flag: flagSpain, texts: es },
  { code: 'zh-CN', label: '中文', flag: flagChina, texts: zh },
]

export const DEFAULT_LANGUAGE = 'pt-BR'

export function getLanguage(code) {
  return LANGUAGES.find((language) => language.code === code) ?? LANGUAGES[0]
}
