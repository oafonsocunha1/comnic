const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/comunic-app.html');await p.waitForTimeout(500);
// edit first task in week
await p.click('#week .task .pen');await p.fill('#week .edit [data-fld=lab]','Arte do Natal TESTE');await p.fill('#week .edit [data-fld=due]','2026-12-16');await p.click('#week .edit [data-save]');
console.log('adj',await p.evaluate(()=>localStorage.getItem('cn-adj')));
console.log('week has',(await p.$eval('#week',e=>e.innerText)).includes('Arte do Natal TESTE'));
// agenda: open Natal event, set tema, add peça, edit title
const row='details[data-ev="2026-12-20-culto-especial-de-natal"]';
await p.click(row+' summary');await p.fill(row+' [data-tema]','Deus conosco');await p.press(row+' [data-tema]','Tab');
await p.fill(row+' [data-np=lab]','Carrossel do tema');await p.click(row+' [data-addp]');
await p.fill(row+' [data-hora]','19h30');await p.press(row+' [data-hora]','Tab');
console.log('info',await p.evaluate(()=>localStorage.getItem('cn-info')));
// remove a task then restore
await p.click(row+' .task:nth-of-type(1) .pen').catch(()=>{});
const rm=await p.$(row+' [data-rm]');if(rm){await rm.click();await p.click(row+' [data-rm]');}
console.log('restore link',!!await p.$(row+' [data-restore]'));
await p.screenshot({path:'shot-edit.png'});
// demanda
await p.fill('#dTexto','Teste demanda');await p.click('#addForm button');await p.click('#demandas .pen');await p.fill('#demandas [data-fld=texto]','Teste demanda editada');await p.press('#demandas [data-fld=texto]','Enter');
console.log('dem',await p.$eval('#demandas',e=>e.innerText));console.log('errors',errs);await b.close()})();
