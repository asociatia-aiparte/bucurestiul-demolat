# așază mașinile, oamenii și felinarele pe harta de sol obținută din geometrie
import numpy as np,json,math
from scipy import ndimage as nd
W,H,S,X0,Z0=3600,4000,.25,-440,-660
ty=np.fromfile('hm/ty',np.uint8).reshape(H,W);ob=np.fromfile('hm/ob',np.uint8).reshape(H,W)>0;hy=np.fromfile('hm/hy',np.float32).reshape(H,W)
C=lambda x,z:(int((z-Z0)/S),int((x-X0)/S));P=lambda j,i:(X0+(i+.5)*S,Z0+(j+.5)*S)
lab,_=nd.label(nd.binary_closing(~nd.binary_dilation(ob,iterations=2)));aer=lab==lab[C(110,20)]   # afară, legat de carosabil
car=(ty==1)&~nd.binary_dilation(ob,iterations=2)&aer
dk,(kj,ki)=nd.distance_transform_edt(ty==1,return_indices=True);dk*=S      # distanța până la bordură
dc=nd.distance_transform_edt(car)*S
CAM=[(94,1.75)]
A=((441-430)/2.66,(532-400)/2.66);B=((598-430)/2.66,(384-400)/2.66);L=math.hypot(B[0]-A[0],B[1]-A[1]);d=((B[0]-A[0])/L,(B[1]-A[1])/L)
PF=lambda x,z:(A[0]+d[0]*x-d[1]*z,A[1]+d[1]*x+d[0]*z);ms=lambda x,y:(x*.7163-246.8,y*.7163-246.9);mz=lambda x,y:((x-430)/2.66,(y-400)/2.66)
CAM=[(*PF(*q),7.5) for q in((94,33),(98,36),(70,17),(33,14),(34,15),(40,62))]+[(*ms(149,68),9),(*ms(478,300),7),(*mz(225,196),7),(*mz(220,190),7),(*mz(598,268),7),(-338,-196,7),(-336,-206,7),(-336,-208,7),(-303,-222,8),(-316,-196,8),(-324,-190,6),(214,-118,8),(246,-497,8),(238,-70,6)]
lib=lambda x,z,r=0:all(math.hypot(x-a,z-b)>c+r for a,b,c in CAM)
cars=[]
def loc(x,z,a,m=.18):
    c,s=math.cos(a),math.sin(a)
    for u in np.linspace(-2.17-m,2.17+m,12):
        for v in(-.86-m,-.3,.3,.86+m):
            j,i=C(x+c*u-s*v,z+s*u+c*v)
            if not(0<=j<H and 0<=i<W) or not car[j,i]:return False
    for q in cars:
        # separare pe axe pentru dreptunghiuri
        dx,dz=q[0]-x,q[1]-z
        if math.hypot(dx,dz)<9 and not sep(x,z,a,q[0],q[1],q[2]):return False
    return lib(x,z)
def sep(x,z,a,X,Z,b):
    def co(x,z,a):return[(x+math.cos(a)*u-math.sin(a)*v,z+math.sin(a)*u+math.cos(a)*v) for u,v in((-2.5,-1.05),(2.5,-1.05),(2.5,1.05),(-2.5,1.05))]
    p,q=co(x,z,a),co(X,Z,b)
    for t in(a,a+math.pi/2,b,b+math.pi/2):
        f=lambda c:[k[0]*math.cos(t)+k[1]*math.sin(t) for k in c]
        if max(f(p))<min(f(q)) or max(f(q))<min(f(p)):return True
    return False
COL=['dac1','dac2','dac3','dac4','dac5'];rg=np.random.default_rng(7)
def add(x,z,a,on,br=None):
    # culoare diferită de a vecinelor
    near=[q[4] for q in cars if math.hypot(q[0]-x,q[1]-z)<16];ch=[c for c in COL if c not in near] or COL
    cars.append([x,z,a,0,ch[int(rg.integers(len(ch)))],int(rg.random()<.22) if br is None else br,on])
def merge_mers(x,z,a):                     # în trafic: păstrează direcția, corectează banda
    for r in np.arange(0,7,.5):
        for t in np.arange(0,2*math.pi,math.pi/6) if r else [0]:
            X,Z=x+math.cos(t)*r,z+math.sin(t)*r
            if loc(X,Z,a,.55):return add(X,Z,a,1)
    print('mers fara loc',round(x),round(z))
