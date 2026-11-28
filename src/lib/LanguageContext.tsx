import { createContext, useContext } from 'react';

interface Ctx {
  language: string | null;
  setLanguage: (code: string) => void;
}

export const LanguageContext = createContext<Ctx>({ language: null, setLanguage: () => {} });
export const useLanguage = () => useContext(LanguageContext);
