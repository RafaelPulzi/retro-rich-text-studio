import type { JSONContent } from '@tiptap/react';

export type ExportFormat = 'html' | 'markdown' | 'json' | 'text';

export type ImportFormat = 'html' | 'markdown' | 'text';

export type HeadingItem = {
  id: string;
  level: number;
  text: string;
};

export type EditorSnapshot = {
  html: string;
  text: string;
  json: JSONContent;
  words: number;
  characters: number;
  headings: HeadingItem[];
};

export type LocalDocument = {
  html: string;
  updatedAt: string;
};

export type ThemeName = 'retro-light' | 'terminal-dark';
