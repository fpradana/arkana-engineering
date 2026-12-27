import {chromium} from 'playwright';
import {AxeBuilder} from '@axe-core/playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const base=(process.env.BASE_URL||'http://127.0.0.1:3000').replace(/\/$/,'');
const browser=await chromium.launch({headless:true});
const report=[];
await mkdir('qa-artifacts',{recursive:true});
try{
 for(const width of [1440,360]){
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
  const page=await context.newPage();
  for(const route of ['/','/projects','/capabilities','/industries','/about','/hse-quality','/insights','/contact','/projects/meridian-viaduct']){
   const response=await page.goto(base+route,{waitUntil:'domcontentloaded'});
   if(response?.status()!==200)throw Error('Route failed '+route);
   await page.locator('main h1').first().waitFor();
   await page.evaluate(()=>document.fonts.ready);
   const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
   report.push({width,route,violations:result.violations.map(v=>({id:v.id,impact:v.impact,description:v.description,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))});
  }
  await context.close();
 }
}finally{await browser.close();await writeFile('qa-artifacts/accessibility.json',JSON.stringify(report,null,2))}
if(report.length!==18)throw Error('Incomplete accessibility scan: '+report.length);
const violations=report.reduce((n,r)=>n+r.violations.length,0);
console.log(JSON.stringify({scans:report.length,violations},null,2));
if(violations)process.exitCode=1;
