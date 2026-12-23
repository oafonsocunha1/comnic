const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>localStorage.setItem('cn-adj',JSON.stringify({'r-2026-12-14-seg':{due:'2026-12-16',hora:'07:00',status:'Programado',canais:['Instagram NIC'],lab:'Frase: Jesus sustenta'}})));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(500);
await p.locator('[data-r=ano]').click();await p.waitForTimeout(200);
console.log(await p.locator('#week > .task .t').evaluateAll(a=>a.map(x=>x.textContent).filter(t=>/Frase/.test(t))));
console.log(await p.locator('#week .prz').evaluateAll(a=>a.map(x=>x.textContent).filter((t,i)=>i<3)));
console.log('old',await p.locator('#oldBox summary').textContent().catch(()=>'none'));
await p.locator('[data-r="7"]').click();await p.screenshot({path:'shot-d.png'});
console.log('errs',errs);await b.close()})();
