import json,numpy as np,cv2,sys
from skimage.morphology import skeletonize
from scipy import ndimage as ndi
from insule import *
TROT=.25;PAR=17
def dpc(c,e):return cv2.approxPolyDP(c,e/S,True)[:,0,:].astype(float)*S+[X0,Z0]
def linie(P2,k=9):
    P2=np.array(P2,float);n=len(P2)
    if n<5:return P2
    q=np.array([P2[max(0,i-min(k,i,n-1-i)):i+min(k,i,n-1-i)+1].mean(0) for i in range(n)]);return q
def fa(z,apaidx,plaza,extra_ban=[]):
    d=D[z];R,B,U,A=zona(z)
    if z=='uranus':
        q=json.load(open('hm/regc.json'));cv2.fillPoly(R,[P(q['C'])],1)
        for b in q['bl']:cv2.fillPoly(B,[P(b)],1)
        R=cv2.morphologyEx(R,cv2.MORPH_CLOSE,np.ones((25,25),np.uint8))
    for o in D:
        if o==z:continue
        M=np.zeros((H,W),np.uint8)
        for u in D[o]['uoc']:cv2.fillConvexPoly(M,cv2.convexHull(P(u)),1)
        R[cv2.dilate(M,np.ones((5,5),np.uint8))>0]=0
    ap=np.zeros((H,W),np.uint8)
    for i in apaidx:cv2.fillPoly(ap,[P(d['apa'][i])],1)
    ap=cv2.dilate(ap,np.ones((9,9),np.uint8));R[ap>0]=0
    PZ=np.zeros((H,W),np.uint8)
    for p in plaza:cv2.fillPoly(PZ,[P(p)],1)
    V=(R>0)&(B==0);sk=skeletonize(V);dt=cv2.distanceTransform((V).astype(np.uint8),cv2.DIST_L2,5)*S
    da=cv2.distanceTransform((A==0).astype(np.uint8),cv2.DIST_L2,5)*S
    sk&=(da>np.maximum(3,np.minimum(dt*.8,14)))&(PZ==0)
    # taie în noduri
    nb=ndi.convolve(sk.astype(int),np.ones((3,3)),mode='constant')-1;J=sk&(nb>2);sk2=sk&~cv2.dilate(J.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)
    lb,n=ndi.label(sk2,np.ones((3,3)));N=[];Uo=cv2.dilate(U,np.ones((3,3),np.uint8))
    ob=ndi.find_objects(lb)
    for i in range(1,n+1):
        sl=ob[i-1];ys,xs=np.where(lb[sl]==i);ys=ys+sl[0].start;xs=xs+sl[1].start
        if len(xs)<20/S:continue
        pts=set(zip(xs.tolist(),ys.tolist()));e=[p for p in pts if sum((p[0]+a,p[1]+b) in pts for a in(-1,0,1) for b in(-1,0,1))-1==1]
        if len(e)<2:continue
        c=e[0];o=[c];pts.discard(c)
        while True:
            q=[(p[0]-o[-1][0],p[1]-o[-1][1],p) for p in [(o[-1][0]+a,o[-1][1]+b) for a in(-1,0,1) for b in(-1,0,1)] if p in pts]
            if not q:break
            p=min(q,key=lambda t:abs(t[0])+abs(t[1]))[2];pts.discard(p);o.append(p)
        occ=np.mean([Uo[y,x] for x,y in o]);w=np.median([dt[y,x] for x,y in o])*2
        if occ>.04 and z!='uranus' or occ>.15:continue
        q=linie([(x*S+X0,y*S+Z0) for x,y in o],14)
        if np.mean([da[int((b-Z0)/S),int((a-X0)/S)]<PAR for a,b in q])>.6:continue
        N.append([q,round(float(min(6,max(4,w-3.6))),1)])
    # capete: se leagă la cea mai apropiată stradă sau la capătul altei ramuri
    L=[[np.array(a,float),w] for a,w in d['reg']]
    def apro(p,skip):
        best=(1e9,None)
        for j,(a,w) in enumerate(L+N):
            if j-len(L)==skip:continue
            a=np.array(a,float);A0=a[:-1];Dd=a[1:]-A0;t=np.clip(((p-A0)*Dd).sum(1)/np.maximum(1e-9,(Dd**2).sum(1)),0,1);q=A0+Dd*t[:,None];h=np.hypot(*(q-p).T);k=h.argmin()
            if h[k]<best[0]:best=(h[k],q[k])
        return best
    F=[]
    for i,(a,w) in enumerate(N):
        a=np.array(a);q=cv2.approxPolyDP(np.float32(a).reshape(-1,1,2),.7,False)[:,0,:].astype(float);ok=0
        for e in (0,-1):
            h,p=apro(q[e],i)
            if h<26 and p is not None:
                ok+=1;q=np.vstack([[p],q]) if e==0 else np.vstack([q,[p]])
        if ok:F.append([q,w])
    A2=A.copy()
    for a,w in F:cv2.polylines(A2,[P(a)],False,1,int(round((w+2*TROT)/S)))
    BL=((R>0)&(A2==0)&(PZ==0)).astype(np.uint8);BL=cv2.morphologyEx(BL,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(9,9)))
    cs,_=cv2.findContours(BL,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);O=[]
    KM=np.zeros((H,W),np.int32)
    keys=[]
    if z=='uranus':
        for k,p in d['UDb'].items():keys.append(k);cv2.fillPoly(KM,[P(p)],len(keys))
    for c in cs:
        ar=cv2.contourArea(c)*S*S
        if ar<90:continue
        tm=np.zeros((H,W),np.uint8);cv2.drawContours(tm,[c],-1,1,-1);x_,y_,w_,h_=cv2.boundingRect(c)
        if cv2.distanceTransform(cv2.copyMakeBorder(tm[y_:y_+h_,x_:x_+w_],1,1,1,1,cv2.BORDER_CONSTANT),cv2.DIST_L2,5).max()*S<4.2:continue
        p=dpc(c,.55);m=np.zeros((H,W),np.uint8);cv2.drawContours(m,[c],-1,1,-1);k=''
        if keys:
            b=np.bincount(KM[m>0],minlength=len(keys)+1);b[0]=0;k=keys[b.argmax()-1] if b.max() else ''
        O.append([k,[[round(float(v),1) for v in q] for q in p]])
    im=np.full((H,W,3),255,np.uint8);im[R>0]=(190,190,190);im[BL>0]=(190,230,190);im[A2>0]=(255,200,140);im[A>0]=(255,170,90);im[U>0]=im[U>0]//2
    for a,w in F:cv2.polylines(im,[P(a)],False,(0,0,230),2)
    ys,xs=np.where(R>0);im=im[ys.min():ys.max(),xs.min():xs.max()];f=1900/max(im.shape);cv2.imwrite('/tmp/ins_%s.png'%z,cv2.resize(im,None,fx=f,fy=f,interpolation=cv2.INTER_AREA))
    print(z,len(F),'strazi noi',len(O),'insule');return O,[[[[round(float(v),1) for v in q] for q in a],w] for a,w in F]
if __name__=='__main__':
    PU=[[-1850,372],[-1795,330],[-1748,348],[-1752,372],[-1845,392]]
    r={'uranus':fa('uranus',[0],[]),'est':fa('est',[1],[])}
    json.dump(r,open('hm/insule.json','w'))
