const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();for(const [w,n] of [[1280,'d'],[390,'m']]){const p=await b.newPage({viewport:{width:w,height:1000}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1200);await p.screenshot({path:'shot-'+n+'.png',fullPage:false});
const sw=await p.evaluate(()=>document.documentElement.scrollWidth);console.log(n,'scrollWidth',sw,'errors',errs);}
await b.close()})();
