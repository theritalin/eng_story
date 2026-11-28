import AsyncStorage from '@react-native-async-storage/async-storage';

const LANG_KEY = 'language';
const pageKey = (title: string) => `page:${title}`;

export async function loadLanguage(): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(LANG_KEY);
  } catch {
    return null;
  }
}

export async function saveLanguage(code: string): Promise<void> {
  try {
    await AsyncStorage.setItem(LANG_KEY, code);
  } catch {
    // preference not persisted; app keeps working for this session
  }
}

export async function loadPage(title: string, pageCount: number): Promise<number> {
  try {
    const raw = await AsyncStorage.getItem(pageKey(title));
    const n = raw === null ? 0 : parseInt(raw, 10);
    return Number.isInteger(n) && n >= 0 && n < pageCount ? n : 0;
  } catch {
    return 0;
  }
}

export async function savePage(title: string, page: number): Promise<void> {
  try {
    await AsyncStorage.setItem(pageKey(title), String(page));
  } catch {
    // ignore
  }
}
