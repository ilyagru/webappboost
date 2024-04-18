import en from './locales/en.json'
import fr from './locales/fr.json'

export const LOCALES = ['en', 'fr'] as const

export type Locale = (typeof LOCALES)[number]

export { en, fr }
