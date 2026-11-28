const ENDPOINT = 'https://translate.googleapis.com/translate_a/single';
const TIMEOUT_MS = 10000;

/** Parse the unofficial Google Translate response: result[0] is a list of segments, segment[0] the translation. */
export function parseTranslateResponse(json: unknown): string {
  if (!Array.isArray(json) || !Array.isArray(json[0])) {
    throw new Error('Unexpected translation response');
  }
  const text = (json[0] as unknown[])
    .map((seg) => (Array.isArray(seg) && typeof seg[0] === 'string' ? seg[0] : ''))
    .join('')
    .trim();
  if (!text) throw new Error('Empty translation');
  return text;
}

export function buildUrl(text: string, target: string): string {
  return `${ENDPOINT}?client=gtx&sl=en&tl=${encodeURIComponent(target)}&dt=t&q=${encodeURIComponent(text)}`;
}

const cache = new Map<string, string>();

export function clearTranslationCache(): void {
  cache.clear();
}

export async function translate(text: string, target: string): Promise<string> {
  const key = `${target}|${text}`;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(buildUrl(text, target), { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const result = parseTranslateResponse(await res.json());
    cache.set(key, result);
    return result;
  } finally {
    clearTimeout(timer);
  }
}
