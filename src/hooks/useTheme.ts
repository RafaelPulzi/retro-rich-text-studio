import { useEffect, useState } from 'react';
import { loadTheme, saveTheme } from '../lib/storage';
import type { ThemeName } from '../types/document';

export function useTheme() {
  const [theme, setTheme] = useState<ThemeName>(() => loadTheme() ?? 'retro-light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveTheme(theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === 'retro-light' ? 'terminal-dark' : 'retro-light'));
  }

  return { theme, toggleTheme };
}
