import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
const base=process.env.BASE_URL||'http://127.0.0.1:3000';
await mkdir('qa-artifacts',{recursive:true});
const browser=await chromium.launch({headless:true,args:['--enable-unsafe-swiftshader']});
const failures=[];
let passed=0;
async function check(name,fn){try{await fn();passed++;console.log('PASS',name)}catch(e){failures.push(name+': '+e.message);console.error('FAIL',name,e.message)}}
try{
 for(const width of [1440,360]){
 const context=await browser.newContext({viewport:{width,height:width===360?800:900},reducedMotion:'reduce',acceptDownloads:true});
 const page=await context.newPage();
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const go=async path=>{const r=await page.goto(base+path,{waitUntil:'domcontentloaded'});assert.equal(r.status(),200);await page.locator('main h1').first().waitFor();};
 for(const route of ['/','/projects','/capabilities','/industries','/about','/hse-quality','/insights','/contact']){
 await check(width+' route '+route,async()=>{await go(route);assert.ok(await page.locator('main h1').first().isVisible());const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);assert.ok(overflow<=2,'horizontal overflow '+overflow);await page.screenshot({path:'qa-artifacts/'+width+'-'+(route.slice(1)||'home')+'.png'});});
 }
 await check(width+' project directory',async()=>{await go('/projects');await page.getByRole('searchbox').fill('Meridian');await page.getByRole('status').filter({hasText:'1 / 6'}).waitFor();await page.getByRole('searchbox').fill('not-a-real-study');await page.getByRole('button',{name:'No matches. Reset filters'}).click();await page.getByRole('status').filter({hasText:'6 / 6'}).waitFor();});
 await check(width+' language and menu',async()=>{await page.getByRole('button',{name:'Ganti ke Bahasa Indonesia'}).click();await page.getByRole('heading',{name:'Studi rekayasa.'}).waitFor();await page.reload();await page.getByRole('heading',{name:'Studi rekayasa.'}).waitFor();await page.getByRole('button',{name:'Menu',exact:true}).click();await page.locator('dialog[open]').waitFor();await page.keyboard.press('Escape');await page.locator('dialog[open]').waitFor({state:'hidden'});await page.getByRole('button',{name:'Switch to English'}).click();});
 await check(width+' inquiry download',async()=>{await go('/contact?capability=civil-structural');await page.getByRole('checkbox',{name:'Civil and structural'}).waitFor();assert.ok(await page.getByRole('checkbox',{name:'Civil and structural'}).isChecked());await page.getByRole('button',{name:'Continue'}).click();await page.getByLabel('Location').fill('Tangerang');await page.getByLabel('Project stage').selectOption('Concept');await page.getByLabel('Indicative timeline').fill('Six months');await page.getByRole('button',{name:'Continue'}).click();await page.getByLabel('Name',{exact:true}).fill('QA Example');await page.getByLabel('Email').fill('qa@example.com');await page.getByLabel('Project constraints and objectives').fill('Conceptual test of local brief export.');await page.getByRole('button',{name:'Continue'}).click();const download=page.waitForEvent('download');await page.getByRole('button',{name:'Download brief'}).click();assert.equal((await download).suggestedFilename(),'arkana-project-brief.txt');});
 await check(width+' detail links',async()=>{await go('/projects');const links=await page.locator('main a[href^="/projects/"]').evaluateAll(a=>a.map(x=>x.getAttribute('href')));assert.equal(links.length,6);for(const link of links)await go(link);await go('/insights');const articles=await page.locator('main a[href^="/insights/"]').evaluateAll(a=>a.map(x=>x.getAttribute('href')));assert.equal(articles.length,3);for(const link of articles)await go(link);});
 await check(width+' browser exceptions',async()=>assert.deepEqual(errors,[]));
 await context.close();
 }
}finally{await browser.close()}
console.log(JSON.stringify({passed,failed:failures.length,failures},null,2));
if(failures.length)process.exitCode=1;
