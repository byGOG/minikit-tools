import { readFile } from 'node:fs/promises';
import { escapeHtml } from './i18n.mjs';

export async function loadToolHelp(tools) {
  const entries = {};
  for (const name of ['text-daily', 'developer', 'media']) {
    const shard = JSON.parse(await readFile(new URL(`../src/data/tool-help/${name}.json`, import.meta.url), 'utf8'));
    for (const [slug, translations] of Object.entries(shard)) {
      if (entries[slug]) throw new Error(`Duplicate tool help: ${slug}`);
      entries[slug] = translations;
    }
  }
  for (const tool of tools) {
    for (const locale of ['tr', 'en']) {
      const entry = entries[tool.slug]?.[locale];
      if (!entry || entry.steps?.length !== 3 || entry.issues?.length < 2 ||
          !['input', 'output', 'explanation'].every(key => typeof entry.example?.[key] === 'string' && entry.example[key].trim()) ||
          ![...entry.steps, ...entry.issues].every(value => typeof value === 'string' && value.trim())) {
        throw new Error(`Incomplete tool help: ${tool.slug}/${locale}`);
      }
    }
  }
  const known = new Set(tools.map(tool => tool.slug));
  for (const slug of Object.keys(entries)) if (!known.has(slug)) throw new Error(`Unknown tool help: ${slug}`);
  return entries;
}

export function renderToolHelp(entry, locale) {
  const labels = locale === 'tr'
    ? ['Uygulamalı örnek', 'Girdi veya ayar', 'Beklenen sonuç', 'Sık karşılaşılan sorunlar']
    : ['Worked example', 'Input or setting', 'Expected result', 'Common issues'];
  return `<section class="tool-help" id="tool-help" aria-labelledby="tool-help-title"><h2 id="tool-help-title">${labels[0]}</h2>` +
    `<h3>${labels[1]}</h3><pre dir="auto">${escapeHtml(entry.example.input)}</pre>` +
    `<h3>${labels[2]}</h3><pre dir="auto">${escapeHtml(entry.example.output)}</pre>` +
    `<p>${escapeHtml(entry.example.explanation)}</p><h2>${labels[3]}</h2><ul>` +
    entry.issues.map(issue => `<li>${escapeHtml(issue)}</li>`).join('') + '</ul></section>';
}
