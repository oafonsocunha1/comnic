const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.cwd()+'/comunic-app.html');await p.waitForTimeout(500);
await p.click('#week .task .pen');
await p.fill('#week .edit [data-fld=lab]','Culto de Natal');await p.fill('#week .edit [data-fld=hora]','18:00');
await p.click('#week .edit [data-opt=fmts][data-v="Reels"]');await p.click('#week .edit [data-opt=canais][data-v="Instagram NIC"]');await p.click('#week .edit [data-opt=canais][data-v="TikTok"]');
await p.screenshot({path:'shot-form.png',clip:{x:760,y:440,width:480,height:460}});
await p.click('#week .edit [data-save]');
await p.click('#week [data-post][data-c="TikTok"]');
console.log(await p.evaluate(()=>localStorage.getItem('cn-adj')));
const row=await p.$('#week .task');await row.screenshot({path:'shot-row.png'});
// add peça -> opens editor
const r='details[data-ev="2026-12-20-culto-especial-de-natal"]';await p.click(r+' summary');await p.fill(r+' [data-np=lab]','Carrossel');await p.click(r+' [data-addp]');
console.log('editor open after add',!!await p.$(r+' .edit'));console.log(errs);await b.close()})();
