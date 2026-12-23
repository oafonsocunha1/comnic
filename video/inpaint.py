import cv2, numpy as np, sys
src, out = sys.argv[1], sys.argv[2]
cap = cv2.VideoCapture(src)
# mask from a late frame (dark blurry background)
cap.set(cv2.CAP_PROP_POS_MSEC, 14500); ok, f = cap.read()
g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)
m = np.zeros_like(g)
roi = g[580:700, 230:490]
m[580:700, 230:490] = (roi > 140).astype(np.uint8)*255
m = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))
cv2.imwrite(out+'.mask.png', m)
cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
fps = cap.get(cv2.CAP_PROP_FPS); w=int(cap.get(3)); h=int(cap.get(4))
vw = cv2.VideoWriter(out, cv2.VideoWriter_fourcc(*'mp4v'), fps, (w,h))
n=0
while True:
    ok, f = cap.read()
    if not ok: break
    vw.write(cv2.inpaint(f, m, 7, cv2.INPAINT_TELEA)); n+=1
vw.release(); print(n, int(m.sum()/255))
