# Retro Rich Text Studio

Editor rich text profissional com estética de internet antiga, construído com **React**, **TypeScript**, **Vite** e **TipTap**.

> Um editor rich text moderno escondido dentro de uma interface nostálgica de internet antiga.

---

## 1. Descrição curta

O **Retro Rich Text Studio** é uma aplicação web para escrever, editar, visualizar, salvar, importar e exportar documentos rich text. Ele combina uma experiência editorial moderna com uma interface inspirada em janelas antigas, web dos anos 90/2000 e painéis clássicos de produtividade.

---

## 2. Objetivo do sistema

O objetivo é oferecer um ambiente simples, bonito e extensível para trabalhar com conteúdo formatado, permitindo que o usuário:

- escreva textos com formatação avançada;
- veja o resultado em tempo real;
- teste componentes rich text visualmente;
- salve o conteúdo localmente;
- exporte em HTML, Markdown, JSON e texto puro;
- importe conteúdo em HTML, Markdown ou texto simples;
- expanda a aplicação com novos componentes e extensões.

---

## 3. Demonstração da proposta

A tela principal é dividida em três blocos:

1. **Editor**: área onde o usuário escreve e aplica formatações.
2. **Preview**: renderização em tempo real do documento.
3. **Painel lateral**: estatísticas, estrutura de headings, última data de salvamento e atalhos.

A interface usa elementos visuais como:

- barras superiores no estilo de janelas antigas;
- botões com bordas marcadas;
- sombras secas e detalhes pixelados;
- tema claro retrô e tema escuro terminal;
- tipografia monoespaçada em botões, labels e elementos técnicos.

---

## 4. Tecnologias utilizadas

- **React**: criação da interface em componentes.
- **TypeScript**: tipagem, segurança e melhor manutenção.
- **Vite**: ambiente rápido de desenvolvimento e build.
- **TipTap**: engine rich text baseada em ProseMirror.
- **Turndown**: conversão de HTML para Markdown.
- **Marked**: conversão de Markdown para HTML na importação.
- **CSS puro organizado**: temas, layout e estilos rich text sem dependência visual pesada.
- **localStorage**: persistência local do documento e preferências.

---

## 5. Biblioteca rich text escolhida e justificativa

A biblioteca escolhida foi o **TipTap**.

### Por que TipTap?

- É baseada no **ProseMirror**, uma das bases mais robustas para editores rich text na web.
- Possui boa integração com React.
- Permite trabalhar com um documento estruturado em JSON.
- Tem extensões prontas para headings, listas, tabelas, imagens, links, código, alinhamento, tarefas e muito mais.
- Permite criar extensões customizadas, como `Callout`, `Mention`, `Badge`, `Tag`, `KeyboardShortcut` e `Spoiler`.
- É uma boa escolha para projetos que podem evoluir para CMS, documentação, blog, wiki, editor acadêmico ou painel SaaS.

---

## 6. Funcionalidades

### Editor

- Escrita rich text.
- Toolbar com grupos de comandos.
- Estados ativos nos botões.
- Atalhos de teclado nativos do TipTap/ProseMirror.
- Documento inicial demonstrativo.

### Preview

- Renderização em tempo real.
- Estilos editoriais próprios.
- Suporte visual para headings, listas, imagens, tabelas, código, citações, callouts, tags e badges.

### Persistência

- Salvar documento atual no `localStorage`.
- Carregar documento salvo.
- Restaurar automaticamente o último conteúdo salvo.
- Criar novo documento com confirmação para evitar perda acidental.
- Registro da última data de salvamento.

### Importação

- HTML.
- Markdown.
- Texto puro.

### Exportação

- HTML.
- Markdown.
- JSON do TipTap.
- Texto puro.

### Temas

- Tema Claro Retrô.
- Tema Escuro Terminal.

---

## 7. Componentes rich text suportados

| Componente | Suporte | Observação |
|---|---:|---|
| Parágrafo | Sim | Nativo do StarterKit |
| Heading 1 | Sim | Nativo |
| Heading 2 | Sim | Nativo |
| Heading 3 | Sim | Nativo |
| Heading 4 | Sim | Configurado no StarterKit |
| Bold | Sim | Nativo |
| Italic | Sim | Nativo |
| Underline | Sim | Extensão `Underline` |
| Strike | Sim | Nativo |
| Inline code | Sim | Nativo |
| Code block | Sim | Nativo |
| Blockquote | Sim | Nativo |
| Ordered list | Sim | Nativo |
| Bullet list | Sim | Nativo |
| Task list | Sim | Extensões `TaskList` e `TaskItem` |
| Link | Sim | Extensão `Link` |
| Image | Sim | Extensão `Image` via URL |
| Table | Sim | Extensões de tabela TipTap |
| Horizontal rule | Sim | Nativo |
| Highlight | Sim | Extensão `Highlight` |
| Text color | Sim | Extensões `TextStyle` e `Color` |
| Background color | Sim | `Highlight` multicolor |
| Emoji | Sim | Inserção direta de caractere emoji |
| Mention | Sim | Extensão customizada simples |
| Alignment | Sim | Extensão `TextAlign` |
| Callout | Sim | Extensão customizada `CalloutNode` |
| Keyboard shortcut style | Sim | Extensão customizada `KbdMark` |
| Spoiler / recolhível | Sim | Extensão customizada `SpoilerNode` |
| Tag visual | Sim | Extensão customizada `TagMark` |
| Badge visual | Sim | Extensão customizada `BadgeMark` |

---

## 8. Estrutura de pastas

```txt
retro-rich-text-studio/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── editor/
│   │   ├── layout/
│   │   ├── preview/
│   │   ├── toolbar/
│   │   └── ui/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── styles/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── README.md
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .gitignore
```

