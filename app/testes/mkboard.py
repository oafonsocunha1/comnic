p='app.tpl.html';s=open(p).read()
def R(a,b):
    global s
    assert a in s,a[:80]; s=s.replace(a,b,1)
R("const CANAIS=['Instagram NIC',","const CANAIS=['Instagram NIC','Instagram NIC Global',")
R(" if(k==='2027-01-28')"," if(k==='2026-12-25')out.push(Object.assign(mk('natal25','Arte de Feliz Natal','Feed + Stories','NIC'),{hora:'08:00',cn:['Instagram NIC'],criar:add(d,-4)}));\n if(k==='2027-01-01')out.push(Object.assign(mk('anonovo','Arte de Feliz Ano Novo','Feed + Stories','NIC'),{hora:'00:05',cn:['Instagram NIC'],criar:add(d,-3)}));\n if(k==='2027-01-03')out.push(Object.assign(mk('tema2027','Anúncio do tema do ano 2027 (unidade, com o logo novo)','Feed + Stories','NIC'),{hora:'12:00',cn:['Instagram NIC'],criar:add(d,-6)}));\n if(k==='2027-01-28')")
R("[/avisos/i,","[/feliz natal/i,'Celebrar o nascimento de Jesus com a igreja'],[/ano novo/i,'Abrir o ano com esperança em Cristo'],[/tema do ano/i,'Apresentar a direção de Deus pra 2027'],[/avisos/i,")
R("if(/arte-chave|","if(/tema do ano|arte-chave|")
b0=s.index('<div class="board">'); b1=s.index('</div>\n</div></section>',b0)
def card(d,items,mk=''):
    h=''
    for t,b,sm in items:
        tag=('<span class="h3 h3-%s">%s</span>'%(t,t)) if t else ''
        h+='<div class="bi">%s<b>%s</b><small>%s</small></div>'%(tag,b,sm)
    if mk: h+='<div class="mk">%s</div>'%mk
    return '<div class="bd"><h4>%s</h4>%s</div>'%(d,h)
nic=[card('Seg',[('Hub','Retorno do domingo','Reels · 12h')],'✏️ Criar a frase da semana'),
     card('Ter',[('Hero','Anúncio da vez (se tiver)','Feed + Stories · 18h40')],'✏️ Criar a chamada do culto de domingo'),
     card('Qua',[('Help','Frase da semana','Feed · 7h · mesmo modelo')],'✏️ Adiantar anúncios'),
     card('Qui',[('Hub','GAs de quinta','Stories · 12h · a partir de 04/02')],'✏️ Editar o vídeo de avisos'),
     card('Sex',[('Hub','Chamada do culto de domingo','Feed + Stories · 12h · com o tema')],'Folga de criação'),
     card('Sáb',[('Hub','GAs de sábado','Stories · 12h · a partir de 04/02')]),
     card('Dom',[('Hub','Vídeo de avisos','Reels · 18h'),('','Stories ao vivo do culto','')],'🎬 Gravar os avisos da próxima semana')]
cn=[card('Seg',[],'✏️ Criar a frase do sábado'),
    card('Ter',[('Help','Frase do sábado','Feed · 19h')],'✏️ Criar a chamada do sábado'),
    card('Qua',[('Hero','Evento do CNCT (se tiver)','Feed + Stories')]),
    card('Qui',[('Hero','Chamada do sábado','Feed + Stories · 9h30 · colab Rocket/Burn')]),
    card('Sex',[],'Folga'),
    card('Sáb',[('Hub','"É hoje" + cobertura','Stories · Rocket 18h / Burn 20h / juntos 19h')]),
    card('Dom',[('Hub','Retorno do sábado','Reels · 12h · corte, melhores momentos ou trend')],'✏️ Editar o retorno')]
new='<h3 class="bh">⛪ Igreja · @nic.sede</h3>\n  <div class="board">'+''.join(nic)+'</div>\n  <h3 class="bh">🔥 CNCT · @cnct.sede</h3>\n  <div class="board">'+''.join(cn)+'</div>'
s=s[:b0]+new+s[b1+len('</div>'):]
R(".mk{",".bh{margin:18px 0 8px;font:800 18px Montserrat,Inter,sans-serif}\n.mk{")
open(p,'w').write(s)
open('comunic-app.html','w').write(s.replace('__RAW__',open('raw.txt').read().rstrip()+';'))
