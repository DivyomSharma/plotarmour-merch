import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
const base='http://127.0.0.1:3000';
await mkdir('visual-checks',{recursive:true});
const browser=await chromium.launch({headless:true});
let total=0;
async function screenshot(page,name){await page.screenshot({path:'visual-checks/'+name+'.png',fullPage:false});}
async function go(page,path){const r=await page.goto(base+path,{waitUntil:'networkidle'});assert.equal(r.status(),200,path);await page.locator('h1').waitFor();const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);assert(overflow<=2,path+' overflow '+overflow);total++;}
try {
 for (const [name,width,height] of [['desktop',1365,900],['phone',390,844]]) {
  const ctx=await browser.newContext({viewport:{width,height},permissions:['clipboard-read','clipboard-write']});
  const page=await ctx.newPage();
  await page.route('**/*',route=>route.request().url().startsWith(base)?route.continue():route.abort());
  await go(page,'/catalogue');
  const all=await page.getByRole('status').filter({hasText:'97 products'}).count(); assert(all===1,'97 products shown');
  await screenshot(page,name+'-catalogue');
  await page.getByRole('button',{name:'Share catalogue'}).click();
  await page.getByText('Link copied',{exact:true}).waitFor();
  await page.getByRole('searchbox').fill('tumbler');
  await page.getByRole('status').filter({hasText:'1 product'}).waitFor();
  assert(new URL(page.url()).searchParams.get('q')==='tumbler','URL filter');
  await page.reload({waitUntil:'networkidle'});
  await page.getByRole('status').filter({hasText:'1 product'}).waitFor();
  await page.getByRole('link',{name:'Handled tumbler with straw',exact:false}).first().click();
  await page.getByRole('heading',{name:'Handled tumbler with straw',exact:true}).waitFor();
  await page.waitForFunction(()=>{const img=document.querySelector('figure img');return img?.complete&&img.naturalWidth>0;});
  assert(await page.getByText('External product reference',{exact:true}).count()>0,'Source labelled');
  await screenshot(page,name+'-tumbler');
  const gallery=page.getByRole('button',{name:'Next image'}).first(); await gallery.click(); await page.getByRole('button',{name:'Previous image'}).first().click();
  const quote=page.locator('a[href="/order?kit=Handled%20tumbler%20with%20straw"]').filter({visible:true}).last();
  assert.equal(new URL(await quote.getAttribute('href'),base).searchParams.get('kit'),'Handled tumbler with straw');
  await Promise.all([page.waitForURL(url=>url.pathname==='/order'&&url.searchParams.get('kit')==='Handled tumbler with straw'),quote.click()]);
  await page.getByRole('heading',{name:'Get a quote for bulk merch'}).waitFor();
  assert(await page.locator('input,textarea,select').evaluateAll(elements=>elements.some(e=>e.value==='Handled tumbler with straw')),'Quote product prefilled');
  await screenshot(page,name+'-quote');
  await go(page,'/products/acidwash-oversize');
  await page.waitForFunction(()=>{const img=document.querySelector('figure img');return img?.complete&&img.naturalWidth>0;});
  await screenshot(page,name+'-apparel');
  await go(page,'/kits/college-fest');
  assert(await page.getByText('Component reference photo',{exact:true}).count()>0,'Component photo labelled');
  await screenshot(page,name+'-kit');
  await go(page,'/');
  await screenshot(page,name+'-homepage');
  await ctx.close();
 }
 console.log('PASS: desktop and phone static route loads, exact product search, reload persistence, image loading, gallery controls, honest captions and quote prefill; no enquiry submitted. Route checks: '+total);
} finally {await browser.close();}
