
{
const START='2026-12-14';
const FR={NIC:'#e4ff1a',CNCT:'#ff6316',Casais:'#c2366e',Mulheres:'#9c3fbf',Homens:'#2f6f9f',Empreendedores:'#2e7d5b',Criare:'#c79a00',Escola:'#6b7a3a',Liderança:'#5a5f6b',GAs:'#3d8b8b',Encontros:'#7a4e2d',Prédio:'#8d9196'};
const R={
 palavra:['https://www.instagram.com/reels/Df2X3vlC4o9/','Carrossel Palavra do domingo: 3 ideias + versículo NVI'],
 posculto:['https://www.instagram.com/reels/Del641BRcjW/','Reels pós-culto de domingo'],
 car1:['https://www.instagram.com/p/DcHy_YFjTh_/?img_index=8','Carrossel NIC, referência 1'],
 car2:['https://www.instagram.com/p/DgFh2bOkR4R/','Carrossel NIC, referência 2'],
 feednic:['https://www.instagram.com/p/DeeN4xKkSGY/','Feed NIC de chamada'],
 batismo:['https://www.instagram.com/p/DgGEOZ9pV2d/','Feed da chamada do Batismo (stories e reels de momentos)'],
 cnct:['https://www.instagram.com/p/Dej0pu8mchY/','Feed de culto CNCT'],
 pulse:['https://www.instagram.com/p/DexVKGYRgcH/','Feed CNCT sobre o Pulse'],
 colab:['https://www.instagram.com/p/DUbVyjZkTFP/','Feed CNCT collab Prayer e Pulse'],
 gas:['https://www.instagram.com/p/DdUoK2PFdfs/?img_index=3','Carrossel grupos de amizade (GAs)'],
 criare:['https://www.instagram.com/reels/DcMhtysvT7q/','Reels Criare (trocar por um com foco nos pais)'],
 white:['https://edit.org/blog/all-white-party-flyer-templates','Modelos de flyer all white'],
 whitedeco:['https://fantabulosity.com/all-white-christmas-party/','Decoração de Natal todo branco'],
 frases:['https://dribbble.com/crtvchurchgraphics/shots','Artes de frases de igreja (Dribbble)'],
 alcance:['https://www.instagram.com/alcancecuritiba/','Perfil: Alcance Curitiba'],
 lagoinha:['https://www.instagram.com/lagoinhacuritiba/','Perfil: Lagoinha Curitiba'],
 heavens:['https://www.instagram.com/heavensgala/','Perfil: Heaven\'s Gala (galas cristãs, para olhar o clima das fotos)'],
 galacanva:['https://www.canva.com/','Gala: design Nic Gala no seu Canva (base de fontes e cores)']};
const KREF={batismo:['batismo']};
const FREF={Criare:['criare'],GAs:['gas']};
const OFF=['Offline'];
const T={
 grande:[[-21,'Arte-chave: identidade + chamada no feed','Feed + Stories'],[-21,'~'],[-14,'Vídeo convite (30s, gancho nos 3 primeiros)','Reels'],[-7,'~'],[-1,'Contagem regressiva','Stories'],[2,'Recap do que Deus fez','Reels'],
  [-10,'O que é o evento (mesma identidade, explicando)','Carrossel'],[-7,'Arte de stories','Stories'],[-5,'Arte de telão','Telão'],[-10,'~']],
 culto:[[-7,'Chamada','Stories'],[-2,'Lembrete','Stories'],[1,'Recap','Reels'],[-4,'Arte de telão','Telão'],[-7,'~']],
 simples:[[-5,'Aviso','Stories'],[-3,'Arte de telão','Telão']],
 batismo:[[-21,'Abertura de inscrições','Stories'],[-5,'Aviso','Stories'],[1,'Recap dos batismos','Reels'],[-5,'Arte de telão','Telão'],[-7,'Peças offline (certificados, impressos)','Panfleto',OFF]],
 cnct:[[-2,'Chamada do sábado (tema da semana)','Feed + Stories',['Instagram CNCT'],'09:30'],[0,'"É hoje"','Stories'],[-3,'Arte de telão','Telão'],[1,'Retorno do sábado (vídeo): corte, melhores momentos ou trend','Reels',['Instagram CNCT'],'12:00'],[3,'Frase da palavra de sábado','Feed',['Instagram CNCT'],'19:00']],
 encontro:[[-30,'Arte de inscrições','Feed'],[-14,'Chamada para inscrições','Stories'],[-3,'Últimas vagas','Stories'],[-7,'Arte de telão','Telão'],[-21,'Peças offline (impressos)','Panfleto',OFF]],
 lider:[[-10,'Convite para líderes','WhatsApp']],
 serie:[[-7,'Arte-chave da série: identidade + chamada no feed','Feed + Stories'],[-14,'Teaser','Reels'],[-7,'~'],[-7,'Arte de telão da série','Telão']],
 predio:[],interno:[]};
const COB={grande:-3,culto:-2,simples:-1,batismo:-2,cnct:-1,encontro:-3,lider:-1,serie:-2};
/* Sábados do CNCT: separados (Rocket 18h e Burn 20h) salvo exceção */
const CN={'2026-12-19':{t:'CNCT de Natal',j:1},'2026-12-26':{t:'Último CNCT do ano',j:1},'2027-01-02':{off:'Sem CNCT (a confirmar)'},'2027-01-09':{t:'Primeiro CNCT do ano'},'2027-04-24':{off:'Acampamento Connect'},'2027-08-21':{off:'Conferência Connect'}};
const RAW=`2026-12-16||Prédio locado: Escola Objetivo|Prédio|predio|
2026-12-20||Culto Especial de Natal|NIC|grande|19h
2026-12-31||Celebrando 2027|NIC|grande|20h
2027-01-03||Santa Ceia|NIC|simples|
2027-01-11|2027-01-17|Campanha 7 Dias de Joelhos|NIC|grande|
2027-01-28||Aviva Líderes|Liderança|lider|19h30
2027-02-01||Reunião de Empreendedores|Empreendedores|simples|
2027-02-03||Nossa Escola: início do Módulo 2 e retorno das aulas|Escola|simples|
2027-02-04||Retorno das reuniões de GAs|GAs|simples|
2027-02-07||Santa Ceia|NIC|simples|
2027-02-07||Batismo|NIC|batismo|
2027-02-08||Culto de Homens|Homens|culto|
2027-02-13||Culto Pais e Filhos|NIC|culto|
2027-02-14||Imersão para Supervisão|Liderança|lider|
2027-02-15||Culto de Casais|Casais|culto|
2027-02-19|2027-02-21|Campa CRIARE (ministério infantil)|Criare|grande|
2027-02-19|2027-02-21|Reunião de Pastores – Global|NIC|interno|
2027-02-22||Culto de Mulheres|Mulheres|culto|
2027-03-01||Reunião de Empreendedores|Empreendedores|simples|
2027-03-07||Santa Ceia|NIC|simples|
2027-03-08||Culto de Homens|Homens|culto|
2027-03-15||Culto de Casais|Casais|culto|
2027-03-17||Nossa Escola: início do Módulo 1|Escola|simples|
2027-03-19|2027-03-20|Conferência Regional de Liderança|Liderança|lider|
2027-03-28|2027-05-02|1ª Série de Mensagens (6 domingos)|NIC|serie|
2027-03-29||Culto de Mulheres|Mulheres|culto|
2027-04-04||Santa Ceia|NIC|simples|
2027-04-05||Reunião de Empreendedores|Empreendedores|simples|
2027-04-09|2027-04-11|Encontro com Deus – Homens|Homens|encontro|
2027-04-12||Culto de Homens|Homens|culto|
2027-04-16|2027-04-18|Encontro com Deus – Mulheres|Mulheres|encontro|
2027-04-19||Culto de Casais|Casais|culto|
2027-04-22|2027-04-25|Acampamento Connect|CNCT|grande|
2027-04-26||Culto de Mulheres|Mulheres|culto|
2027-05-01||Nossa Escola: imersão com os professores|Escola|interno|
2027-05-02||Santa Ceia|NIC|simples|
2027-05-02||Batismo|NIC|batismo|
2027-05-03||Reunião de Empreendedores|Empreendedores|simples|
2027-05-08||Culto Pais e Filhos|NIC|culto|
2027-05-09||Dia das Mães|NIC|culto|
2027-05-10||Culto de Homens|Homens|culto|
2027-05-15||Congresso Regional de Mulheres|Mulheres|encontro|
2027-05-16||Reunião de Liderança|Liderança|lider|
2027-05-17||Culto de Casais|Casais|culto|
2027-05-28|2027-05-30|Reunião de Pastores – Global|NIC|interno|
2027-05-31||Culto de Mulheres|Mulheres|culto|
2027-06-06||Santa Ceia|NIC|simples|
2027-06-07||Reunião de Empreendedores|Empreendedores|simples|
2027-06-13||Reunião de Liderança|Liderança|lider|
2027-06-14||Culto de Homens|Homens|culto|
2027-06-18|2027-06-20|Encontro Anual de Casais|Casais|encontro|
2027-06-21||Culto de Casais|Casais|culto|
2027-06-28||Culto de Mulheres|Mulheres|culto|
2027-07-02|2027-07-04|Encontro com Deus – Moças|Encontros|encontro|
2027-07-04||Santa Ceia|NIC|simples|
2027-07-05||Reunião de Empreendedores|Empreendedores|simples|
2027-07-11||Reunião de Liderança|Liderança|lider|
2027-07-12||Culto de Homens|Homens|culto|
2027-07-14||Nossa Escola: jantar de formatura|Escola|simples|
2027-07-18||Nossa Escola: diplomação|Escola|culto|
2027-07-19||Culto de Casais|Casais|culto|
2027-07-23|2027-07-25|Encontro com Deus – Rapazes|Encontros|encontro|
2027-07-26||Culto de Mulheres|Mulheres|culto|
2027-08-01||Santa Ceia|NIC|simples|
2027-08-01||Batismo|NIC|batismo|
2027-08-02||Reunião de Empreendedores|Empreendedores|simples|
2027-08-04||Retorno das aulas|Escola|simples|
2027-08-07||Culto Pais e Filhos|NIC|culto|
2027-08-08||Dia dos Pais|NIC|culto|
2027-08-09||Culto de Homens|Homens|culto|
2027-08-11||Nossa Escola: início do Módulo 1|Escola|simples|
2027-08-13|2027-08-15|Encontro com Deus – Homens|Homens|encontro|
2027-08-15||Reunião de Liderança|Liderança|lider|
2027-08-16||Culto de Casais|Casais|culto|
2027-08-20|2027-08-22|Conferência Connect|CNCT|grande|
2027-08-27|2027-08-29|Reunião de Pastores – Global|NIC|interno|
2027-08-29|2027-10-03|2ª Série de Mensagens (6 domingos)|NIC|serie|
2027-08-30||Culto de Mulheres|Mulheres|culto|
2027-09-03|2027-09-05|Encontro com Deus – Mulheres|Mulheres|encontro|
2027-09-05||Santa Ceia|NIC|simples|
2027-09-06||Reunião de Empreendedores|Empreendedores|simples|
2027-09-12||Reunião de Liderança|Liderança|lider|
2027-09-13||Culto de Homens|Homens|culto|
2027-09-18||Congresso Regional Anual de Homens|Homens|encontro|
2027-09-20||Culto de Casais|Casais|culto|
2027-09-24|2027-09-26|Encontro com Deus – Moças|Encontros|encontro|
2027-09-26||Unção de Novos Líderes|Liderança|culto|
2027-09-27||Culto de Mulheres|Mulheres|culto|
2027-10-03||Santa Ceia|NIC|simples|
2027-10-04||Reunião de Empreendedores|Empreendedores|simples|
2027-10-08|2027-10-10|Encontro com Deus – Rapazes|Encontros|encontro|
2027-10-10||Reunião de Liderança|Liderança|lider|
2027-10-10||Culto especial com participação das crianças|Criare|culto|
2027-10-11||Culto de Homens|Homens|culto|
2027-10-12||Evento Criare|Criare|grande|
2027-10-16||Café do Ministério de Mulheres|Mulheres|culto|
2027-10-18||Culto de Casais|Casais|culto|
2027-10-19|2027-10-23|VGM PB|NIC|interno|
2027-10-25||Culto de Mulheres|Mulheres|culto|
2027-11-01||Reunião de Empreendedores|Empreendedores|simples|
2027-11-07||Santa Ceia|NIC|simples|
2027-11-07||Batismo|NIC|batismo|
2027-11-08||Culto de Homens|Homens|culto|
2027-11-13||Culto Pais e Filhos|NIC|culto|
2027-11-15||Culto de Casais|Casais|culto|
2027-11-19|2027-11-21|Conferência NIC Global|NIC|grande|
2027-11-27||Espetáculo Anual de Artes|NIC|grande|
2027-11-29||Culto de Mulheres|Mulheres|culto|
2027-12-01||NIC Gala – Voluntários|NIC|grande|
2027-12-05||Santa Ceia|NIC|simples|
2027-12-19||Culto Especial de Natal|NIC|grande|
2027-12-31||Culto da Virada – Celebrando 2028|NIC|grande|`;;
const ESC={'2026-12-19':'Voluntário 1 · equipe Voluntário 2 e Voluntário 3','2026-12-20':'Voluntário 4 · equipe Voluntário 5 e Voluntário 6','2026-12-26':'Voluntário 7 · equipe Voluntário 8 e Voluntário 9','2026-12-27':'Voluntário 10 · equipe Voluntário 11 e Voluntário 12','2026-12-31':'Voluntário 13 · equipe Voluntário 14 e Voluntário 15'};
const MN=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const WD=['dom','seg','ter','qua','qui','sex','sáb'];
const MNOTE={'2027-07':'Férias coletivas da área de ensino.'};
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const add=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const dm=d=>d.getDate()+'/'+String(d.getMonth()+1).padStart(2,'0');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=s=>s.normalize('NFD').replace(/[^a-zA-Z0-9]+/g,'-').toLowerCase().replace(/^-|-$/g,'').slice(0,40);
const today=pd(key(new Date())),TK=key(today);
let info={};
function mkEv(a,b,t,f,k,h,id){const s=pd(a),e=b?pd(b):s;id=id||a+'-'+slug(t);const ev={id,s,e,t,f,k,h};ev.tasks=T[k].map(([o,lab,fmt,cn,hh],i)=>({id:id+'-'+i,hora:hh||'',due:add(s,o),lab:lab.replace('O que é o evento (mesma identidade, explicando)','O que é: '+t+' (mesma identidade, explicando)'),fmt,cn:cn||[],ev})).filter(t=>t.lab!=='~');ev.rem=COB[k]!=null?{due:add(s,(s.getDay()===6||s.getDay()===0)?-2:COB[k]),ev}:null;return ev}
const EV=RAW.split('\n').map(l=>{const[a,b,t,f,k,h]=l.split('|');return mkEv(a,b,t,f,k,h)});
for(let d=pd('2026-12-19');key(d)<='2027-12-31';d=add(d,7)){const k=key(d),o=CN[k]||{};const ev=mkEv(k,'',o.t||'CNCT','CNCT','cnct',o.j?'Rocket e Burn juntos · 19h':'Rocket 18h · Burn 20h','cnct-'+k);if(o.off){ev.fixedOff=o.off;ev.tasks=[];ev.rem=null}EV.push(ev)}
EV.sort((a,b)=>a.s-b.s);
const live=EV.filter(ev=>key(ev.e)>=START);
const TX=f=>f==='NIC'?'#1d1e1f':'#fff';
const tOf=ev=>(ev&&ev.id&&info[ev.id]&&info[ev.id].titulo)||ev.t;
const hOf=ev=>{const i=ev&&ev.id&&info[ev.id];return i&&i.hora?i.hora:ev.h};
let adj={},editing=null,tmap={};
try{adj=JSON.parse(localStorage.getItem('cn-adj')||'{}')}catch(e){}
const FMTS=['Feed','Carrossel','Stories','Reels','Telão','Arte para redes','Panfleto','Gravação','WhatsApp','Outro'];
const CANAIS=['Instagram NIC','Instagram NIC Global','Instagram CNCT','Instagram Rocket','Instagram Burn','Instagram Criare','Instagram Kyrios','TikTok','Facebook','YouTube','Offline'];
const STATUS=['A criar','Criando','Criado','Programado','Postado','Cancelado'];
const STC={'A criar':'#8d9196','Criando':'#d98a00','Criado':'#2f6f9f','Programado':'#7fa800','Postado':'#2e7d5b','Cancelado':'#b42318'};
const splitF=s=>String(s||'').split(/\s*\+\s*/).map(x=>x.trim()).filter(Boolean);
const isDone=t=>!!done[t.id]||t.status==='Postado'||t.status==='Cancelado';
function fix(t){const a=adj[t.id]||{};const r=fix0(t,a);if(r.status==='Programado'){const w=new Date(r.due);const[h,m]=(r.hora||'23:59').split(':');w.setHours(+h,+m);if(w<=new Date()){r.status='Postado';r.auto=true;const pp=Object.assign({},r.postado);(r.canais||[]).forEach(c=>{if(!(c in pp))pp[c]=true});r.postado=pp}}return r}
function fix0(t,a){return Object.assign({},t,{lab:a.lab||t.lab,fmts:a.fmts||splitF(a.fmt!=null?a.fmt:t.fmt),canais:a.canais||t.cn||[],hora:a.hora||t.hora||'',status:a.status||'',postado:a.postado||{},due:a.due?pd(a.due):t.due,criar:a.criar?pd(a.criar):(t.criar||null),resp:a.resp||'',del:!!a.del})}
function tasksOf(e){if(e.fixedOff)return[];const x=((info[e.id]||{}).extras||[]).map(p=>({id:p.id,lab:p.lab,fmt:p.fmt||'',due:pd(p.due),ev:e,extra:1}));return e.tasks.concat(x).map(fix).filter(t=>!t.del)}
const isOff=ev=>!!(ev.fixedOff||(info[ev.id]&&info[ev.id].off));
const GA_START=window.__GA||"2027-02-04";
function rhythm(from,days){const out=[];for(let i=0;i<days;i++){const d=add(from,i),w=d.getDay(),k=key(d);const mk=(n,lab,fmt,f,r)=>({id:'r-'+k+'-'+n,due:d,lab,fmt,ref:r,ev:{t:'Ritmo da semana',f,h:''}});
 if(w===1)out.push(Object.assign(mk('seg','Frase da semana: reflexão da palavra de domingo','Feed','NIC'),{due:add(d,2),hora:'07:00',cn:['Instagram NIC']}));
 if(w===0)out.push(Object.assign(mk('avisos','Vídeo de avisos da semana (gravado no domingo anterior)','Reels','NIC'),{hora:'18:00',cn:['Instagram NIC'],criar:add(d,-3)}));
 if(w===1&&!EV.some(e=>e.f==='NIC'&&key(e.s)===key(add(d,-1))&&T[e.k].some(x=>/recap/i.test(x[1]||''))))out.push(Object.assign(mk('ret','Retorno do domingo (vídeo): corte, melhores momentos ou trend','Reels','NIC'),{hora:'12:00',cn:['Instagram NIC']}));
 if(k>=GA_START&&w===4)out.push(Object.assign(mk('gaqui','Stories dos GAs de quinta','Stories','GAs'),{hora:'12:00',cn:['Instagram NIC']}));
 if(k>=GA_START&&w===6)out.push(Object.assign(mk('gasab','Stories dos GAs de sábado','Stories','GAs'),{hora:'12:00',cn:['Instagram NIC']}));
 if(w===2)out.push(Object.assign(mk('ter','Terça de anúncio: evento que vem aí (se tiver)','Feed + Stories','NIC'),{hora:'18:40'}));
 if(w===5&&!EV.some(e=>e.f==='NIC'&&key(e.s)===key(add(d,2))&&['grande','culto','batismo'].includes(e.k)))out.push(Object.assign(mk('sex','Chamada do culto de domingo (tema)','Feed + Stories','NIC'),{hora:'12:00',cn:['Instagram NIC'],criar:add(d,-3)}));
 if(k==='2026-12-25')out.push(Object.assign(mk('natal25','Arte de Feliz Natal','Feed + Stories','NIC'),{hora:'08:00',cn:['Instagram NIC'],criar:add(d,-4)}));
 if(k==='2027-01-01')out.push(Object.assign(mk('anonovo','Feliz Ano Novo + tema do ano 2027 (unidade, logo novo)','Carrossel + Stories','NIC'),{hora:'00:05',cn:['Instagram NIC'],criar:add(d,-3)}));
 if(k==='2027-01-28')out.push(Object.assign(mk('gavolta','Arte: os GAs estão voltando (todos os dias e horários)','Feed + Stories','GAs'),{hora:'12:00',cn:['Instagram NIC'],criar:add(d,-7)}))}return out}
function rhythmRem(from,days){const out=[];for(let i=0;i<days;i++){const d=add(from,i);if(d.getDay()===5&&!EV.some(e=>e.f==='NIC'&&key(e.s)===key(add(d,2))&&e.rem))out.push({due:d,ev:{t:'Culto de domingo ('+dm(add(d,2))+')',f:'NIC',s:add(d,2)}})}return out}
let oldOpen=false;document.addEventListener('toggle',e=>{if(e.target.id==='oldBox')oldOpen=e.target.open},true);
let done={},dem=[],sel=TK,flt='Todas',open=new Set(),db=null,rng='7';
try{done=JSON.parse(localStorage.getItem('cn-done2')||'{}')}catch(e){}
const allTasks=()=>{const et=live.filter(e=>!isOff(e)).flatMap(tasksOf);const busy=new Set(et.filter(t=>t.ev.f==='NIC'&&posta(t)).map(t=>key(t.due)));return et.concat(rhythm(add(today,-6),406).map(fix).filter(t=>!t.del&&(key(t.due)>=TK||adj[t.id])&&!(/-ter$/.test(t.id)&&busy.has(key(t.due))&&!adj[t.id])))};
const allRems=()=>live.filter(e=>e.rem&&!isOff(e)).map(e=>e.rem).concat(rhythmRem(today,400));
function dueCls(t){const k=key(t.due);if(k<START)return['chk','conferir'];if(k<TK)return['late','atrasada · '+dm(t.due)];if(k===TK)return['late','hoje'];const n=Math.round((t.due-today)/864e5);return['',n===1?'amanhã':WD[t.due.getDay()]+' '+dm(t.due)]}
function autoRef(t){const l=(t.lab||'').toLowerCase(),ev=t.ev||{},fr=ev.f,k=ev.k;
 if(t.ref)return t.ref;
 if(fr==='Criare')return'criare';if(fr==='GAs')return'gas';
 if(k==='batismo'&&!/recap/.test(l))return'batismo';
 return''}
const TAGS=[[/natal/i,'cultodenatal'],[/virada|celebrando/i,'cultodavirada'],[/ceia/i,'santaceia'],[/batismo/i,'batismonasaguas'],[/joelhos|clamor|oração|oracao/i,'campanhadeoracao'],[/gala/i,'jantardegala'],[/acampamento/i,'acampamentojovem'],[/confer/i,'conferenciajovem'],[/mulheres/i,'cultodemulheres'],[/homens/i,'cultodehomens'],[/casais/i,'cultodecasais'],[/pais e filhos/i,'cultodafamilia'],[/encontro/i,'encontrocomdeus'],[/criare|kids|crian/i,'ministerioinfantil'],[/série|serie/i,'seriedemensagens'],[/cnct|rocket|burn/i,'cultojovem']];
const tagFor=e=>{const h=tOf(e)+' '+e.f;for(const[r,t]of TAGS)if(r.test(h))return t;return''};
const POSTF=/feed|carrossel|stories|reels|whatsapp/i,SOCRIA=/telão|telao|panfleto|grava|offline|certificad|cartão|cartao|identidade|lembrete/i;
const PQ=[[/GAs/,'Lembrar a igreja de ir ao GA hoje'],[/feliz natal/i,'Celebrar o nascimento de Jesus com a igreja'],[/ano novo/i,'Abrir 2027 com esperança em Cristo e já apresentar o tema do ano'],[/tema do ano/i,'Apresentar a direção de Deus pra 2027'],[/avisos/i,'Informar a agenda da semana pra igreja toda'],[/retorno/i,'Mostrar o que Deus fez e puxar quem não foi'],[/frase/i,'Levar a palavra pra semana de quem ouviu (e de quem não ouviu)'],[/arte-chave/i,'Apresentar o evento e chamar a igreja'],[/convite/i,'Convidar com gente real e emoção'],[/o que é/i,'Explicar o evento pra quem não conhece'],[/stories/i,'Lembrar quem já viu a chamada'],[/telão/i,'Avisar quem está no culto'],[/contagem/i,'Criar expectativa na véspera'],[/recap/i,'Mostrar o que Deus fez'],[/é hoje/i,'Chamar no dia'],[/anúncio/i,'Encaixe aqui o anúncio da vez (ex.: O que é o Celebrando). Sem anúncio? Tire da lista'],[/chamada do culto/i,'Chamar pro culto de domingo'],[/chamada do sábado/i,'Chamar pro sábado com o tema'],[/GAs estão voltando/i,'Avisar que todos os GAs voltam em 04/02']];
const H3=t=>{const l=t.lab||'';if(/frase|palavra|o que é/i.test(l))return'Help';if(/tema do ano|arte-chave|convite|contagem|anúncio|inscri|teaser|chamada no feed|chamada do sábado|estão voltando/i.test(l))return'Hero';return'Hub'};
const pqOf=t=>{for(const[r,v]of PQ)if(r.test(t.lab||''))return v;return''};
const posta=t=>{const c=t.canais||[];if(c.length)return c.some(x=>x!=='Offline');const f=(t.fmts||[]).join(' ');if(f)return POSTF.test(f);return!SOCRIA.test(t.lab||'')};
const LEAD=t=>/retorno|recap/i.test(t.lab)?0:/frase da palavra de sábado/i.test(t.lab)?1:/reels|carrossel|vídeo|video/i.test((t.fmts||[]).join(' ')+' '+t.lab)?3:2;
const hh=h=>h.replace(/:00$/,'h').replace(':','h');
const criarAte=t=>{if(t.criar)return t.criar>t.due?t.due:t.criar;const d=new Date(t.due);d.setDate(d.getDate()-LEAD(t));return d<today?new Date(today):d};
const jaCriado=t=>['Criado','Programado','Postado'].includes(t.status);
function prazoHtml(t,d){if(d)return'';if(!posta(t))return`<span class="prz">Criar até ${WD[t.due.getDay()]} ${dm(t.due)}</span>`;
 const ca=criarAte(t),pt=`Postar ${WD[t.due.getDay()]} ${dm(t.due)}${t.hora?' às '+hh(t.hora):''}`;
 return`<span class="prz">${jaCriado(t)||t.due<=today?'':`Criar até ${WD[ca.getDay()]} ${dm(ca)} · `}${esc(pt)}${t.hora?'':' · <b>falta horário</b>'}</span>`}
const isReels=t=>/reels/i.test((t.fmts||[]).join(' '))||/recap|vídeo convite/i.test(t.lab||'');
const refLink=k=>R[k]?` · <a href="${R[k][0]}" target="_blank" rel="noopener">ref</a>`:'';
const temaOf=ev=>ev&&ev.id&&info[ev.id]&&info[ev.id].tema?info[ev.id].tema:'';
const MIC='<button class="mic" type="button" data-mic aria-label="Falar em vez de digitar"></button>';
const PEN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M14 6l4 4"/></svg>';
function chips(name,list,sel){return[...new Set([...list,...sel])].map(o=>`<button type="button" class="opt" data-opt="${name}" data-v="${esc(o)}" aria-pressed="${sel.includes(o)}">${esc(o)}</button>`).join('')}
function editForm(t){return`<div class="edit${posta(t)?' posta':''}" data-form="${t.id}"><label>Nome<span class="micw"><input data-fld="lab" value="${esc(t.lab)}">${MIC}</span></label><span class="r2 r2p"><label><span class="sp">Postar em</span><span class="sc">Criar até</span><input type="date" data-fld="due" value="${key(t.due)}"></label><label class="sp">Horário de postar<input type="time" data-fld="hora" value="${esc(t.hora||'')}"></label><label class="sp">Criar até<input type="date" data-fld="criar" value="${t.criar?key(t.criar):''}" placeholder="automático"></label></span><label>Responsável<input data-fld="resp" value="${esc(t.resp||'')}" placeholder="Quem vai fazer"></label><label>Referência (link de post ou Reels do Instagram, opcional)<input type="url" data-fld="refUrl" value="${esc((adj[t.id]||{}).refUrl||'')}" placeholder="https://www.instagram.com/p/..."></label><label>Recado pro Claude (opcional)<span class="micw"><textarea data-fld="recado" placeholder="Fale ou escreva uma correção">${esc((adj[t.id]||{}).recado||'')}</textarea>${MIC}</span></label><div><span class="note">Status</span><div class="opts">${chips('status',STATUS,t.status?[t.status]:[])}</div></div><div><span class="note">Formato (pode marcar mais de um)</span><div class="opts">${chips('fmts',FMTS,t.fmts)}</div></div><div><span class="note">Onde postar (pode marcar mais de um)</span><div class="opts">${chips('canais',CANAIS,t.canais)}</div></div><span class="r3"><button class="btn" type="button" data-save="${t.id}">Salvar</button><button class="ghost" type="button" data-cancel>Cancelar</button><button class="ghost warn" type="button" data-rm="${t.id}">${t.extra?'Apagar peça':'Tirar da lista'}</button></span></div>`}
function taskHtml(t,showEv){tmap[t.id]=t;if(editing===t.id)return editForm(t);const[c,l]=dueCls(t);const d=!!isDone(t);const tm=temaOf(t.ev);const fm=(t.fmts||[]).join(' · ');
 const pc=t.status==='Cancelado'?'':(t.canais||[]).map(cn=>{const ok=!!(t.postado||{})[cn];return`<button type="button" class="pc${ok?' on':''}" data-post="${t.id}" data-c="${esc(cn)}" aria-pressed="${ok}" title="${ok?'Postado':'Marcar como postado'}">${ok?'✓ ':''}${esc(cn)}</button>`}).join('');
 const pq=pqOf(t);
 return`<div class="task${d?' done':''}" data-row="${t.id}"><input type="checkbox" data-id="${t.id}"${d?' checked':''} aria-label="Marcar como feito: ${esc(t.lab)}"><span><span class="t">${esc(t.lab)}</span> <span class="h3 h3-${H3(t)}">${H3(t)}</span>${t.status?` <span class="st" style="background:${STC[t.status]}">${esc(t.status)}</span>`:''}<br><span class="m">${showEv?`<span class="tag" style="background:${FR[t.ev.f]};color:${TX(t.ev.f)}">${esc(t.ev.f)}</span>${esc(tOf(t.ev))}${tm?' · '+esc(tm):''}${fm?' · ':''}`:''}${esc(fm)}${(()=>{const u=(adj[t.id]||{}).refUrl;if(u&&/^https:\/\//.test(u))return` · <a href="${esc(u)}" target="_blank" rel="noopener">ref</a>`;const k=autoRef(t);return k?refLink(k):''})()}</span>${prazoHtml(t,d)}${!d&&(pq||t.resp)?`<span class="pq">${pq?'🎯 '+esc(pq):''}${pq&&t.resp?' · ':''}${t.resp?'👤 '+esc(t.resp):''}</span>`:''}${isReels(t)&&!d?'<span class="tip">Edição: 0–3s gancho com a frase · 3–14s três ou quatro takes calmos · final versículo + logo</span>':''}${pc?`<span class="pcs">${pc}</span>`:''}</span><span class="due ${c}">${l} <button class="pen" type="button" data-edit="${t.id}" aria-label="Editar">${PEN}</button></span></div>`}
const BELL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>';
function remHtml(r){const n=Math.round((r.due-today)/864e5);const w=key(r.due)===TK?'hoje':n===1?'amanhã':WD[r.due.getDay()]+' '+dm(r.due);return`<div class="rem">${BELL}<span><b>Avisar a galera da cobertura</b><br>${esc(tOf(r.ev))} · ${WD[r.ev.s.getDay()]} ${dm(r.ev.s)}${ESC[key(r.ev.s)]?'<br>Líder: '+ESC[key(r.ev.s)]:''}</span><span class="due" style="color:inherit">${w}</span></div>`}
function render(){
 const ae0=document.activeElement;if(ae0&&ae0.closest&&ae0.closest('.edit,.addp')&&/INPUT|SELECT/.test(ae0.tagName))return;tmap={};
 const all=allTasks(),rems=allRems();const wk=add(today,7);const lim=rng==='7'?wk:pd('2026-12-31')>today?pd('2026-12-31'):wk;
 const pend=all.filter(t=>!isDone(t)&&t.due<=lim&&(!t.ev.e||key(t.ev.e)>=TK||key(t.due)>=TK)).sort((a,b)=>a.due-b.due);
 const pend7=all.filter(t=>!isDone(t)&&t.due<=wk&&(!t.ev.e||key(t.ev.e)>=TK||key(t.due)>=TK));
 document.getElementById('hoje').textContent='Hoje, '+WD[today.getDay()]+' '+dm(today)+' · NIC Sede e CNCT';
 document.getElementById('k1').textContent=pend7.filter(t=>key(t.due)>=TK).length;
 document.getElementById('k2').textContent=pend7.filter(t=>key(t.due)<TK).length;
 const big=live.find(e=>e.k==='grande'&&key(e.s)>=TK&&!isOff(e));if(big){const n=Math.round((big.s-today)/864e5);document.getElementById('k3').textContent=n===0?'hoje':n+' dias';document.getElementById('k3l').textContent=tOf(big)}
 const rs=rems.filter(r=>key(r.due)>=TK&&r.due<=lim).sort((a,b)=>a.due-b.due);
 const old=pend.filter(t=>key(t.due)<START);const items=pend.filter(t=>key(t.due)>=START).map(t=>({d:t.due,h:taskHtml(t,1)})).concat(rs.map(r=>({d:r.due,h:remHtml(r)}))).sort((a,b)=>a.d-b.d);
 document.getElementById('week').innerHTML=(items.length?items.map(x=>x.h).join(''):'<p class="empty">Nada pendente nesse período. Descansa nEle.</p>')+(old.length?`<details class="old" id="oldBox"${oldOpen?' open':''}><summary>Datas antigas pra conferir (${old.length})</summary>${old.map(t=>taskHtml(t,1)).join('')}</details>`:'');
 document.querySelectorAll('#range button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.r===rng)));
 const m0=add(today,-((today.getDay()+6)%7));let h=['seg','ter','qua','qui','sex','sáb','dom'].map(x=>`<div class="dow">${x}</div>`).join('');
 for(let i=0;i<35;i++){const d=add(m0,i),k=key(d);const evs=EV.filter(e=>key(e.s)<=k&&key(e.e)>=k);const dt=all.filter(t=>key(t.due)===k&&!isDone(t));const nt=dt.length;
  h+=`<button class="day${k<TK?' past':''}${k===TK?' today':''}${k===sel?' sel':''}" data-k="${k}" aria-label="${dm(d)}"><span class="dn"><span>${d.getDate()}</span>${nt?`<span class="cnt">${nt}</span>`:''}</span>${evs.slice(0,3).map(e=>`<span class="ev${isOff(e)?' off':''}" style="background:${FR[e.f]};color:${TX(e.f)}">${esc(tOf(e))}</span>`).join('')}${dt.slice(0,2).map(t=>`<span class="pz">${esc(t.lab)}</span>`).join('')}${nt>2?`<span class="pz">+${nt-2}</span>`:''}</button>`}
 document.getElementById('cal').innerHTML=h;
 const sd=pd(sel);const evs=EV.filter(e=>key(e.s)<=sel&&key(e.e)>=sel);const ts=all.filter(t=>key(t.due)===sel);const rd=rems.filter(r=>key(r.due)===sel);
 document.getElementById('dayTitle').textContent=(sel===TK?'Hoje · ':'')+WD[sd.getDay()]+' '+dm(sd);
 document.getElementById('dayList').innerHTML=evs.map(e=>{const tm=temaOf(e);return`<p style="margin:0 0 8px"><span class="tag" style="background:${FR[e.f]};color:${TX(e.f)}">${esc(e.f)}</span><b${isOff(e)?' style="text-decoration:line-through"':''}>${esc(tOf(e))}</b>${hOf(e)?' · '+esc(hOf(e)):''}${isOff(e)?' · '+esc(e.fixedOff||'não vai acontecer'):''}${tm?`<br><span class="tema">Tema: ${esc(tm)}</span>`:''}</p>`}).join('')+rd.map(remHtml).join('')+(ts.length?ts.map(t=>taskHtml(t,1)).join(''):(rd.length?'':'<p class="empty">Nenhuma entrega com prazo neste dia.</p>'));
 const fs=['Todas',...Object.keys(FR).filter(f=>live.some(e=>e.f===f))];
 document.getElementById('filters').innerHTML=fs.map(f=>`<button class="chip" data-f="${f}" aria-pressed="${f===flt}">${f}</button>`).join('');
 renderAgenda();renderDem()}
function renderAgenda(){
 const ae=document.activeElement;if(ae&&ae.closest&&ae.closest('#agenda')&&/TEXTAREA|INPUT/.test(ae.tagName)&&ae.type!=='checkbox')return;
 const list=live.filter(e=>flt==='Todas'||e.f===flt);const by={};list.forEach(e=>{const k=key(e.s).slice(0,7);(by[k]=by[k]||[]).push(e)});
 document.getElementById('agenda').innerHTML=Object.keys(by).map(k=>{const[y,m]=k.split('-');return`<div class="month"><h3>${MN[m-1]} ${y}</h3>${MNOTE[k]?`<p class="mnote">${MNOTE[k]}</p>`:''}${by[k].map(evRow).join('')}</div>`}).join('')||'<p class="empty">Nenhum evento para esta frente.</p>'}
function evRow(e){const off=isOff(e),ts=tasksOf(e).sort((a,b)=>a.due-b.due),n=ts.length,dn=ts.filter(t=>isDone(t)).length,span=e.e>e.s?'a '+dm(e.e):WD[e.s.getDay()],inf=info[e.id]||{},tm=inf.tema||'',hh=hOf(e);
 const gone=e.tasks.filter(t=>adj[t.id]&&adj[t.id].del).length;
 const refs=[...new Set([...(inf.refKeys||[]),...(FREF[e.f]||[]),...(KREF[e.k]||[])])].filter(r=>R[r]).slice(0,2).map(r=>`<li><a href="${R[r][0]}" target="_blank" rel="noopener">${esc(R[r][1])}</a></li>`).concat((inf.refs||[]).filter(u=>/^https:\/\//.test(u)).map(u=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(u)}</a></li>`));
 return`<details class="row${off?' off':''}" data-ev="${e.id}"${open.has(e.id)?' open':''}><summary><span class="dt">${e.s.getDate()}<small>${span}</small></span><span class="et"><span class="tag" style="background:${FR[e.f]};color:${TX(e.f)}">${esc(e.f)}</span>${esc(tOf(e))}${hh?` <span class="m">· ${esc(hh)}</span>`:''}${off?` <span class="m">· ${esc(e.fixedOff||'não vai acontecer')}</span>`:''}${tm?`<br><span class="tema">${esc(tm)}</span>`:''}</span><span class="prog">${n&&!off?`<span class="bar"><i style="width:${dn/n*100}%"></i></span>${dn}/${n}`:off?'':'sem peças'}</span></summary><div class="inner">
 ${e.fixedOff?'':`<label>Tema do evento<span class="micw"><input type="text" data-tema="${e.id}" value="${esc(tm)}" placeholder="Ex.: Vem de branco: o Natal é Jesus com a gente">${MIC}</span></label>`}
 ${off?'':(n?ts.map(t=>taskHtml(t,0)).join(''):'<p class="empty">Nenhuma peça prevista ainda.</p>')+(gone?`<p class="note">${gone} peça${gone>1?'s':''} tirada${gone>1?'s':''} da lista · <button class="lnk" type="button" data-restore="${e.id}">trazer de volta</button></p>`:'')+`<div class="addp"><input data-np="lab" placeholder="Nova peça (ex.: Carrossel do tema)" aria-label="Nova peça"><input type="date" data-np="due" value="${key(e.s)}" aria-label="Prazo"><button class="btn" type="button" data-addp="${e.id}">Adicionar</button></div>`+(e.rem?remHtml(e.rem):'')}
 ${e.fixedOff?'':`<div class="ev2"><label>Nome do evento<input type="text" data-titulo="${e.id}" value="${esc(tOf(e))}"></label><label>Horário<input type="text" data-hora="${e.id}" value="${esc(hh||'')}" placeholder="Ex.: 19h"></label></div>
 <label>Notas (quem prega, peças extras, detalhes)<span class="micw"><textarea data-nota="${e.id}">${esc(inf.nota||'')}</textarea>${MIC}</span></label>
 <label>Recado pro Claude (correção, ideia, referência que você viu)<span class="micw"><textarea data-recado="${e.id}" placeholder="Fale ou escreva. Eu leio quando for atualizar.">${esc(inf.recado||'')}</textarea>${MIC}</span></label>
 <label>Adicionar referência (link https)<input type="url" data-addref="${e.id}" placeholder="Cole o link e aperte Enter"></label>`}
 ${refs.length?`<div><span class="note">Referências</span><ul class="refs">${refs.join('')}</ul></div>`:''}${tagFor(e)?`<p class="note">Achar referência do mesmo contexto no Instagram: <a href="https://www.instagram.com/explore/tags/${tagFor(e)}/" target="_blank" rel="noopener">#${tagFor(e)}</a></p>`:''}
 ${e.fixedOff?'':`<label class="offrow"><input type="checkbox" data-off="${e.id}"${inf.off?' checked':''}> Não vai acontecer</label>`}
 </div></details>`}
function renderDem(){const el=document.getElementById('demandas');const ae=document.activeElement;if(ae&&ae.closest&&ae.closest('#demandas .edit'))return;const l=dem.slice().sort((a,b)=>(a.feito-b.feito)||String(a.prazo||'9').localeCompare(String(b.prazo||'9')));
 const opts=f=>Object.keys(FR).filter(x=>x!=='Prédio').concat(['Milena','Andressa','Outros']).map(x=>`<option${x===f?' selected':''}>${x}</option>`).join('');
 el.innerHTML=l.length?l.map(d=>{if(editing==='dem:'+d.id)return`<div class="edit" data-dform="${esc(d.id)}"><input data-fld="texto" value="${esc(d.texto)}" aria-label="O que fazer"><span class="r2"><select data-fld="frente" aria-label="Frente">${opts(d.frente)}</select><input type="date" data-fld="prazo" value="${esc(d.prazo||'')}" aria-label="Prazo"></span><span class="r3"><button class="btn" type="button" data-dsave="${esc(d.id)}">Salvar</button><button class="ghost" type="button" data-cancel>Cancelar</button></span></div>`;
 const late=d.prazo&&d.prazo<TK&&!d.feito;return`<div class="task${d.feito?' done':''}"><input type="checkbox" data-dem="${esc(d.id)}"${d.feito?' checked':''} aria-label="Feito"><span><span class="t">${esc(d.texto)}</span><br><span class="m"><span class="tag" style="background:${FR[d.frente]||'#777'}">${esc(d.frente)}</span>${d.obs?esc(d.obs):''}</span>${(d.refs||[]).filter(r=>r&&/^https:\/\//.test(r.url)).length?`<ul class="refs">${d.refs.filter(r=>r&&/^https:\/\//.test(r.url)).map(r=>`<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.t||r.url)}</a></li>`).join('')}</ul>`:''}</span><span class="due${late?' late':''}">${d.prazo?dm(pd(d.prazo)):'sem prazo'} <button class="pen" type="button" data-edem="${esc(d.id)}" aria-label="Editar">${PEN}</button><button class="x" data-del="${esc(d.id)}" aria-label="Apagar">×</button></span></div>`}).join(''):'<p class="empty">Nenhuma demanda avulsa. Quando chegar um pedido fora da agenda, anota aqui.</p>'}
document.getElementById('reflib').innerHTML=Object.values(R).map(r=>`<li><a href="${r[0]}" target="_blank" rel="noopener">${esc(r[1])}</a></li>`).join('');
const B=[['NIC','@nic.sede','#1d1e1f','#e4ff1a','#ffffff','Título serifado condensado em itálico · informações em sem serifa, data em negrito','Símbolo C + coroa de espinhos + pomba + brilho (kit Nossa Igreja)','Foto escura com textura, texto branco, círculo rabiscado na palavra-chave. Stories 1080×1920, telão 2304×512.','NIC'],
['CNCT','@cnct.sede','#ff6316','#ffffff','#1b1b1b','Título serifado alto · informações em sem serifa','Símbolo C + "cnct." (preto ou branco)','Fundo laranja, foto por cima a 50%, brasas. Feed 1080×1440, stories 1080×1920.','cnct.'],
['Rocket','sáb 18h','#ff6316','#c8ff1a','#ffffff','Herda o CNCT','"RCKT" com foguete; versão Camp em branco e verde-limão','Adolescentes. Mesmo layout do CNCT.','RCKT'],
['Burn','sáb 20h · @cnct.burn','#ff6316','#1b1b1b','#ffffff','Herda o CNCT','Foguinho + "BURN"','18 anos ou mais. Mesmo layout do CNCT.','BURN'],
['Milena','@amilenalara','#5e17eb','#f1e0ff','#ffffff','Sem serifa negrito itálico nos títulos','Sem logo: assina com o @','Foto com sobreposição roxa, botões em pílula. Feed 1080×1350. A confirmar.','Voluntário 17'],
['Andressa','a confirmar','#3a3a3a','#bdbdbd','#ffffff','A mapear','Kit "Andressa Santos" no Canva','Ainda não lido.','Andressa']];
document.getElementById('brands').innerHTML=B.map(b=>`<div class="brand"><div class="top" style="background:${b[2]};${b[0]==='NIC'?'color:#e4ff1a;':''}${b[0]==='NIC'||b[0]==='Milena'?'font-family:Montserrat,sans-serif;font-style:italic;font-weight:300;font-size:34px':'font-weight:700'}">${b[8]}</div><div class="b"><p><b>${b[0]}</b> · ${b[1]}</p><div class="sw">${[2,3,4].map(i=>`<i style="background:${b[i]}"></i>`).join('')}</div><p>${b[5]}</p><p>${b[6]}</p><p class="note">${b[7]}</p></div></div>`).join('');
document.getElementById('dFrente').innerHTML=Object.keys(FR).filter(f=>f!=='Prédio').concat(['Milena','Andressa','Outros']).map(f=>`<option>${f}</option>`).join('');
const note=t=>{document.getElementById('savenote').textContent=t};
function setDone(id,v){if(v)done[id]=true;else delete done[id];try{localStorage.setItem('cn-done2',JSON.stringify(done))}catch(e){}
 if(db)db.collection('entregas').doc(id).set({feito:v,em:Date.now()}).catch(()=>note('Não consegui salvar agora.'));render()}
function setInfo(id,patch){info[id]=Object.assign({},info[id]||{},patch);try{localStorage.setItem('cn-info',JSON.stringify(info))}catch(e){}
 if(db)db.collection('eventos').doc(id).set(info[id]).catch(()=>note('Não consegui salvar agora.'))}
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.id)setDone(t.dataset.id,t.checked);
 if(t.dataset.off){setInfo(t.dataset.off,{off:t.checked});render()}
 if(t.dataset.tema!=null&&t.dataset.tema){setInfo(t.dataset.tema,{tema:t.value.trim()});render()}
 if(t.dataset.nota){setInfo(t.dataset.nota,{nota:t.value})}
 if(t.dataset.recado){setInfo(t.dataset.recado,{recado:t.value})}
 if(t.dataset.titulo){setInfo(t.dataset.titulo,{titulo:t.value.trim()});render()}
 if(t.dataset.hora){setInfo(t.dataset.hora,{hora:t.value.trim()});render()}
 if(t.dataset.dem){const d=dem.find(x=>x.id===t.dataset.dem);if(d){d.feito=t.checked;if(db)db.collection('demandas').doc(d.id).update({feito:t.checked}).catch(()=>{});else saveLocalDem();renderDem()}}});
document.addEventListener('keydown',e=>{const t=e.target;const fm=t.closest&&t.closest('.edit');
 if(fm&&e.key==='Escape'){editing=null;t.blur();render();return}
 if(fm&&e.key==='Enter'&&t.tagName==='INPUT'){e.preventDefault();if(fm.dataset.form)doSave(fm.dataset.form);else doDemSave(fm.dataset.dform);return}
 if(e.key==='Enter'&&t.dataset&&t.dataset.np){e.preventDefault();const b=t.closest('.addp').querySelector('[data-addp]');t.blur();b.click();return}
if(e.key==='Enter'&&t.dataset&&t.dataset.addref){e.preventDefault();const v=t.value.trim();if(!/^https:\/\//.test(v)){note('O link precisa começar com https://');return}const id=t.dataset.addref;setInfo(id,{refs:[...((info[id]||{}).refs||[]),v]});t.value='';t.blur();render()}});
const soft=()=>{if(!editing&&!(dict&&dict.active()))render()};
setInterval(()=>soft(),300000);
function saveAdj(id){try{localStorage.setItem('cn-adj',JSON.stringify(adj))}catch(e){}if(db)db.collection('ajustes').doc(id).set(adj[id]).catch(()=>note('Não consegui salvar agora.'))}
function doSave(id){const f=document.querySelector(`[data-form="${id}"]`),t=tmap[id];if(!f||!t)return;const v=k=>f.querySelector(`[data-fld="${k}"]`).value.trim();const sel=n=>[...f.querySelectorAll(`[data-opt="${n}"][aria-pressed="true"]`)].map(b=>b.dataset.v);const lab=v('lab'),due=v('due')||key(t.due),hora=v('hora'),criar=v('criar'),resp=v('resp'),refUrl=v('refUrl'),recado=v('recado');const st=sel('status')[0]||'';if(!lab)return;
 adj[id]=Object.assign({},adj[id]||{},{lab,due,hora:posta({canais:sel('canais'),fmts:sel('fmts'),lab})?hora:'',criar,resp,recado,refUrl:/^https:\/\//.test(refUrl)?refUrl:'',status:st,fmts:sel('fmts'),canais:sel('canais'),del:false});saveAdj(id);

 editing=null;document.activeElement.blur();render()}
function doDemSave(id){const f=document.querySelector(`[data-dform="${id}"]`);if(!f)return;const v=k=>f.querySelector(`[data-fld="${k}"]`).value.trim();const p={texto:v('texto'),frente:v('frente'),prazo:v('prazo')};if(!p.texto)return;
 const d=dem.find(x=>x.id===id);if(d)Object.assign(d,p);if(db)db.collection('demandas').doc(id).update(p).catch(()=>note('Não consegui salvar agora.'));else saveLocalDem();editing=null;document.activeElement.blur();renderDem()}
let dict=null,micTarget=null,micBtn=null;
const MICSVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
function paintMics(){document.querySelectorAll('.mic').forEach(b=>{if(!b.innerHTML)b.innerHTML=MICSVG})}
new MutationObserver(paintMics).observe(document.body,{childList:true,subtree:true});paintMics();
document.addEventListener('click',e=>{
 const mb=e.target.closest('[data-mic]');if(mb){e.preventDefault();if(!dict)return;
  if(dict.active()&&micBtn===mb){dict.stop().catch(()=>{});return}
  micTarget=mb.parentNode.querySelector('input,textarea');micBtn=mb;
  dict.start({language:'pt-BR'}).catch(err=>{if(err&&err.code==='unavailable'){document.body.classList.remove('has-dict')}else if(err&&err.code!=='stopped')note('Não consegui ouvir agora. Pode digitar ou usar o microfone do teclado.')});
  if(micTarget)micTarget.focus();return}
 const op=e.target.closest('[data-opt]');if(op){if(op.dataset.opt==='status'&&op.getAttribute('aria-pressed')!=='true')op.parentNode.querySelectorAll('[data-opt=status]').forEach(b=>b.setAttribute('aria-pressed','false'));op.setAttribute('aria-pressed',String(op.getAttribute('aria-pressed')!=='true'));if(op.dataset.opt==='canais'||op.dataset.opt==='fmts'){const f=op.closest('.edit'),g=n=>[...f.querySelectorAll(`[data-opt=${n}][aria-pressed=true]`)].map(b=>b.dataset.v);f.classList.toggle('posta',posta({canais:g('canais'),fmts:g('fmts'),lab:f.querySelector('[data-fld=lab]').value}))}return}
 const po=e.target.closest('[data-post]');if(po){const id=po.dataset.post,c=po.dataset.c,a=Object.assign({},adj[id]||{});a.postado=Object.assign({},a.postado||{});if(a.postado[c])delete a.postado[c];else a.postado[c]=true;adj[id]=a;saveAdj(id);render();return}
 const rw=e.target.closest('[data-row]');if(rw&&!e.target.closest('input,button,a,label,select,textarea')){editing=rw.dataset.row;render();return}
 const ed=e.target.closest('[data-edit]');if(ed){editing=ed.dataset.edit;render();const f=document.querySelector(`[data-form="${editing}"] input`);if(f)f.focus();return}
 const edm=e.target.closest('[data-edem]');if(edm){editing='dem:'+edm.dataset.edem;renderDem();const f=document.querySelector('#demandas .edit input');if(f)f.focus();return}
 if(e.target.closest('[data-cancel]')){editing=null;document.activeElement.blur();render();return}
 const sv=e.target.closest('[data-save]');if(sv){doSave(sv.dataset.save);return}
 const ds=e.target.closest('[data-dsave]');if(ds){doDemSave(ds.dataset.dsave);return}
 const rm=e.target.closest('[data-rm]');if(rm){const id=rm.dataset.rm,t=tmap[id];if(!rm.dataset.sure){rm.dataset.sure=1;rm.textContent='Tem certeza?';return}
  if(t&&t.extra){setInfo(t.ev.id,{extras:((info[t.ev.id]||{}).extras||[]).filter(p=>p.id!==id)})}else{adj[id]=Object.assign({},adj[id]||{},{del:true});saveAdj(id)}editing=null;render();return}
 const rs=e.target.closest('[data-restore]');if(rs){const ev=EV.find(x=>x.id===rs.dataset.restore);if(ev)ev.tasks.forEach(t=>{if(adj[t.id]&&adj[t.id].del){adj[t.id]=Object.assign({},adj[t.id],{del:false});saveAdj(t.id)}});render();return}
 const ap=e.target.closest('[data-addp]');if(ap){const box=ap.closest('.addp'),v=k=>box.querySelector(`[data-np="${k}"]`).value.trim();const lab=v('lab');if(!lab){box.querySelector('[data-np="lab"]').focus();return}const id=ap.dataset.addp;
  const nid=id+'-x'+Date.now().toString(36);const ex=((info[id]||{}).extras||[]).concat([{id:nid,lab,fmt:'',due:v('due')||key(EV.find(x=>x.id===id).s)}]);setInfo(id,{extras:ex});document.activeElement.blur();box.querySelector('[data-np="lab"]').value='';editing=nid;render();return}
 const day=e.target.closest('.day');if(day){sel=day.dataset.k;render();return}
 const rb=e.target.closest('#range button');if(rb){rng=rb.dataset.r;render();return}
 const c=e.target.closest('.chip');if(c){flt=c.dataset.f;render();return}
 const x=e.target.closest('[data-del]');if(x){const id=x.dataset.del;if(x.dataset.sure){dem=dem.filter(d=>d.id!==id);if(db)db.collection('demandas').doc(id).delete().catch(()=>{});else saveLocalDem();renderDem()}else{x.dataset.sure=1;x.textContent='apagar?'}}});
document.getElementById('agenda').addEventListener('toggle',e=>{const d=e.target;if(d.dataset&&d.dataset.ev){d.open?open.add(d.dataset.ev):open.delete(d.dataset.ev)}},true);
function saveLocalDem(){try{localStorage.setItem('cn-dem',JSON.stringify(dem))}catch(e){}}
document.getElementById('addForm').addEventListener('submit',async e=>{e.preventDefault();const tx=document.getElementById('dTexto');const v=tx.value.trim();if(!v)return;
 const d={texto:v,frente:document.getElementById('dFrente').value,prazo:document.getElementById('dPrazo').value||'',feito:false,criado:Date.now()};tx.value='';
 if(db){try{await db.collection('demandas').add(d)}catch(err){note('Não consegui salvar agora. Tenta de novo em instantes.')}}else{d.id='l'+d.criado;dem.push(d);saveLocalDem();renderDem()}});
try{info=JSON.parse(localStorage.getItem('cn-info')||'{}')}catch(e){}
render();
const local=()=>{try{dem=JSON.parse(localStorage.getItem('cn-dem')||'[]')}catch(e){}renderDem()};
const timer=setTimeout(()=>{if(!db){local();note('Salvando só neste aparelho por enquanto.')}},10000);
(async()=>{try{const d=window.claude&&await window.claude.use('dictation');if(!d)return;dict=d;document.body.classList.add('has-dict');
 d.onFinal(({text})=>{if(!micTarget)return;const v=micTarget.value;micTarget.value=v?v+text:text.replace(/^\s+/,'')});
 d.onPartial(({text})=>{if(micBtn)micBtn.dataset.partial=text});
 d.onState(({state})=>{document.querySelectorAll('.mic').forEach(b=>b.classList.toggle('on',state!=='idle'&&b===micBtn));
  if(state==='idle'&&micTarget){micTarget.dispatchEvent(new Event('change',{bubbles:true}));micTarget=null;micBtn=null}});
}catch(e){}})();
(async()=>{try{const c=window.claude&&await window.claude.use('db');if(!c){clearTimeout(timer);local();note('Salvando só neste aparelho.');return}
 db=c;
 db.collection('entregas').onSnapshot(s=>{clearTimeout(timer);const n={};s.docs.forEach(d=>{const v=d.data();if(v&&v.feito)n[d.id]=true});done=n;soft()},()=>{});
 db.collection('eventos').onSnapshot(s=>{const n={};s.docs.forEach(d=>{n[d.id]=Object.assign({},d.data())});info=n;soft()},()=>{});
 db.collection('ajustes').onSnapshot(s=>{const n={};s.docs.forEach(d=>{n[d.id]=Object.assign({},d.data())});adj=n;soft()},()=>{});
 db.collection('demandas').onSnapshot(s=>{clearTimeout(timer);dem=s.docs.map(d=>Object.assign({id:d.id},d.data()));if(!editing)renderDem()},()=>{});
 }catch(e){}})();
}
