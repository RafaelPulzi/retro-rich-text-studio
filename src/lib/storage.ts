import type { LocalDocument, ThemeName } from '../types/document';

const DOCUMENT_KEY = 'retro-rich-text-studio:document';
const THEME_KEY = 'retro-rich-text-studio:theme';

export function saveDocument(document: LocalDocument) {
  try {
    localStorage.setItem(DOCUMENT_KEY, JSON.stringify(document));
  } catch (error) {
    console.error('Failed to save document locally:', error);
    window.alert('Não foi possível salvar o documento localmente.');
  }
}

export function loadDocument(): LocalDocument | null {
  try {
    const rawDocument = localStorage.getItem(DOCUMENT_KEY);
    if (!rawDocument) return null;

    const parsed = JSON.parse(rawDocument) as LocalDocument;
    if (!parsed.html || !parsed.updatedAt) return null;

    return parsed;
  } catch (error) {
    console.error('Failed to load document:', error);
    return null;
  }
}

export function saveTheme(theme: ThemeName) {
  localStorage.setItem(THEME_KEY, theme);
}

export function loadTheme(): ThemeName | null {
  const theme = localStorage.getItem(THEME_KEY);
  if (theme === 'retro-light' || theme === 'terminal-dark') return theme;
  return null;
}
