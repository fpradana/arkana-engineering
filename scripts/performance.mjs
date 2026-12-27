import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const base=(process.env.BASE_URL||'http://127.0.0.1:3000').replace(/\/$/,'');
const browser=await chromium.launch({headless:true,args:['--enable-unsafe-swiftshader']});
const rows=[];
await mkdir('qa-artifacts',{recursive:true});
try{
 for(const width of [1440,360]){
  for(const route of ['/','/projects','/projects/meridian-viaduct','/contact']){
   for(let trial=1;trial<=3;trial++){
    const ctx=await browser.newContext({viewport:{width,height:width===360?800:900},deviceScaleFactor:1});
    const page=await ctx.newPage();
    const cdp=await ctx.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
    if(width===360){
     await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
     await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:93750});
    }
    await page.addInitScript(()=>{window.__metrics={lcp:null,cls:0};try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__metrics.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__metrics.cls+=e.value}).observe({type:'layout-shift',buffered:true})}catch{}});
    const response=await page.goto(base+route,{waitUntil:'load',timeout:90000});
    if(response?.status()!==200)throw Error('HTTP failure '+route);
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(3000);
    const metrics=await page.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0];const r=performance.getEntriesByType('resource');return {...window.__metrics,domContentLoaded:n.domContentLoadedEventEnd,load:n.loadEventEnd,transferBytes:n.transferSize+r.reduce((a,x)=>a+x.transferSize,0),canvasCount:document.querySelectorAll('canvas').length}});
    rows.push({width,route,trial,...metrics});console.log(JSON.stringify(rows.at(-1)));
    await ctx.close();
   }
  }
 }
}finally{await browser.close();await writeFile('qa-artifacts/performance.json',JSON.stringify(rows,null,2))}
if(rows.length!==24)throw Error('Incomplete benchmark');
