import { useRouter } from 'next/router'
import en from '../locales/en'
import de from '../locales/de'

const dictionaries = { en, de }

export function useTranslation() {
  const { locale } = useRouter()
  return dictionaries[locale] ?? en
}
