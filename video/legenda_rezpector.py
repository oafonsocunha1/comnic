P=[(0.3,0.9,"nós queremos"),(1.0,1.4,"entregar o"),(1.5,2.0,"máximo que"),(2.1,3.0,"aqui hoje"),(3.4,4.0,"pai"),
(4.8,5.6,"recebe todo"),(5.7,6.0,"louvor"),(6.6,7.4,"recebe toda"),(7.5,8.0,"adoração"),(8.6,9.2,"toda nossa"),
(9.4,9.9,"gratidão"),(10.7,11.4,"toda honra"),(11.9,12.6,"toda glória"),(13.4,14.0,"totalmente a"),(14.1,14.5,"ti pai"),
(14.6,15.5,"porque nós"),(15.6,16.2,"não somos"),(16.3,16.9,"capazes de"),(17.0,17.2,"nada"),(17.8,18.5,"a honra"),
(18.6,19.4,"a glória"),(19.6,20.3,"o potencial"),(21.1,22.0,"tudo está"),(22.2,23.2,"baseado no"),(23.3,23.7,"teu nome"),
(24.2,24.8,"no nome"),(25.0,25.6,"poderoso de"),(25.7,27.3,"Jesus")]
import sys
UP=len(sys.argv)>2 and sys.argv[2]=='up'
def ts(t):
  cs=int(round(t*100));return f"{cs//360000}:{cs//6000%60:02d}:{cs//100%60:02d}.{cs%100:02d}"
LIME="&H3CF0B4&"   # BGR of verde-limao ~ B4F03C
hdr=f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: L,Rezpector,{sys.argv[1]},&H00FFFFFF,&H00FFFFFF,&H70000000,&H00000000,0,0,0,0,100,100,-7,0,1,5,0,5,60,60,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
out=[hdr]
for i,(a,b,txt) in enumerate(P):
  if UP: txt=txt.upper()
  nxt=P[i+1][0] if i+1<len(P) else 99
  end=nxt-0.05 if nxt-b<=0.7 else b+0.3
  ws=txt.split(); L=sum(len(w) for w in ws); span=b-a; t=a; starts=[]
  for w in ws: starts.append(t); t+=span*len(w)/L
  for k,w in enumerate(ws):
    s=starts[k]; e=starts[k+1] if k+1<len(ws) else end
    parts=[]
    for j,x in enumerate(ws):
      if j<k: parts.append("{\\alpha&H00&\\c&HFFFFFF&\\3c&H000000&\\3a&H70&\\fscx100\\fscy100}"+x)
      elif j==k: parts.append("{\\alpha&H00&\\c"+LIME+"\\3c"+LIME+"\\3a&HA0&\\fscx114\\fscy114\\t(0,180,\\fscx100\\fscy100)}"+x)
      else: parts.append("{\\alpha&H90&\\c&HFFFFFF&\\3c&H000000&\\3a&H70&\\fscx100\\fscy100}"+x)
    pre="{\\blur6"
    if k==0: pre+="\\fad(140,0)\\move(960,560,960,540,0,180)"
    else: pre+="\\pos(960,540)"
    if k==len(ws)-1: pre+="\\fad(0,160)" if k else ""
    if k==len(ws)-1 and k==0: pre=pre.replace("\\fad(140,0)","\\fad(140,160)")
    if k==len(ws)-1: # sung word turns white just before leaving
      pass
    pre+="}"
    out.append(f"Dialogue: 0,{ts(s)},{ts(e)},L,,0,0,0,,{pre}"+"{\\fsp-7} ".join(parts)+"\n")
open('leg.ass','w').write("".join(out))
