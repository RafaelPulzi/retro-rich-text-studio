import TurndownService from 'turndown';
import { marked } from 'marked';
import type { EditorSnapshot, ExportFormat, ImportFormat } from '../types/document';

const turndown = new TurndownService({
  headingStyle: 'atx',
  bulletListMarker: '-',
  codeBlockStyle: 'fenced',
});

turndown.addRule('badge', {
  filter: (node) => node.nodeName === 'SPAN' && (node as HTMLElement).dataset.type === 'badge',
  replacement: (content) => `**[${content}]**`,
});

turndown.addRule('tag', {
  filter: (node) => node.nodeName === 'SPAN' && (node as HTMLElement).dataset.type === 'tag',
  replacement: (content) => `\`#${content}\``,
});

turndown.addRule('kbd', {
  filter: 'kbd',
  replacement: (content) => `<kbd>${content}</kbd>`,
});

export function exportContent(snapshot: EditorSnapshot, format: ExportFormat): string {
  switch (format) {
    case 'html':
      return snapshot.html;
    case 'markdown':
      return turndown.turndown(snapshot.html);
    case 'json':
      return JSON.stringify(snapshot.json, null, 2);
    case 'text':
      return snapshot.text;
    default:
      return snapshot.html;
  }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export function importContent(value: string, format: ImportFormat): string {
  if (!value.trim()) return '<p></p>';

  if (format === 'html') return value;

  if (format === 'markdown') {
    return String(marked.parse(value, { async: false }));
  }

  return value
    .split(/\n{2,}/)
    .map((paragraph) => `<p>${escapeHtml(paragraph).replaceAll('\n', '<br>')}</p>`)
    .join('\n');
}

export function getExportFileName(format: ExportFormat): string {
  const extensionMap: Record<ExportFormat, string> = {
    html: 'html',
    markdown: 'md',
    json: 'json',
    text: 'txt',
  };

  return `retro-rich-text-export.${extensionMap[format]}`;
}
