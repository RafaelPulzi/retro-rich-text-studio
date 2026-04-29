import { EditorContent, useEditor } from '@tiptap/react';
import { useEffect } from 'react';
import { Toolbar } from '../toolbar/Toolbar';
import { editorExtensions } from '../../lib/editorExtensions';
import { createSnapshotFromHtml } from '../../lib/snapshot';
import type { EditorSnapshot } from '../../types/document';

type RichTextEditorProps = {
  content: string;
  onSnapshotChange: (snapshot: EditorSnapshot) => void;
};

export function RichTextEditor({ content, onSnapshotChange }: RichTextEditorProps) {
  const editor = useEditor({
    extensions: editorExtensions,
    content,
    editorProps: {
      attributes: {
        class: 'richtext-content editor-surface',
        'aria-label': 'Editor rich text',
      },
    },
    onCreate: ({ editor: createdEditor }) => {
      onSnapshotChange(
        createSnapshotFromHtml(createdEditor.getHTML(), createdEditor.getJSON()),
      );
    },
    onUpdate: ({ editor: updatedEditor }) => {
      onSnapshotChange(
        createSnapshotFromHtml(updatedEditor.getHTML(), updatedEditor.getJSON()),
      );
    },
  });

  useEffect(() => {
    if (!editor) return;

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (editor.getText().trim().length === 0) return;
      event.preventDefault();
      event.returnValue = '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [editor]);

  return (
    <section className="editor-panel window-panel" aria-label="Painel do editor">
      <div className="window-titlebar">
        <span className="window-title">editor.workspace</span>
      </div>

      {editor ? <Toolbar editor={editor} /> : null}

      <div className="editor-scroll-area">
        <EditorContent editor={editor} />
      </div>
    </section>
  );
}
