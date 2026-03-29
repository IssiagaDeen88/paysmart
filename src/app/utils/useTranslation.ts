import { useSettings } from '../context/SettingsContext';
import { translations, Translation } from './translations';

export function useTranslation() {
  const { language } = useSettings();
  const t: Translation = translations[language];
  return t;
}
