# așază axa fiecărei străzi pe mijlocul culoarului liber dintre borduri și clădiri (programare dinamică pe deplasări laterale)
import numpy as np,json
from scipy import ndimage as nd
W,H=5787,2480;S=.75;X0,Z0=-2060,-740
t=np.fromfile('hm/tm',np.uint8).reshape(H,W);roof=(t==10)|(t==11);road=(t==1)|(t==2)|(t==9)
g=nd.grey_closing(road.astype(np.uint8),size=5)>0;road=g&~roof
Dr=nd.distance_transform_edt(road)*S;Db=nd.distance_transform_edt(~roof)*S
_ub=json.loads(__import__('subprocess').check_output(['node','-e',"const s=require('fs').readFileSync('src/0707_uranusdate.js','utf8');console.log(JSON.stringify(Object.values(eval(s+';UD').b)))"]))
import cv2
_m=np.zeros((H,W),np.uint8)
for p in _ub:cv2.fillPoly(_m,[np.round((np.array(p,float)-[X0,Z0])/S).astype(np.int32)],1)
DrU=nd.distance_transform_edt(road&(_m==0))*S
def smp(D,x,z):
    i=np.clip(((x-X0)/S).astype(int),0,W-1);j=np.clip(((z-Z0)/S).astype(int),0,H-1);return D[j,i]
def dens(P,st=8):
    P=np.array(P,float);L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];n=max(2,int(round(L[-1]/st)));s=np.linspace(0,L[-1],n+1);return np.c_[np.interp(s,L,P[:,0]),np.interp(s,L,P[:,1])]
O=np.arange(-26,26.01,.5);oc=np.fromfile('hm/occ',np.uint8).reshape(H,W)>0;Do=nd.distance_transform_edt(~oc)*S
def fit(P,w,z):
    Q=dens(P);T=np.gradient(Q,axis=0);T/=np.hypot(T[:,0],T[:,1])[:,None];T=nd.uniform_filter1d(T,3,axis=0,mode='nearest');N=np.c_[-T[:,1],T[:,0]]
    X=Q[:,0,None]+N[:,0,None]*O;Z=Q[:,1,None]+N[:,1,None]*O
    lim={'sud':6,'baza':6,'vest':9,'dudesti':10}.get(z,26);c=np.where(np.abs(O)>lim,50,0)-5*np.minimum(smp(Db,X,Z),w/2+2.5)-2.4*np.minimum(smp(DrU if z=='uranus' else Dr,X,Z),w/2+1)-1.2*np.minimum(smp(Do,X,Z),w/2+1)+.012*O**2
    if z=='uranus':c=c+15*(smp(DrU,X,Z)<.1)
    pen=(.7 if z=='uranus' else 1.6)*(O[:,None]-O[None])**2;C=c[0].copy();B=[]
    for k in range(1,len(Q)):
        M=C[:,None]+pen;b=M.argmin(0);B.append(b);C=M[b,np.arange(len(O))]+c[k]
    k=C.argmin();I=[k]
    for b in B[::-1]:k=b[k];I.append(k)
    o=O[np.array(I[::-1])];o=nd.gaussian_filter1d(o,1.2,mode='nearest');R=Q+N*o[:,None]
    return R,o,smp(Db,R[:,0],R[:,1])
def simp(P,tol=.25):
    P=np.array(P)
    def f(a,b):
        if b-a<2:return [a]
        d=P[b]-P[a];L=np.hypot(*d)+1e-9;q=np.abs(d[0]*(P[a+1:b,1]-P[a,1])-d[1]*(P[a+1:b,0]-P[a,0]))/L;k=q.argmax()
        return f(a,a+1+k)+f(a+1+k,b) if q[k]>tol else [a]
    return P[f(0,len(P)-1)+[len(P)-1]]
import cv2,subprocess
RG=json.loads(subprocess.check_output(['node','-e',"const fs=require('fs');const s=fs.readFileSync('src/0707_uranusdate.js','utf8')+fs.readFileSync('src/070865_suddate.js','utf8');const [U,S]=eval(s+';[UD,SD]');console.log(JSON.stringify([U.r,S.A,S.B]))"]))
inr=lambda p,r:cv2.pointPolygonTest(np.array(r,np.float32),(float(p[0]),float(p[1])),False)>=0
def taie(P,f):
    Q=dens(P,2);k=[i for i,p in enumerate(Q) if f(p)]
    if len(k)<8:return None
    # cea mai lungă bucată continuă
    b=[[k[0]]]
    for i in k[1:]:
        if i-b[-1][-1]<=6:b[-1].append(i)
        else:b.append([i])
    b=max(b,key=len);return simp(Q[b[0]:b[-1]+1],.1).tolist() if len(b)>8 else None
