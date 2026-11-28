import { stripPunctuation, tokenize } from '../src/lib/text';
import { buildUrl, clearTranslationCache, parseTranslateResponse, translate } from '../src/lib/translate';

describe('stripPunctuation', () => {
  it('removes surrounding punctuation and quotes', () => {
    expect(stripPunctuation('"Hello,')).toBe('Hello');
    expect(stripPunctuation('umbrella?"')).toBe('umbrella');
    expect(stripPunctuation('(end).')).toBe('end');
  });
  it('keeps inner apostrophes and hyphens', () => {
    expect(stripPunctuation("don't!")).toBe("don't");
    expect(stripPunctuation('well-known,')).toBe('well-known');
  });
  it('returns empty for pure punctuation', () => {
    expect(stripPunctuation('--')).toBe('');
    expect(stripPunctuation('...')).toBe('');
  });
});

describe('tokenize', () => {
  it('keeps whitespace so text reassembles exactly', () => {
    const s = 'Hi there,\nfriend.';
    const t = tokenize(s);
    expect(t.map((x) => x.text).join('')).toBe(s);
    expect(t.filter((x) => x.isWord).map((x) => x.text)).toEqual(['Hi', 'there,', 'friend.']);
  });
});

describe('parseTranslateResponse', () => {
  it('joins all segments', () => {
    const json = [[['Merhaba ', 'Hello ', null], ['dünya', 'world', null]], null, 'en'];
    expect(parseTranslateResponse(json)).toBe('Merhaba dünya');
  });
  it('throws on malformed or empty responses', () => {
    expect(() => parseTranslateResponse(null)).toThrow();
    expect(() => parseTranslateResponse({})).toThrow();
    expect(() => parseTranslateResponse([[]])).toThrow();
    expect(() => parseTranslateResponse([[[null]]])).toThrow();
  });
});

describe('translate', () => {
  const realFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = realFetch;
    clearTranslationCache();
  });

  it('builds the expected url', () => {
    expect(buildUrl('a b', 'tr')).toBe(
      'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=tr&dt=t&q=a%20b'
    );
  });

  it('caches successful results', async () => {
    const f = jest.fn().mockResolvedValue({ ok: true, json: async () => [[['Merhaba', 'Hello']]] });
    globalThis.fetch = f as unknown as typeof fetch;
    expect(await translate('Hello', 'tr')).toBe('Merhaba');
    expect(await translate('Hello', 'tr')).toBe('Merhaba');
    expect(f).toHaveBeenCalledTimes(1);
  });

  it('rejects on HTTP error and does not cache it', async () => {
    const f = jest.fn().mockResolvedValue({ ok: false, status: 429 });
    globalThis.fetch = f as unknown as typeof fetch;
    await expect(translate('Hello', 'fr')).rejects.toThrow();
    await expect(translate('Hello', 'fr')).rejects.toThrow();
    expect(f).toHaveBeenCalledTimes(2);
  });
});
