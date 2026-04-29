import { useMemo, useState } from 'react';
import { exportContent, getExportFileName } from '../../lib/exporters';
import type { EditorSnapshot, ExportFormat } from '../../types/document';

type ExportModalProps = {
  isOpen: boolean;
  snapshot: EditorSnapshot;
  onClose: () => void;
};

const exportFormats: Array<{ label: string; value: ExportFormat }> = [
  { label: 'HTML', value: 'html' },
  { label: 'Markdown', value: 'markdown' },
  { label: 'JSON', value: 'json' },
  { label: 'Texto puro', value: 'text' },
];

export function ExportModal({ isOpen, snapshot, onClose }: ExportModalProps) {
  const [format, setFormat] = useState<ExportFormat>('html');
  const exportedContent = useMemo(() => exportContent(snapshot, format), [snapshot, format]);

  if (!isOpen) return null;

  async function copyToClipboard() {
    await navigator.clipboard.writeText(exportedContent);
    window.alert('Conteúdo copiado para a área de transferência.');
  }

  function downloadFile() {
    const blob = new Blob([exportedContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = getExportFileName(format);
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal-window window-panel" role="dialog" aria-modal="true" aria-labelledby="export-title">
        <div className="window-titlebar">
          <span className="window-title">export.dialog</span>
          <button type="button" className="titlebar-close" onClick={onClose} aria-label="Fechar modal">×</button>
        </div>

        <div className="modal-content">
          <h2 id="export-title">Exportar conteúdo</h2>
          <p className="muted">Escolha o formato e copie ou baixe o conteúdo gerado.</p>

          <div className="segmented-control" role="tablist" aria-label="Formatos de exportação">
            {exportFormats.map((item) => (
              <button
                type="button"
                key={item.value}
                className={format === item.value ? 'active' : ''}
                onClick={() => setFormat(item.value)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <textarea className="export-output" readOnly value={exportedContent} />

          <div className="modal-actions">
            <button type="button" className="retro-button" onClick={copyToClipboard}>Copiar</button>
            <button type="button" className="retro-button" onClick={downloadFile}>Baixar arquivo</button>
            <button type="button" className="retro-button accent" onClick={onClose}>Concluir</button>
          </div>
        </div>
      </section>
    </div>
  );
}
