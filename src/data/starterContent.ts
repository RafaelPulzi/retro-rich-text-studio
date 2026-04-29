export const STARTER_CONTENT = `
<h1>Retro Rich Text Studio</h1>
<p><span data-type="badge">BETA</span> <span data-type="tag">rich-text</span> <span data-type="tag">old-web</span></p>
<p>Bem-vindo ao <strong>Retro Rich Text Studio</strong>, um editor moderno com alma de internet antiga. Use este documento como referência visual para testar headings, listas, imagens, tabelas, código, callouts, badges e muito mais.</p>

<div data-type="callout" data-variant="info">
  <p><strong>Dica:</strong> use a toolbar para aplicar formatações. O preview ao lado atualiza em tempo real.</p>
</div>

<h2>Componentes editoriais</h2>
<p>Você pode combinar <strong>negrito</strong>, <em>itálico</em>, <u>sublinhado</u>, <s>tachado</s>, <code>código inline</code>, <mark>highlight</mark>, links como <a href="https://tiptap.dev" target="_blank" rel="noopener noreferrer">TipTap</a> e menções como <span data-type="mention" data-id="demo" data-label="editor">@editor</span>.</p>

<h3>Lista de tarefas</h3>
<ul data-type="taskList">
  <li data-type="taskItem" data-checked="true"><label><input type="checkbox" checked="checked"><span></span></label><div><p>Testar toolbar principal</p></div></li>
  <li data-type="taskItem" data-checked="false"><label><input type="checkbox"><span></span></label><div><p>Exportar em Markdown</p></div></li>
  <li data-type="taskItem" data-checked="false"><label><input type="checkbox"><span></span></label><div><p>Publicar no GitHub</p></div></li>
</ul>

<h3>Listas comuns</h3>
<ul>
  <li>Interface retrô com acabamento moderno.</li>
  <li>Preview editorial em tempo real.</li>
  <li>Persistência local com localStorage.</li>
</ul>
<ol>
  <li>Escreva.</li>
  <li>Formate.</li>
  <li>Exporte.</li>
</ol>

<blockquote>
  <p>“Ferramentas boas não gritam; elas deixam o usuário criar com clareza.”</p>
</blockquote>

<h2>Imagem responsiva</h2>
<img src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80" alt="Mesa com código e editor" />

<h2>Tabela</h2>
<table>
  <tbody>
    <tr>
      <th>Formato</th>
      <th>Uso recomendado</th>
      <th>Status</th>
    </tr>
    <tr>
      <td>HTML</td>
      <td>CMS e web</td>
      <td><span data-type="badge">OK</span></td>
    </tr>
    <tr>
      <td>Markdown</td>
      <td>README e documentação</td>
      <td><span data-type="badge">OK</span></td>
    </tr>
    <tr>
      <td>JSON</td>
      <td>Persistência estruturada</td>
      <td><span data-type="badge">OK</span></td>
    </tr>
  </tbody>
</table>

<h2>Código</h2>
<pre><code>function saveDocument(html: string) {
  localStorage.setItem('retro-rich-text-document', html);
}</code></pre>

<h2>Extras visuais</h2>
<p>Use <span data-type="badge">BADGE</span>, <span data-type="tag">tag visual</span>, <kbd>Ctrl</kbd> + <kbd>B</kbd> e emojis como ✨ 🖥️ ☕.</p>

<details data-type="spoiler" data-title="Clique para revelar um spoiler">
  <div>
    <p>Este bloco demonstra conteúdo recolhível com estética retrô e uso editorial.</p>
  </div>
</details>

<hr>
<p style="text-align: center;">Fim da demonstração inicial.</p>
`;
