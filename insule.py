# recalculează insulele din rețeaua de străzi: străzi cu lățime constantă + trotuare, restul e teren de insulă
import json,numpy as np,cv2,sys
S=.5;D=json.load(open('hm/ins.json'));X0,Z0=-2060,-740;W,H=7000,3400
P=lambda p:np.round((np.array(p,float)-[X0,Z0])/S).astype(np.int32)
def zona(z):
    d=D[z];R=np.zeros((H,W),np.uint8);cv2.fillPoly(R,[P(d['regiuni'][z])],1)
    B=np.zeros((H,W),np.uint8)
    for k in d['K']:cv2.fillPoly(B,[P(k)],1)
    U=np.zeros((H,W),np.uint8)
    for u in d['uoc']:cv2.fillConvexPoly(U,cv2.convexHull(P(u)),1)
    A=np.zeros((H,W),np.uint8);wd=.25
    for a,w in d['reg']:cv2.polylines(A,[P(a)],False,1,max(1,int(round((w+2*wd)/S))))
    return R,B,U,A
if __name__=='__main__':
    z=sys.argv[1];R,B,U,A=zona(z);im=np.full((H,W,3),255,np.uint8);im[R>0]=(200,200,200);im[(B>0)]=(190,230,190);im[A>0]=(255,190,120);im[(U>0)]=im[U>0]//2
    ys,xs=np.where(R>0);x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max();im=im[y0:y1,x0:x1];f=1900/max(im.shape);im=cv2.resize(im,None,fx=f,fy=f,interpolation=cv2.INTER_AREA);cv2.imwrite('/tmp/ins_%s.png'%z,im);print(im.shape,(R.sum()-(R&B).sum())*S*S,(R&A).sum()*S*S)
