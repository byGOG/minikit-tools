import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parseHTML } from 'linkedom';
import { loadToolHelp, renderToolHelp } from '../scripts/tool-help.mjs';
const tools = JSON.parse(await readFile(new URL('../src/data/tools.json', import.meta.url), 'utf8'));
test('every catalog tool has operational bilingual help', async () => {
  const help = await loadToolHelp(tools);
  assert.equal(Object.keys(help).length, tools.length);
  for (const tool of tools) for (const locale of ['tr', 'en']) {
    const { document } = parseHTML(renderToolHelp(help[tool.slug][locale], locale));
    assert.equal(document.querySelectorAll('pre').length, 2);
    assert.ok(document.querySelectorAll('li').length >= 2);
    assert.equal(document.querySelector('pre').textContent, help[tool.slug][locale].example.input);
  }
});
test('input examples remain text and cannot create active markup', () => {
  const { document } = parseHTML(renderToolHelp({example:{input:'<script>alert(1)</script>',output:'<img src=x onerror=alert(1)>',explanation:'<iframe>'},issues:['<svg onload=alert(1)>','& example']}, 'en'));
  assert.equal(document.querySelectorAll('script,img,iframe,svg').length, 0);
  assert.equal(document.querySelector('pre').textContent, '<script>alert(1)</script>');
});
