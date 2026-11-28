export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export const LEVELS: Level[] = ['Beginner', 'Intermediate', 'Advanced'];

export interface Story {
  title: string;
  author: string;
  level: Level;
  body: string[];
}
