import type { Editor } from '@tiptap/react';
import { ToolbarButton } from './ToolbarButton';

type ToolbarProps = {
  editor: Editor;
};

function promptForUrl(message: string, fallback = 'https://') {
  const url = window.prompt(message, fallback);
  if (!url || !url.trim()) return null;
  return url.trim();
}

export function Toolbar({ editor }: ToolbarProps) {
  function setLink() {
    const previousUrl = editor.getAttributes('link').href as string | undefined;
    const url = promptForUrl('Digite a URL do link:', previousUrl ?? 'https://');

    if (!url) return;

    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }

  function insertImage() {
    const url = promptForUrl('Digite a URL da imagem:', 'https://images.unsplash.com/');
    if (!url) return;
    editor.chain().focus().setImage({ src: url, alt: 'Imagem adicionada por URL' }).run();
  }

  function insertCallout() {
    editor
      .chain()
      .focus()
      .insertContent('<div data-type="callout" data-variant="info"><p><strong>Aviso:</strong> escreva sua mensagem aqui.</p></div>')
      .run();
  }

  function insertSpoiler() {
    editor
      .chain()
      .focus()
      .insertContent('<details data-type="spoiler" data-title="Clique para revelar"><div><p>Conteúdo recolhível.</p></div></details>')
      .run();
  }

  function insertMention() {
    const label = window.prompt('Nome da menção:', 'editor');
    if (!label) return;
    editor.chain().focus().insertContent(`<span data-type="mention" data-id="${label}" data-label="${label}">@${label}</span>`).run();
  }

  function indentList() {
    editor.chain().focus().sinkListItem('listItem').run();
  }

  function outdentList() {
    editor.chain().focus().liftListItem('listItem').run();
  }

  return (
    <div className="toolbar" aria-label="Barra de ferramentas do editor">
      <div className="toolbar-group" aria-label="Texto">
        <span className="toolbar-label">Texto</span>
        <ToolbarButton label="B" title="Negrito" isActive={editor.isActive('bold')} onClick={() => editor.chain().focus().toggleBold().run()} />
        <ToolbarButton label="I" title="Itálico" isActive={editor.isActive('italic')} onClick={() => editor.chain().focus().toggleItalic().run()} />
        <ToolbarButton label="U" title="Sublinhado" isActive={editor.isActive('underline')} onClick={() => editor.chain().focus().toggleUnderline().run()} />
        <ToolbarButton label="S" title="Tachado" isActive={editor.isActive('strike')} onClick={() => editor.chain().focus().toggleStrike().run()} />
        <ToolbarButton label="`" title="Código inline" isActive={editor.isActive('code')} onClick={() => editor.chain().focus().toggleCode().run()} />
        <ToolbarButton label="⌫" title="Limpar formatação" onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()} />
      </div>

      <div className="toolbar-group" aria-label="Títulos e blocos">
        <span className="toolbar-label">Blocos</span>
        <ToolbarButton label="P" title="Parágrafo" isActive={editor.isActive('paragraph')} onClick={() => editor.chain().focus().setParagraph().run()} />
        {[1, 2, 3, 4].map((level) => (
          <ToolbarButton
            key={level}
            label={`H${level}`}
            title={`Título H${level}`}
            isActive={editor.isActive('heading', { level })}
            onClick={() => editor.chain().focus().toggleHeading({ level: level as 1 | 2 | 3 | 4 }).run()}
          />
        ))}
        <ToolbarButton label="❝" title="Citação" isActive={editor.isActive('blockquote')} onClick={() => editor.chain().focus().toggleBlockquote().run()} />
        <ToolbarButton label="{ }" title="Bloco de código" isActive={editor.isActive('codeBlock')} onClick={() => editor.chain().focus().toggleCodeBlock().run()} />
        <ToolbarButton label="―" title="Separador horizontal" onClick={() => editor.chain().focus().setHorizontalRule().run()} />
        <ToolbarButton label="↵" title="Quebra de linha" onClick={() => editor.chain().focus().setHardBreak().run()} />
      </div>

      <div className="toolbar-group" aria-label="Listas">
        <span className="toolbar-label">Listas</span>
        <ToolbarButton label="•" title="Lista com marcadores" isActive={editor.isActive('bulletList')} onClick={() => editor.chain().focus().toggleBulletList().run()} />
        <ToolbarButton label="1." title="Lista numerada" isActive={editor.isActive('orderedList')} onClick={() => editor.chain().focus().toggleOrderedList().run()} />
        <ToolbarButton label="☑" title="Lista de tarefas" isActive={editor.isActive('taskList')} onClick={() => editor.chain().focus().toggleTaskList().run()} />
        <ToolbarButton label="→" title="Recuar lista" onClick={indentList} />
        <ToolbarButton label="←" title="Remover recuo" onClick={outdentList} />
      </div>

      <div className="toolbar-group" aria-label="Alinhamento">
        <span className="toolbar-label">Alinhar</span>
        <ToolbarButton label="⟸" title="Alinhar à esquerda" isActive={editor.isActive({ textAlign: 'left' })} onClick={() => editor.chain().focus().setTextAlign('left').run()} />
        <ToolbarButton label="☰" title="Centralizar" isActive={editor.isActive({ textAlign: 'center' })} onClick={() => editor.chain().focus().setTextAlign('center').run()} />
        <ToolbarButton label="⟹" title="Alinhar à direita" isActive={editor.isActive({ textAlign: 'right' })} onClick={() => editor.chain().focus().setTextAlign('right').run()} />
        <ToolbarButton label="▤" title="Justificar" isActive={editor.isActive({ textAlign: 'justify' })} onClick={() => editor.chain().focus().setTextAlign('justify').run()} />
      </div>

      <div className="toolbar-group" aria-label="Inserções">
        <span className="toolbar-label">Inserir</span>
        <ToolbarButton label="🔗" title="Adicionar link" isActive={editor.isActive('link')} onClick={setLink} />
        <ToolbarButton label="⛓✕" title="Remover link" onClick={() => editor.chain().focus().unsetLink().run()} />
        <ToolbarButton label="🖼" title="Imagem por URL" onClick={insertImage} />
        <ToolbarButton label="▦" title="Inserir tabela" onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()} />
        <ToolbarButton label="+L" title="Adicionar linha abaixo" onClick={() => editor.chain().focus().addRowAfter().run()} />
        <ToolbarButton label="+C" title="Adicionar coluna depois" onClick={() => editor.chain().focus().addColumnAfter().run()} />
      </div>

      <div className="toolbar-group color-group" aria-label="Cores">
        <span className="toolbar-label">Cores</span>
        <label className="color-control" title="Cor do texto">
          <span>A</span>
          <input type="color" onChange={(event) => editor.chain().focus().setColor(event.target.value).run()} />
        </label>
        <label className="color-control" title="Cor de fundo / highlight">
          <span>▣</span>
          <input type="color" onChange={(event) => editor.chain().focus().toggleHighlight({ color: event.target.value }).run()} />
        </label>
        <ToolbarButton label="HL" title="Highlight amarelo" isActive={editor.isActive('highlight')} onClick={() => editor.chain().focus().toggleHighlight({ color: '#fff1a8' }).run()} />
      </div>

      <div className="toolbar-group" aria-label="Extras rich text">
        <span className="toolbar-label">Extras</span>
        <ToolbarButton label="😀" title="Inserir emoji" onClick={() => editor.chain().focus().insertContent('✨').run()} />
        <ToolbarButton label="@" title="Inserir menção" onClick={insertMention} />
        <ToolbarButton label="KBD" title="Estilo de atalho de teclado" isActive={editor.isActive('kbd')} onClick={() => editor.chain().focus().toggleMark('kbd').run()} />
        <ToolbarButton label="BADGE" title="Badge visual" isActive={editor.isActive('badge')} onClick={() => editor.chain().focus().toggleMark('badge').run()} />
        <ToolbarButton label="#TAG" title="Tag visual" isActive={editor.isActive('tag')} onClick={() => editor.chain().focus().toggleMark('tag').run()} />
        <ToolbarButton label="CALL" title="Callout / caixa de aviso" onClick={insertCallout} />
        <ToolbarButton label="SPOIL" title="Conteúdo recolhível" onClick={insertSpoiler} />
      </div>
    </div>
  );
}
