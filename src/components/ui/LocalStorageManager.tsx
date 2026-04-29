type LocalStorageManagerProps = {
  onNew: () => void;
  onSave: () => void;
  onLoad: () => void;
  onImport: () => void;
  onExport: () => void;
};

export function LocalStorageManager({
  onNew,
  onSave,
  onLoad,
  onImport,
  onExport,
}: LocalStorageManagerProps) {
  return (
    <>
      <button type="button" className="retro-button" onClick={onNew}>Novo documento</button>
      <button type="button" className="retro-button" onClick={onSave}>Salvar localmente</button>
      <button type="button" className="retro-button" onClick={onLoad}>Carregar salvo</button>
      <button type="button" className="retro-button" onClick={onImport}>Importar</button>
      <button type="button" className="retro-button accent" onClick={onExport}>Exportar</button>
    </>
  );
}