def parcat(x,z,sens=1):                    # la bordură, paralel cu ea, pe dreapta
    best=None;j0,i0=C(x,z);R=int(15/S)
    for j in range(j0-R,j0+R,2):
        for i in range(i0-R,i0+R,2):
            if not(0<=j<H and 0<=i<W) or not car[j,i] or not(1.12<=dk[j,i]<=1.36):continue
            X,Z=P(j,i);D=math.hypot(X-x,Z-z)
            if best and D>=best[0]:continue
            # direcția bordurii din două puncte de contact
            nx,nz=(ki[j,i]-i),(kj[j,i]-j);a=math.atan2(nz,nx)-math.pi/2          # bordura pe dreapta
            c,s=math.cos(a),math.sin(a);e=[]
            for u in(-1.9,1.9):
                q=C(X+c*u,Z+s*u);e.append(dk[q])
            if abs(e[0]-e[1])>.3:continue
            a-=math.atan2(e[1]-e[0],3.8)*-1
            if loc(X,Z,a,.08):best=(D,X,Z,a)
    if best:add(best[1],best[2],best[3],0)
    else:print('parcat fara loc',round(x),round(z))
RQ_=json.load(open('hm/cere.json'));tr=[tuple(q) for q in RQ_['t']];pl=lambda x,y:ms((x-151.4)/1.419,y/1.419)
def on(i,t,o):
    a,b=tr[i],tr[i+1];l=math.hypot(b[0]-a[0],b[1]-a[1]);u=((b[0]-a[0])/l,(b[1]-a[1])/l);return a[0]+u[0]*t-u[1]*o,a[1]+u[1]*t+u[0]*o,math.atan2(u[1],u[0])
def banda(pts,o,pas,t0,sens=1):
    s=t0
    P_=pts if sens>0 else pts[::-1];d_=0
    for a,b in zip(P_,P_[1:]):
        l=math.hypot(b[0]-a[0],b[1]-a[1]);u=((b[0]-a[0])/l,(b[1]-a[1])/l)
        while s<d_+l:
            t=s-d_
            if 3<t<l-3:merge_mers(a[0]+u[0]*t-u[1]*o,a[1]+u[1]*t+u[0]*o,math.atan2(u[1],u[0]))
            s+=pas*(.75+.5*float(rg.random()))
        d_+=l
