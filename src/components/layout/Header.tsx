import { ThemeToggle } from '../ui/ThemeToggle';
import { LocalStorageManager } from '../ui/LocalStorageManager';
import type { ThemeName } from '../../types/document';

type HeaderProps = {
  theme: ThemeName;
  onNew: () => void;
  onSave: () => void;
  onLoad: () => void;
  onImport: () => void;
  onExport: () => void;
  onToggleTheme: () => void;
};

export function Header({
  theme,
  onNew,
  onSave,
  onLoad,
  onImport,
  onExport,
  onToggleTheme,
}: HeaderProps) {
  return (
    <header className="app-header window-panel">
      <div className="window-titlebar">
        <div className="traffic-lights" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="window-title">retro-rich-text-studio.exe</span>
      </div>

      <div className="header-content">
        <div>
          <p className="eyebrow">Old web productivity suite</p>
          <h1>Retro Rich Text Studio</h1>
          <p className="subtitle">Editor rich text moderno com interface nostálgica de desktop antigo.</p>
        </div>

        <nav className="header-actions" aria-label="Ações principais do documento">
          <LocalStorageManager
            onNew={onNew}
            onSave={onSave}
            onLoad={onLoad}
            onImport={onImport}
            onExport={onExport}
          />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </nav>
      </div>
    </header>
  );
}
