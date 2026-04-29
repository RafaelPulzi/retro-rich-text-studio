import { useMemo, useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import { Header } from './components/layout/Header';
import { RichTextEditor } from './components/editor/RichTextEditor';
import { PreviewPanel } from './components/preview/PreviewPanel';
import { ExportModal } from './components/ui/ExportModal';
import { ImportModal } from './components/ui/ImportModal';
import { StatsPanel } from './components/ui/StatsPanel';
import { useTheme } from './hooks/useTheme';
import { loadDocument, saveDocument } from './lib/storage';
import { createSnapshotFromHtml } from './lib/snapshot';
import { STARTER_CONTENT } from './data/starterContent';
import type { EditorSnapshot } from './types/document';

export default function App() {
  const storedDocument = useMemo(() => loadDocument(), []);
  const [documentContent, setDocumentContent] = useState(storedDocument?.html ?? STARTER_CONTENT);
  const [editorVersion, setEditorVersion] = useState(0);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(storedDocument?.updatedAt ?? null);
  const [snapshot, setSnapshot] = useState<EditorSnapshot>(() => createSnapshotFromHtml(documentContent));
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  function handleSnapshotChange(nextSnapshot: EditorSnapshot) {
    setSnapshot(nextSnapshot);
    setDocumentContent(nextSnapshot.html);
  }

  function handleSave() {
    const updatedAt = new Date().toISOString();
    saveDocument({ html: snapshot.html, updatedAt });
    setLastSavedAt(updatedAt);
  }

  function handleLoad() {
    const saved = loadDocument();
    if (!saved) {
      window.alert('Nenhum documento salvo localmente foi encontrado.');
      return;
    }

    setDocumentContent(saved.html);
    setSnapshot(createSnapshotFromHtml(saved.html));
    setLastSavedAt(saved.updatedAt);
    setEditorVersion((version) => version + 1);
  }

  function handleNewDocument() {
    const shouldReset = window.confirm(
      'Criar um novo documento irá substituir o conteúdo atual da tela. Deseja continuar?',
    );

    if (!shouldReset) return;

    setDocumentContent(STARTER_CONTENT);
    setSnapshot(createSnapshotFromHtml(STARTER_CONTENT));
    setEditorVersion((version) => version + 1);
  }

  function handleImport(html: string) {
    setDocumentContent(html);
    setSnapshot(createSnapshotFromHtml(html));
    setEditorVersion((version) => version + 1);
  }

  return (
    <AppShell>
      <Header
        theme={theme}
        onNew={handleNewDocument}
        onSave={handleSave}
        onLoad={handleLoad}
        onExport={() => setIsExportOpen(true)}
        onImport={() => setIsImportOpen(true)}
        onToggleTheme={toggleTheme}
      />

      <main className="studio-grid" aria-label="Área principal do Retro Rich Text Studio">
        <RichTextEditor
          key={editorVersion}
          content={documentContent}
          onSnapshotChange={handleSnapshotChange}
        />
        <PreviewPanel html={snapshot.html} />
        <StatsPanel snapshot={snapshot} lastSavedAt={lastSavedAt} />
      </main>

      <ExportModal
        snapshot={snapshot}
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
      />

      <ImportModal
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        onImport={handleImport}
      />
    </AppShell>
  );
}
