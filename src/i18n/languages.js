import ptBR from './pt-BR.js'
import flagBrazil from '../assets/images/flag-brazil.png'

// Languages offered in the language modal. `label` is shown in the
// language's own name, so it is not translated.
export const LANGUAGES = [
  { code: 'pt-BR', label: 'Português', flag: flagBrazil, texts: ptBR },
]

export const DEFAULT_LANGUAGE = 'pt-BR'

export function getLanguage(code) {
  return LANGUAGES.find((language) => language.code === code) ?? LANGUAGES[0]
}
