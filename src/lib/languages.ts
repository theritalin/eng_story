export interface Language {
  code: string;
  name: string;
  native: string;
}

export const LANGUAGES: Language[] = [
  { code: 'tr', name: 'Turkish', native: 'Türkçe' },
  { code: 'ga', name: 'Irish', native: 'Gaeilge' },
  { code: 'zh-CN', name: 'Chinese', native: '中文' },
  { code: 'it', name: 'Italian', native: 'Italiano' },
  { code: 'ar', name: 'Arabic', native: 'العربية' },
  { code: 'ja', name: 'Japanese', native: '日本語' },
  { code: 'ru', name: 'Russian', native: 'Русский' },
  { code: 'fr', name: 'French', native: 'Français' },
  { code: 'es', name: 'Spanish', native: 'Español' },
  { code: 'el', name: 'Greek', native: 'Ελληνικά' },
];

export function findLanguage(code: string | null): Language | undefined {
  return LANGUAGES.find((l) => l.code === code);
}