W_=lambda p:[pl(*q) for q in p]
banda(tr[1:8],5.4,46,20);banda(tr[1:8],9.2,58,38);banda(tr[1:8],4.9,52,26,-1);banda(tr[9:],9,30,12);banda(tr[9:],8.6,34,16,-1)
SP=W_([(160,100),(495,133)]);banda(SP,3.1,48,14);banda(SP,3.1,56,30,-1)
banda(W_([(156,54),(520,96)]),0,60,24,-1);banda(W_([(180,146),(486,183)]),1.6,66,40)
banda(W_([(545,150),(628,212),(700,300),(775,400)]),0,48,18);banda(W_([(655,165),(760,250),(840,385)]),2.4,44,14,-1)
banda(W_([(497,215),(466,315),(425,408)]),2.3,52,22);banda(W_([(388,440),(325,505),(262,572)]),2.2,50,14);banda(W_([(290,602),(478,734)]),2.1,60,30,-1);banda(W_([(600,122),(780,162),(960,186)]),2.6,55,20)
banda(W_([(895,500),(1050,715)]),2.6,40,16)
for t in(70,170,265):t=math.radians(t);merge_mers(-359.4+19.5*math.cos(t),-225.2+19.5*math.sin(t),t-math.pi/2)
merge_mers(-292,-231,.38+math.pi)
BV=[(229,-150),(227,-250),(224,-350),(221,-445),(208,-545),(199,-630)];banda(BV,6,44,10);banda(BV,10.5,60,34);banda(BV,6,50,26,-1);banda(BV,10.5,70,8,-1)
CC=[(268,-131),(362,-184),(448,-236)];banda(CC,4,44,20);banda(CC,4,48,12,-1)
banda([(246,-90),(243,-30),(244,60)],5,46,14);banda([(278,-327),(320,-361),(369,-402)],0,55,30)
for q in((238,-215),(238,-290),(237,-300),(237,-400),(215,-250),(214,-380),(300,-158),(330,-176),(222,-560),(246,-150),(280,-95),(300,-75),(306,-70),(340,-40),(290,-587),(380,-560),(330,-370)):parcat(*q)
# parcate la bordură, pe străzile laterale și lângă clădirile publice
for q in((215,350),(232,353),(268,361),(300,369),(345,378),(310,600+22),(330,634),(352,650),(398,684),(415,696),(300,598),(290,560),(300,548),(345,488),(352,480),(240,640),(224,652),(200,720),(214,738),(250,786),(150,528),(640,132),(655,136),(700,146),(720,150),(850,170),(866,172),(900,178),(660,20),(700,24),(840,32),(180,220),(176,250),(170,290),(424,168+14),(440,186),(300,166),(455,360),(1040,600),(1010,560),(700,790),(650,740),(590,905)):parcat(*pl(*q))
for q in((-296,-250),(-289,-246),(-283,-241),(-322,-262),(-345,-162),(-300,-150)):parcat(*q)
# oameni: trotuar, curte, alei, refugii
om=((ty==3)|(ty==4))&~nd.binary_dilation(ob,iterations=2)&(nd.distance_transform_edt(ty!=1)*S>.45)
om&=aer
gr=nd.distance_transform_edt(ty!=5)*S>.3;om&=gr
dd,(oj,oi)=nd.distance_transform_edt(~om,return_indices=True)
O=[];RQ=RQ_['o']
MAG=[(272,-106),(331,-17),(384,-52),(325,-143)]
def inm(x,z):
    c=0
    for (a,b),(e,f) in zip(MAG,MAG[1:]+MAG[:1]):
        if (b>z)!=(f>z) and x<(e-a)*(z-b)/(f-b)+a:c^=1
    return c
def pune(x,z,a,v,r,mx=26):
    j,i=C(x,z)
    if not(0<=j<H and 0<=i<W):return
    if not om[j,i]:
        if dd[j,i]*S>mx:return
        jj,ii=oj[j,i],oi[j,i];X,Z=P(jj,ii);l=math.hypot(X-x,Z-z);e=.3+r*1.6;X2,Z2=X+(X-x)/l*e,Z+(Z-z)/l*e;x,z=(X2,Z2) if om[C(X2,Z2)] else (X,Z)
    if not lib(x,z) or any(math.hypot(x-q[0],z-q[1])<.75 for q in O):return
    if inm(x,z):return
    j,i=C(x,z);O.append([round(x,2),round(z,2),round(float(hy[j,i]),3),round(a,3),v,round(r,3)])
for q in RQ:pune(*q[:5])
r2=lambda:float(rg.random())
for x,z,n,sp in((*on(4,31,5)[:2],9,13),(*on(4,31,-5)[:2],7,13),(*on(10,33,5)[:2],6,13),(*on(10,33,-5)[:2],6,13),(*pl(780,440),9,14),(*pl(400,690),6,30),(*pl(330,470),4,20),(*pl(690,140),8,40),(*pl(300,610),5,14),(-120,-160,9,22),(-290,-243,10,16),(-262,-226,6,8),(-345,-160,8,25),(20,-190,6,30),(100,70,12,35),(125,130,14,40),(-300,-150,5,14),(248,-300,14,30),(205,-400,12,40),(290,-545,12,30),(262,-155,8,12),(300,-80,14,40),(130,-448,9,40),(330,-370,8,40),(215,-250,8,30)):
    for _ in range(n):pune(x+(r2()-.5)*2*sp,z+(r2()-.5)*2*sp*.6,r2()*6.28,int(rg.integers(10)),r2())
# câțiva pietoni pe trecerile marcate
for x0,z0,x1,z1 in((*pl(366,161),*pl(362,132)),(*pl(546,752),*pl(562,770)),(*pl(754,583),*pl(788,599)),(*pl(383,572),*pl(396,578)),(*pl(848,414),*pl(890,446))):
    for k,f in enumerate((.3,.62)):
        x,z=x0+(x1-x0)*f,z0+(z1-z0)*f+(k*.8)
        if car[C(x,z)] and all(math.hypot(x-q[0],z-q[1])>3.6 for q in cars) and lib(x,z):O.append([round(x,2),round(z,2),-.02,round(math.atan2(-(z1-z0),x1-x0)+1.57+3.14*k,3),(1,2,5,6,0,8)[len(O)%6],.5])
