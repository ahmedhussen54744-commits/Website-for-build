import { useLanguage } from '@/contexts/LanguageContext';
import bn from './bn';
import en from './en';

const translations: Record<string, Record<string, string>> = {
  bn,
  en,
};

export const useTranslation = () => {
  const { language } = useLanguage();

  const t = (key: string): string => {
    return translations[language]?.[key] || translations['en']?.[key] || key;
  };

  return { t, language };
};