ST=[];vz=set();R={}
def near(p,P):
    P=np.array(P,float);b=(1e9,None)
    for a,c in zip(P[:-1],P[1:]):
        d=c-a;u=np.clip(((p-a)@d)/(d@d+1e-9),0,1);q=a+d*u;h=np.hypot(*(p-q))
        if h<b[0]:b=(h,q)
    return b
for z,n,P,w in json.load(open('hm/dr_st0.json')):
    if (z,n) in vz and z=='uranus':z='vest'
    if z=='baza':n=str(len([1 for q in vz if q[0]=='baza']))
    if n=='STR. BRUTUS':continue
    vz.add((z,n))
    if z=='uranus':P=taie(P,lambda p:inr(p,RG[0]) or 'SPLAI' in n or 'IZVOR' in n or 'SEPT' in n or np.hypot(p[0]+620,p[1]+530)<60)
    if z=='sud':P=taie(P,lambda p:inr(p,RG[1]) or inr(p,RG[2]))
    if P is None:continue
    ST.append([z,n,P,w])
for z,n,P,w in ST:
    if z=='dudesti' and n not in('STR. ASĂU','STR. VULTURILOR','STR. NERVA TRAIAN','STR. MAXIMILIAN POPPER') or 'MITROPOLIEI' in n:R[z,n]=(np.array(P,float),w);continue
    r,o,d=fit(P,w,z)
    if z=='uranus':r,o2,d=fit(r,w,z)
    R[z,n]=(r,w);print(z,n,'max',round(np.abs(o).max(),1),'liber min',d.min().round(1),'<',w/2)
# capetele care atingeau altă stradă o ating și acum
for z,n,P,w in ST:
    for e in(0,-1):
        p=np.array(P[e],float);b=None
        for z2,n2,P2,w2 in ST:
            if n2==n or z2!=z:continue
            h,_=near(p,P2)
            if h<9 and(b is None or h<b[0]):b=(h,z2,n2)
        if b:
            r=R[z,n][0];h,q=near(r[e],R[b[1],b[2]][0])
            if h<16 and h>.4:
                k=min(4,len(r)-1)
                for i in range(k):
                    j=i if e==0 else -1-i;r[j]+= (q-r[e if e==0 else -1])*0 if i else 0
                r=np.vstack([q,r]) if e==0 else np.vstack([r,q]);R[z,n]=(r,w)
def cap(a,ea,b,eb):
    A,wa=R[a];B,wb=R[b];B[eb]=A[ea]*.5+B[eb]*.5;A[ea]=B[eb]
cap(('sud','CALEA RAHOVEI'),-1,('uranus','CALEA RAHOVEI'),0);cap(('sud','B-DUL GEORGE COȘBUC'),-1,('uranus','B-DUL GEORGE COȘBUC'),0)
I=R['uranus','STR. IZVOR'];h,q=near(I[0][-1],R['uranus','CALEA 13 SEPTEMBRIE'][0]);print('izvor-13sept',h);R['uranus','STR. IZVOR']=(np.vstack([I[0],q]),I[1])
h,q=near(R['uranus','CALEA 13 SEPTEMBRIE'][0][0],R['uranus','STR. URANUS'][0]);print('sept-uranus',h);r,w=R['uranus','CALEA 13 SEPTEMBRIE'];R['uranus','CALEA 13 SEPTEMBRIE']=(np.vstack([q,r]),w)
r=R['uranus','STR. JUSTIȚIEI'][0]
for p in r:
    if np.hypot(p[0]+600,p[1]-222)<14:p+=[-1.3,1.1]
g=R['est','STR. AVRAM GOLDFADEN'];G=g[0];G=G[G[:,0]<1055];h,q=near(G[0],R['est','CALEA VĂCĂREȘTI'][0]);R['est','STR. AVRAM GOLDFADEN']=(np.vstack([q,G,R['dudesti','CALEA DUDEȘTI'][0][0]]),g[1])
out={}
for(z,n),(r,w) in R.items():
    if z=='dudesti' and n not in('STR. ASĂU','STR. VULTURILOR','STR. NERVA TRAIAN','STR. MAXIMILIAN POPPER'):continue
    out.setdefault(z,{})[n]=np.round(simp(r),1).tolist()
open('src/07081_axe.js','w').write('// calculat de fit.py: axele străzilor, așezate pe mijlocul culoarului dintre borduri și clădiri\nconst AXE='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
import os;print(os.path.getsize('src/07081_axe.js'))
