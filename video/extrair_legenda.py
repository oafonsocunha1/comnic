import sys,subprocess,numpy as np,cv2
src=sys.argv[1]; W,H=1120,200; X,Y=520,1820
dec=subprocess.Popen(['ffmpeg','-v','error','-i',src,'-vf',f'crop={W}:{H}:{X}:{Y}','-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgra','-s',f'{W}x{H}','-r','60','-i','-','-c:v','qtrle','band.mov'],stdin=subprocess.PIPE)
n=0
while True:
    b=dec.stdout.read(W*H*3)
    if len(b)<W*H*3: break
    f=np.frombuffer(b,np.uint8).reshape(H,W,3)
    g=cv2.cvtColor(f,cv2.COLOR_BGR2GRAY)
    m=(g>95).astype(np.uint8)
    k,lab,st,_=cv2.connectedComponentsWithStats(m,8)
    big=[i for i in range(1,k) if st[i,3]>=30 and st[i,4]>=150]
    out=np.zeros((H,W,4),np.uint8)
    if big:
        x0=min(st[i,0] for i in big)-25; y0=min(st[i,1] for i in big)-30
        x1=max(st[i,0]+st[i,2] for i in big)+25; y1=max(st[i,1]+st[i,3] for i in big)+20
        keep=np.zeros_like(m)
        for i in range(1,k):
            x,y,w,h,a=st[i]
            if x>=x0 and y>=y0 and x+w<=x1 and y+h<=y1: keep[lab==i]=1
        keep=cv2.dilate(keep,np.ones((5,5),np.uint8))
        alpha=np.clip((g.astype(np.float32)-55)*3,0,255)*keep
        out[...,:3]=f; out[...,3]=alpha.astype(np.uint8)
    enc.stdin.write(out.tobytes()); n+=1
enc.stdin.close(); enc.wait(); print('frames',n)
