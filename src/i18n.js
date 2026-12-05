import { createContext, useContext, useEffect, useState } from 'react'
import * as data from './data.js'

// Cada texto bilingüe de data.js es { en, es }: aquí se deja solo el del idioma activo
const pick = (v, lang) => {
  if (Array.isArray(v)) return v.map((x) => pick(x, lang))
  if (!v || typeof v !== 'object') return v
  if ('en' in v) return v[lang]
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, pick(x, lang)]))
}
const content = { en: pick(data, 'en'), es: pick(data, 'es') }

export const LangContext = createContext({ lang: 'en', setLang: () => {} })
export const useLang = () => useContext(LangContext)
export const useContent = () => content[useLang().lang]

// Inglés por defecto; la elección se recuerda en este navegador
export function useLangState() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('lang') === 'es' ? 'es' : 'en'
    } catch {
      return 'en'
    }
  })
  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('lang', lang)
    } catch {
      // Sin almacenamiento (modo privado estricto): el idioma dura solo esta visita
    }
  }, [lang])
  return { lang, setLang }
}
