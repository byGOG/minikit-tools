import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parseHTML } from 'linkedom';
import { catalog, localePath } from '../scripts/i18n.mjs';
import { loadToolHelp } from '../scripts/tool-help.mjs';
const tools=JSON.parse(await readFile('src/data/tools.json','utf8'));
const help=await loadToolHelp(tools);
test('published help contains the reviewed content after each TR/EN form',async()=>{
  for(const locale of ['tr','en'])for(const tool of tools){
    const html=await readFile(`dist/${localePath(locale)}tools/${tool.slug}/index.html`,'utf8');
    const {document}=parseHTML(html);
    const section=document.querySelector('#tool-help');
    assert.ok(section,`${locale}/${tool.slug}`);
    assert.equal(section.querySelectorAll('pre')[0].textContent,help[tool.slug][locale].example.input);
    assert.equal(section.querySelectorAll('pre')[1].textContent,help[tool.slug][locale].example.output);
    assert.deepEqual([...document.querySelectorAll('.tool-usage-guide>ol>li')].map(li=>li.textContent),help[tool.slug][locale].steps);
    assert.ok(html.indexOf('id="tool-help"')>html.indexOf('id="'+tool.anchor+'"'),`${locale}/${tool.slug}: help follows the tool`);
    assert.equal(document.querySelectorAll('.tool-card').length,1);
  }
});
test('all other locales retain native page language and explicitly identify English/Turkish help',async()=>{
  for(const locale of catalog.filter(item=>!['tr','en'].includes(item.code))){
    const {document}=parseHTML(await readFile(`dist/${localePath(locale.code)}tools/base64-converter/index.html`,'utf8'));
    assert.equal(document.documentElement.lang,locale.code);
    for(const code of ['tr','en']){
      const link=document.querySelector(`.tool-help-translations a[lang="${code}"]`);
      assert.ok(link);
      assert.equal(link.getAttribute('hreflang'),code);
      assert.ok(link.getAttribute('href').endsWith(`${localePath(code)}tools/base64-converter/#tool-help`));
    }
  }
});
