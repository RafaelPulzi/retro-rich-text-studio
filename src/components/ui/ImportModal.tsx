import { useState } from 'react';
import { importContent } from '../../lib/exporters';
import type { ImportFormat } from '../../types/document';

type ImportModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onImport: (html: string) => void;
};

const importFormats: Array<{ label: string; value: ImportFormat }> = [
  { label: 'HTML', value: 'html' },
  { label: 'Markdown', value: 'markdown' },
  { label: 'Texto puro', value: 'text' },
];

export function ImportModal({ isOpen, onClose, onImport }: ImportModalProps) {
  const [format, setFormat] = useState<ImportFormat>('html');
  const [value, setValue] = useState('');

  if (!isOpen) return null;

  function handleImport() {
    onImport(importContent(value, format));
    setValue('');
    onClose();
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal-window window-panel" role="dialog" aria-modal="true" aria-labelledby="import-title">
        <div className="window-titlebar">
          <span className="window-title">import.dialog</span>
          <button type="button" className="titlebar-close" onClick={onClose} aria-label="Fechar modal">×</button>
        </div>

        <div className="modal-content">
          <h2 id="import-title">Importar conteúdo</h2>
          <p className="muted">Cole HTML, Markdown ou texto puro para substituir o documento atual.</p>

          <div className="segmented-control" role="tablist" aria-label="Formatos de importação">
            {importFormats.map((item) => (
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

          <textarea
            className="export-output"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Cole o conteúdo aqui..."
          />

          <div className="modal-actions">
            <button type="button" className="retro-button" onClick={onClose}>Cancelar</button>
            <button type="button" className="retro-button accent" onClick={handleImport}>Importar</button>
          </div>
        </div>
      </section>
    </div>
  );
}
