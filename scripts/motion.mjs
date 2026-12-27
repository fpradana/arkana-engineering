import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
const base=(process.env.BASE_URL||'http://127.0.0.1:3000').replace(/\/$/,'');
await mkdir('qa-artifacts/motion',{recursive:true});
const browser=await chromium.launch({headless:true,args:['--enable-unsafe-swiftshader']});
try{
 for(const width of [1440,360]){
  const context=await browser.newContext({viewport:{width,height:width===360?800:900},reducedMotion:'no-preference'});
  const page=await context.newPage();
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'/',{waitUntil:'load'});
  await page.locator('.hero .stage canvas').waitFor({state:'visible',timeout:30000});
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForTimeout(1000);
  for(let act=0;act<5;act++){
   await page.evaluate(a=>{const h=document.querySelector('.hero');const top=h.getBoundingClientRect().top+scrollY;window.scrollTo({top:top+(h.offsetHeight-innerHeight)*(a===0?0:(a+.5)/5),behavior:'instant'})},act);
   await page.waitForFunction(a=>document.querySelector('.hero .stage')?.getAttribute('data-act')===String(a),act);
   await page.waitForTimeout(800);
   await page.screenshot({path:'qa-artifacts/motion/'+width+'-act-'+act+'.png'});
  }
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
  await page.waitForFunction(()=>document.querySelector('.hero .stage')?.getAttribute('data-act')==='0');
  assert.deepEqual(errors,[]);
  console.log('PASS five-act scroll and reverse',width);
  await context.close();
  const reduced=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
  const p=await reduced.newPage();await p.goto(base+'/',{waitUntil:'load'});
  const slider=p.locator('.hero input[type=range]');await slider.focus();await slider.press('End');
  await p.waitForFunction(()=>document.querySelector('.hero .stage')?.getAttribute('data-act')==='4');
  await slider.press('Home');await p.waitForFunction(()=>document.querySelector('.hero .stage')?.getAttribute('data-act')==='0');
  console.log('PASS reduced-motion keyboard sequence',width);
  await reduced.close();
 }
}finally{await browser.close()}
