import subprocess,numpy as np,cv2,sys
IN=sys.argv[1];W,H=1120,200
src=subprocess.Popen(['ffmpeg','-v','error','-i',IN,'-vf','crop=1120:200:520:1820','-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
msk=subprocess.Popen(['ffmpeg','-v','error','-i','../m3112/band.mov','-vf','alphaextract','-f','rawvideo','-pix_fmt','gray','-'],stdout=subprocess.PIPE)
out=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r','60','-i','-','-c:v','ffv1','bandfix.mkv'],stdin=subprocess.PIPE)
k=np.ones((7,7),np.uint8);n=0
while True:
  a=src.stdout.read(W*H*3);m=msk.stdout.read(W*H)
  if len(a)<W*H*3:break
  f=np.frombuffer(a,np.uint8).reshape(H,W,3).copy()
  if len(m)==W*H:
    mm=(np.frombuffer(m,np.uint8).reshape(H,W)>10).astype(np.uint8)*255
    g=cv2.cvtColor(f,cv2.COLOR_BGR2GRAY)
    nl,lab,st,_=cv2.connectedComponentsWithStats((g>48).astype(np.uint8),8)
    top=set(np.unique(lab[0:3,:]))-{0}
    band=(g>48); band[:40,:]=False; band[155:,:]=False
    for t in top: band[lab==t]=False
    mm[band]=255
    mm=cv2.dilate(mm,k,iterations=2)
    f=cv2.inpaint(f,mm,6,cv2.INPAINT_TELEA)
  out.stdin.write(f.tobytes());n+=1
out.stdin.close();out.wait();print(n)