---

## 9. Como instalar

Clone ou baixe o projeto e execute:

```bash
npm install
```

---

## 10. Como executar localmente

```bash
npm run dev
```

Depois abra o endereço exibido no terminal, geralmente:

```bash
http://localhost:5173
```

---

## 11. Como gerar build de produção

```bash
npm run build
```

Para testar o build localmente:

```bash
npm run preview
```

---

## 12. Como usar o editor

1. Escreva no painel esquerdo.
2. Use a toolbar para formatar o conteúdo.
3. Veja o resultado no preview à direita.
4. Use o painel lateral para acompanhar estatísticas e headings.
5. Salve localmente quando quiser preservar o documento.
6. Exporte o conteúdo pelo botão **Exportar**.

---

## 13. Como salvar e carregar documentos

### Salvar

Clique em **Salvar localmente** no header. O documento será gravado no `localStorage` do navegador.

### Carregar

Clique em **Carregar salvo**. O sistema tentará recuperar o último documento salvo.

### Novo documento

Clique em **Novo documento**. Caso haja conteúdo em edição, o sistema solicita confirmação para evitar perda acidental.

### Restauração automática

Ao abrir novamente a aplicação, o último documento salvo será carregado automaticamente.

---

## 14. Como exportar conteúdo

Clique em **Exportar** e escolha o formato:

- **HTML**: bom para uso em CMS, páginas web e renderização direta.
- **Markdown**: bom para README, documentação e wikis.
- **JSON**: estrutura interna do TipTap, útil para salvar em banco de dados.
- **Texto puro**: conteúdo sem formatação.

O modal permite copiar o conteúdo exportado para a área de transferência.

---

## 15. Como importar conteúdo

Clique em **Importar** e selecione o tipo de entrada:

- **HTML**: preserva melhor estruturas visuais.
- **Markdown**: convertido para HTML usando `marked`.
- **Texto puro**: cada bloco de texto vira um parágrafo.

Depois cole o conteúdo e confirme a importação.

---

## 16. Guia visual da interface

### Header

Contém o nome do sistema, subtítulo e ações principais:

- Novo documento.
- Salvar localmente.
- Carregar documento salvo.
- Importar.
- Exportar.
- Alternar tema.

### Toolbar

Organizada por grupos:

- Texto.
- Títulos.
- Listas.
- Alinhamento.
- Inserções.
- Cores.
- Extras.

### Área principal

- Editor à esquerda.
- Preview à direita.
- Painel de estatísticas à direita, em desktops largos, ou abaixo em telas menores.

---

## 17. Atalhos de teclado

| Atalho | Ação |
|---|---|
| `Ctrl + B` | Negrito |
| `Ctrl + I` | Itálico |
| `Ctrl + U` | Sublinhado |
| `Ctrl + Shift + X` | Tachado, dependendo do navegador/ambiente |
| `Ctrl + Z` | Desfazer |
| `Ctrl + Shift + Z` | Refazer |
| `Ctrl + A` | Selecionar tudo |
| `Tab` | Recuo em listas de tarefas e listas compatíveis |

Observação: alguns atalhos podem variar conforme navegador, sistema operacional e foco do editor.

---

## 18. Fontes usadas

O projeto usa fontes gratuitas disponíveis no Google Fonts, importadas no CSS.

- **Inter**: usada nos textos gerais da interface. Foi escolhida por ser legível, moderna e neutra.
- **IBM Plex Mono**: usada em botões, labels, toolbar, código e detalhes técnicos. Reforça a estética terminal/retrô.
- **Libre Baskerville**: usada em títulos editoriais e no logo textual. Traz contraste editorial e sofisticação visual.

Fallbacks de sistema foram definidos para manter a interface funcional caso as fontes externas não carreguem.

---

## 19. Inspiração visual

A identidade visual mistura:

- Windows 98.
- Web antiga dos anos 90/2000.
- Interfaces de desktop clássicas.
- Painéis de ferramentas editoriais.
- Terminais e editores técnicos.
- Design editorial moderno.

A proposta não é imitar a estética antiga de forma caricata, mas reinterpretá-la como uma ferramenta real, organizada e agradável para uso prolongado.

---

## 20. Como expandir o projeto

Sugestões de expansão:

### Criar nova extensão TipTap

Adicione um novo arquivo em:

```txt
src/lib/editorExtensions.ts
```

ou separe extensões maiores em:

```txt
src/lib/extensions/NomeDaExtensao.ts
```

### Adicionar botão na toolbar

Edite:

```txt
src/components/toolbar/Toolbar.tsx
```

Use o componente `ToolbarButton` para manter consistência visual.

### Adicionar novo formato de exportação

Edite:

```txt
src/lib/exporters.ts
```

### Alterar estilos do conteúdo rich text

Edite:

```txt
src/styles/richtext.css
```

### Alterar aparência geral da aplicação

Edite:

```txt
src/styles/global.css
```

---

## 21. Melhorias futuras

- Sistema de múltiplos documentos.
- Histórico de versões.
- Exportação para PDF.
- Upload real de imagens.
- Salvamento em banco de dados.
- Autocomplete real para menções.
- Paleta avançada de cores.
- Templates de documentos.
- Modo foco.
- Contador de tempo de leitura.
- Busca dentro do documento.
- Colaboração em tempo real.
- Publicação como SaaS.

---

## 22. Licença

Este projeto pode ser usado com a licença **MIT**.

Crie um arquivo `LICENSE` caso deseje publicar oficialmente o repositório.

---

## 23. Autor

Desenvolvido por **Rafael Atala Pulzi**.

GitHub: `github.com/RafaelPulzi`
