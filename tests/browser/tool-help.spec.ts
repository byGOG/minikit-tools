import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test.beforeEach(async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.route('https://static.cloudflareinsights.com/**', route => route.abort());
});
for (const locale of ['tr','en']) test(`${locale} mobile help follows working form and stays within viewport`, async ({page}) => {
  await page.goto(`${locale==='tr'?'':'/en'}/tools/base64-converter/`);
  await expect(page.locator('html')).toHaveAttribute('data-tools-ready','true');
  await expect(page.locator('#tool-help pre')).toHaveCount(2);
  expect(await page.locator('.tool-card').evaluate(card => Boolean(card.compareDocumentPosition(document.querySelector('#tool-help')!) & Node.DOCUMENT_POSITION_FOLLOWING))).toBe(true);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test('Arabic image output keeps technical notation LTR and help links preserve tool', async ({page}) => {
  await page.goto('/ar/tools/image-to-base64/');
  await expect(page.locator('html')).toHaveAttribute('dir','rtl');
  await expect(page.locator('#image64-output')).toHaveAttribute('dir','ltr');
  await page.locator('.tool-help-translations a[lang="en"]').click();
  await expect(page).toHaveURL(/\/en\/tools\/image-to-base64\/#tool-help$/);
  await expect(page.locator('#tool-help')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test('mobile image conversion creates downloadable PNG without input leaving browser', async ({page,baseURL}) => {
  const leaks:string[]=[];
  await page.route('**/*',route=>{
    const request=route.request(),url=new URL(request.url());
    if(url.origin!==new URL(baseURL!).origin || request.method()!=='GET'){
      if(!url.hostname.endsWith('cloudflareinsights.com'))leaks.push(request.url());
      return route.abort();
    }
    return route.continue();
  });
  await page.goto('/tools/image-converter/');
  await expect(page.locator('html')).toHaveAttribute('data-tools-ready','true');
  const png=await page.evaluate(()=>{const canvas=document.createElement('canvas');canvas.width=3;canvas.height=2;canvas.getContext('2d')!.fillRect(0,0,3,2);return canvas.toDataURL().split(',')[1];});
  await page.locator('#image-file').setInputFiles({name:'sample.png',mimeType:'image/png',buffer:Buffer.from(png,'base64')});
  await page.locator('#image-format').selectOption('image/png');
  const pending=page.waitForEvent('download');await page.locator('#convert-image').click();
  const download=await pending,bytes=await readFile((await download.path())!);
  expect(bytes.readUInt32BE(16)).toBe(3);expect(bytes.readUInt32BE(20)).toBe(2);
  expect(leaks).toEqual([]);
});
test('short HEX keeps the native picker and numeric result synchronized', async ({page}) => {
  await page.goto('/tools/color-converter/');
  await expect(page.locator('html')).toHaveAttribute('data-tools-ready','true');
  await page.locator('#color-hex').fill('#F00');
  await expect(page.locator('#color-picker')).toHaveValue('#ff0000');
  await expect(page.locator('#rgb-value')).toHaveText('255, 0, 0');
});
