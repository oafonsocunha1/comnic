const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{const d=new Date(),k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');const ter=Object.keys({}).length;localStorage.setItem('cn-adj',JSON.stringify({['r-'+k+'-ter']:{status:'Programado',hora:'00:01',canais:['Instagram NIC'],lab:'TESTE passado'}}))});
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(500);
console.log(await p.locator('.task').filter({hasText:'TESTE passado'}).evaluateAll(a=>a.map(x=>x.className+' | '+x.innerText.replace(/\n/g,' '))));
console.log('errs',errs);await b.close()})();
