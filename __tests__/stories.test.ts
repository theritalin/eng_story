import stories from '../assets/stories.json';

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

describe('assets/stories.json', () => {
  it('is a non-empty array', () => {
    expect(Array.isArray(stories)).toBe(true);
    expect(stories.length).toBeGreaterThan(0);
  });

  it('every story matches the schema', () => {
    (stories as unknown[]).forEach((s: any, i) => {
      const where = `story #${i}`;
      expect({ where, ok: typeof s.title === 'string' && s.title.trim() !== '' }).toEqual({ where, ok: true });
      expect({ where, ok: typeof s.author === 'string' && s.author.trim() !== '' }).toEqual({ where, ok: true });
      expect({ where, level: LEVELS.includes(s.level) }).toEqual({ where, level: true });
      expect(Array.isArray(s.body)).toBe(true);
      expect(s.body.length).toBeGreaterThan(0);
      s.body.forEach((p: unknown) => {
        expect(typeof p).toBe('string');
        expect((p as string).trim().length).toBeGreaterThan(0);
      });
    });
  });

  it('titles are unique (page progress is keyed by title)', () => {
    const titles = (stories as { title: string }[]).map((s) => s.title);
    expect(new Set(titles).size).toBe(titles.length);
  });
});
