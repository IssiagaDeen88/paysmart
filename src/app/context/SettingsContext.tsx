import React, { createContext, useContext, useEffect, useState } from 'react';

type Language = 'en' | 'fr' | 'es' | 'ar';
type Theme = 'light' | 'dark' | 'system';

interface SettingsContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

// Fonction utilitaire pour appliquer le thème
const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  
  if (theme === 'system') {
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  } else if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
};

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('app-language');
      return (saved as Language) || 'fr';
    } catch {
      return 'fr';
    }
  });

  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('app-theme');
      return (saved as Theme) || 'system';
    } catch {
      return 'system';
    }
  });

  // Appliquer le thème au chargement et quand il change
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // Appliquer le thème initial au montage
  useEffect(() => {
    applyTheme(theme);
    document.documentElement.lang = language;
  }, []);

  // Sauvegarder la langue
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('app-language', lang);
    document.documentElement.lang = lang;
  };

  // Sauvegarder le thème et l'appliquer immédiatement
  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem('app-theme', newTheme);
    applyTheme(newTheme);
  };

  return (
    <SettingsContext.Provider value={{ language, setLanguage, theme, setTheme }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
