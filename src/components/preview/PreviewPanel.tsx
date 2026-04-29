type PreviewPanelProps = {
  html: string;
};

export function PreviewPanel({ html }: PreviewPanelProps) {
  return (
    <section className="preview-panel window-panel" aria-label="Pré-visualização do conteúdo">
      <div className="window-titlebar">
        <span className="window-title">preview.render</span>
      </div>
      <article
        className="richtext-content preview-surface"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </section>
  );
}
