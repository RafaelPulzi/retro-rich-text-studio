import type { JSONContent } from '@tiptap/react';
import type { EditorSnapshot, HeadingItem } from '../types/document';

function getTextFromHtml(html: string): string {
  const container = document.createElement('div');
  container.innerHTML = html;
  return container.textContent?.replace(/\s+/g, ' ').trim() ?? '';
}

function countWords(text: string): number {
  if (!text.trim()) return 0;
  return text.trim().split(/\s+/).length;
}

function getHeadingsFromHtml(html: string): HeadingItem[] {
  const container = document.createElement('div');
  container.innerHTML = html;

  return Array.from(container.querySelectorAll('h1, h2, h3, h4')).map((heading, index) => ({
    id: `heading-${index + 1}`,
    level: Number(heading.tagName.replace('H', '')),
    text: heading.textContent?.trim() || 'Título sem texto',
  }));
}

export function createSnapshotFromHtml(html: string, json: JSONContent = { type: 'doc', content: [] }): EditorSnapshot {
  const text = getTextFromHtml(html);

  return {
    html,
    text,
    json,
    words: countWords(text),
    characters: text.length,
    headings: getHeadingsFromHtml(html),
  };
}
