'use client';

import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { AppState, Language, FontFamily, Module } from '@/types';

const AppContext = createContext<AppState | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [fontFamily, setFontFamilyState] = useState<FontFamily>('inter');
  const [logoUrl, setLogoUrlState] = useState<string | null>(null);
  const [activeModule, setActiveModuleState] = useState<Module>('dashboard');

  const setLanguage = useCallback((lang: Language) => setLanguageState(lang), []);
  const setFontFamily = useCallback((font: FontFamily) => {
    setFontFamilyState(font);
    document.documentElement.setAttribute('data-font', font);
  }, []);
  const setLogoUrl = useCallback((url: string | null) => setLogoUrlState(url), []);
  const setActiveModule = useCallback((mod: Module) => setActiveModuleState(mod), []);

  return (
    <AppContext.Provider value={{ language, fontFamily, logoUrl, activeModule, setLanguage, setFontFamily, setLogoUrl, setActiveModule }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within ThemeProvider');
  return ctx;
}
