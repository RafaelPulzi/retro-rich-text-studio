import type { EditorSnapshot } from '../../types/document';

type StatsPanelProps = {
  snapshot: EditorSnapshot;
  lastSavedAt: string | null;
};

function formatDate(value: string | null): string {
  if (!value) return 'Ainda não salvo';
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(value));
}

export function StatsPanel({ snapshot, lastSavedAt }: StatsPanelProps) {
  return (
    <aside className="stats-panel window-panel" aria-label="Painel lateral de estatísticas">
      <div className="window-titlebar">
        <span className="window-title">document.stats</span>
      </div>

      <div className="stats-content">
        <section>
          <h2>Estatísticas</h2>
          <dl className="stat-list">
            <div><dt>Palavras</dt><dd>{snapshot.words}</dd></div>
            <div><dt>Caracteres</dt><dd>{snapshot.characters}</dd></div>
            <div><dt>Headings</dt><dd>{snapshot.headings.length}</dd></div>
            <div><dt>Último salvamento</dt><dd>{formatDate(lastSavedAt)}</dd></div>
          </dl>
        </section>

        <section>
          <h2>Estrutura</h2>
          {snapshot.headings.length > 0 ? (
            <ol className="heading-map">
              {snapshot.headings.map((heading) => (
                <li key={heading.id} style={{ paddingLeft: `${(heading.level - 1) * 10}px` }}>
                  H{heading.level} · {heading.text}
                </li>
              ))}
            </ol>
          ) : (
            <p className="muted">Nenhum heading encontrado.</p>
          )}
        </section>

        <section>
          <h2>Formatos</h2>
          <div className="format-chips">
            <span>HTML</span>
            <span>Markdown</span>
            <span>JSON</span>
            <span>Texto</span>
          </div>
        </section>

        <section>
          <h2>Atalhos</h2>
          <ul className="shortcut-list">
            <li><kbd>Ctrl</kbd> + <kbd>B</kbd> Negrito</li>
            <li><kbd>Ctrl</kbd> + <kbd>I</kbd> Itálico</li>
            <li><kbd>Ctrl</kbd> + <kbd>U</kbd> Sublinhado</li>
            <li><kbd>Ctrl</kbd> + <kbd>Z</kbd> Desfazer</li>
          </ul>
        </section>
      </div>
    </aside>
  );
}
