const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:1100}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(500);await p.locator('[data-r=ano]').click();await p.waitForTimeout(200);
const rows=await p.locator('#week > .task').evaluateAll(a=>a.map(x=>x.querySelector('.t').textContent+' | '+(x.querySelector('.prz')||{}).textContent+' | '+(x.querySelector('.pq')||{}).textContent).filter(t=>/avisos|Retorno|Frase/.test(t)));
console.log(rows.join('\n'));
const r=p.locator('#week > .task').filter({hasText:'Vídeo de avisos'}).first();await r.locator('.m').first().click();await p.waitForTimeout(200);
const f=p.locator('.edit').first();await f.locator('[data-fld=resp]').fill('Voluntário 16');await f.locator('[data-save]').click();await p.waitForTimeout(200);
console.log(await p.locator('#week > .task').filter({hasText:'Vídeo de avisos'}).first().locator('.pq').textContent());
await p.locator('[data-r="7"]').click();await p.screenshot({path:'shot-d.png'});
console.log('errs',errs);await b.close()})();
