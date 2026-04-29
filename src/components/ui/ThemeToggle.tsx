import type { ThemeName } from '../../types/document';

type ThemeToggleProps = {
  theme: ThemeName;
  onToggle: () => void;
};

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      className="retro-button theme-toggle"
      onClick={onToggle}
      title="Alternar tema"
      aria-label="Alternar entre tema claro retrô e tema escuro terminal"
    >
      {theme === 'retro-light' ? '☀ Claro' : '▣ Terminal'}
    </button>
  );
}
