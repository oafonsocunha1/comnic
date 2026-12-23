const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const rd=d=>Object.fromEntries(fs.readdirSync(d).map(f=>[f.replace(/\.json$/,''),JSON.parse(fs.readFileSync(path.join(d,f)))]));
const adj=rd('db/ajustes'),info=rd('db/eventos');const done={'2026-12-20-culto-especial-de-natal-8':true,'2027-01-11-campanha-7-dias-de-joelhos-xcart':true};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:1400}});
await p.addInitScript(([a,i,d])=>{localStorage.setItem('cn-adj',JSON.stringify(a));localStorage.setItem('cn-info',JSON.stringify(i));localStorage.setItem('cn-done2',JSON.stringify(d))},[adj,info,done]);
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(600);
console.log('HOJE PANEL:\n'+await p.locator('#dayList').innerText());
console.log('\nPRA FAZER 7d:\n'+(await p.locator('#week > .task, #week > .rem, #week > div:not(details)').evaluateAll(a=>a.map(x=>x.innerText.replace(/\n+/g,' | ')))).join('\n'));
await b.close()})();
