// Contexts/LanguageContext.tsx
import React, { createContext, ReactNode, useState, useMemo } from 'react';
import { i18n } from '../components/translations';

type LanguageContextType = {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
};

export const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key,
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState('en');

  // Sync state with i18n instance
  i18n.locale = language;

  const setLanguage = (lang: string) => {
    i18n.locale = lang;
    setLanguageState(lang);
  };

  const contextValue = useMemo(() => ({
    language,
    setLanguage,
    t: (key: string) => i18n.t(key),
  }), [language]);

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};