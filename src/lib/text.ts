/** Remove leading/trailing punctuation and symbols; keeps inner apostrophes/hyphens. */
export function stripPunctuation(word: string): string {
  return word.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
}

export interface Token {
  text: string;
  /** true when the token is a word (not whitespace) */
  isWord: boolean;
}

/** Split a page into word and whitespace tokens, preserving line breaks. */
export function tokenize(page: string): Token[] {
  return page
    .split(/(\s+)/)
    .filter((t) => t.length > 0)
    .map((t) => ({ text: t, isWord: !/^\s+$/.test(t) }));
}