# stâlpi de iluminat la bordură, la 27 m unul de altul
zona=np.zeros_like(car);
for a,b,c,e in((-420,-60,-300,-90),(-90,215,-225,-60),(-20,215,-60,180),(-110,60,60,215),(-240,-60,-140,-40),(80,448,-645,-10)):
    j0,i0=C(a,c);j1,i1=C(b,e);zona[max(0,j0):j1,max(0,i0):i1]=1
sol=((ty==3)|(ty==5))&~nd.binary_dilation(ob,iterations=4)&zona;da,(aj,ai)=nd.distance_transform_edt(~((ty==1)&aer),return_indices=True);da*=S
def poisson(m,D,ord):
    out=[];jj,ii=np.nonzero(m)
    for k in ord(jj,ii):
        x,z=P(jj[k],ii[k])
        if all(math.hypot(x-q[0],z-q[1])>D for q in out):out.append((x,z,jj[k],ii[k]))
    return out
rg2=np.random.default_rng(3);perm=lambda jj,ii:np.argsort(ii*.7+jj*.7+rg2.random(len(jj))*6)
Lm=[]
for x,z,j,i in poisson(sol&(da>.5)&(da<.85),29,perm):
    if not lib(x,z,-3.5) or inm(x,z) or math.hypot(x+143,z+180)<11:continue
    a=math.atan2(aj[j,i]-j,ai[j,i]-i)
    q=C(x+math.cos(a)*3.2,z+math.sin(a)*3.2)
    if ty[q] not in(1,2) or ob[C(x+math.cos(a)*1.2,z+math.sin(a)*1.2)]:continue
    e=[round(x,2),round(z,2),round(float(hy[j,i]),3),round(a,3),0]
    # ancora firului de tramvai
    bs=None
    for k in range(len(tr)-1):
        A_,B_=tr[k],tr[k+1];l=math.hypot(B_[0]-A_[0],B_[1]-A_[1]);u=((B_[0]-A_[0])/l,(B_[1]-A_[1])/l);t=(x-A_[0])*u[0]+(z-A_[1])*u[1]
        if 0<t<l:
            X,Z=A_[0]+u[0]*t,A_[1]+u[1]*t;D=math.hypot(X-x,Z-z)
            if D<15 and(not bs or D<bs[0]):bs=(D,X+(X-x)/D*1.7,Z+(Z-z)/D*1.7)
    if bs:e+=[round(bs[1],2),round(bs[2],2)]
    Lm.append(e)
far=np.zeros_like(car)
for a,b,c,e in((-85,75,-130,130),(0,215,60,200)):
    j0,i0=C(a,c);j1,i1=C(b,e);far[j0:j1,i0:i1]=1
al=((ty==3)|(ty==4))&far&aer&~nd.binary_dilation(ob,iterations=6)&(nd.distance_transform_edt(ty!=5)*S<1.1)&(da>5)
for x,z,j,i in poisson(al,21,perm):
    if lib(x,z,-3) and all(math.hypot(x-q[0],z-q[1])>11 for q in Lm):Lm.append([round(x,2),round(z,2),round(float(hy[j,i]),3),0,1])
M=[[round(x,2),round(z,2),round(float(hy[C(x,z)]),3),round(a,3),c,b,on] for x,z,a,_,c,b,on in cars]
assert all(loc is not None for _ in M)
open('src/0695_pozitii.js','w').write('// calculat de asezare.py: mașini [x,z,y,unghi,culoare,break,în mers], oameni [x,z,y,unghi,tip,r], lumini [x,z,y,unghi,glob,tramvai]\nconst POZ='+json.dumps({'m':M,'o':O,'l':Lm},separators=(',',':'))+';\n')
print('masini',len(M),'oameni',len(O),'stalpi',sum(not q[4] for q in Lm),'felinare',sum(q[4] for q in Lm))
