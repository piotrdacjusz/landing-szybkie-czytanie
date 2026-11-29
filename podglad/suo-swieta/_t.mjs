import { chromium } from '/Users/piotr/mailer-5plus/silnik-skryptow/skrypty-pod-lekcje/node_modules/playwright/index.mjs';
const b=await chromium.launch({channel:'chrome'}); const p=await b.newPage({viewport:{width:390,height:780},deviceScaleFactor:2});
const err=[]; p.on('pageerror',e=>err.push(e.message)); p.on('console',m=>{if(m.type()==='error')err.push(m.text())});
await p.goto('file://'+process.cwd()+'/index.html'); await p.click('[data-graj]'); await p.waitForTimeout(300);
await p.click('#g-panel .g-btn'); await p.waitForTimeout(1500);
await p.screenshot({path:'/tmp/hugo/g1.png'});
// autopilot: omija przeszkody (wybiera bezpieczną lianę)
for(let i=0;i<14;i++){ await p.waitForTimeout(1900); await p.screenshot({path:`/tmp/hugo/a${i}.png`}); console.log(JSON.stringify(await p.evaluate(()=>[__gra.stan(),__gra.scena()&&__gra.scena().dbg&&__gra.scena().dbg()]))); }
console.log('ERR',err); await b.close();
