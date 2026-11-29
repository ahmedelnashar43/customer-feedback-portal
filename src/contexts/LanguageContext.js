import React, { createContext, useContext, useEffect, useState } from 'react';
import { LANGUAGES } from 'utils/i18n';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    // Get language from localStorage or default to English
    const saved = localStorage.getItem('userLanguage');
    return saved || LANGUAGES.EN;
  });

  useEffect(() => {
    localStorage.setItem('userLanguage', language);
    // Set document direction for RTL languages
    document.documentElement.dir = language === LANGUAGES.AR ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
