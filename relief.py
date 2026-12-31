# Relieful, din curbele de nivel ale planului oficial din 1911 (malul drept) și din modelul EU-DEM (malul stâng)
import numpy as np,re,json
from scipy import ndimage as nd
from scipy.interpolate import LinearNDInterpolator,NearestNDInterpolator
a,c=.99796267,-.00093023
def M(p):
    p=np.array(p,float);x=p[:,0]/1.182617+3450;y=p[:,1]/1.182617+3960
    return np.c_[a*x-c*y-5215.615,c*x+a*y-4715.668]
POALE=[(0,760),(150,750),(185,800),(190,860),(240,900),(300,905),(400,900),(470,880),(530,860),(600,845),(690,810),(780,780),(830,720),(860,650),(885,560),(900,490),(1000,470),(1090,455),(1140,470),(1180,520),(1185,600),(1170,680),(1140,760),(1110,850),(1090,900),(1070,970),(1050,1040),(1040,1100),(1010,1200),(1010,1300),(980,1400),(980,1550),(960,1640),(930,1760),(900,1816)]
C5=[(0,850),(100,850),(130,900),(230,935),(300,930),(400,920),(550,870),(700,830),(780,780),(850,740),(880,680),(960,600),(1030,540),(1080,530),(1130,570),(1155,610),(1140,680),(1110,755),(1070,850),(1040,900),(1015,970),(990,1030),(970,1100),(940,1200),(935,1330),(930,1500),(900,1600),(850,1700),(800,1816)]
C10=[(0,900),(100,905),(150,930),(200,935),(300,950),(400,940),(500,905),(560,905),(690,900),(790,880),(860,840),(905,770),(960,690),(1020,620),(1070,570),(1105,585),(1125,620),(1110,670),(1085,750),(1035,850),(990,930),(960,990),(920,1040),(890,1120),(885,1330),(880,1500),(840,1600),(770,1700),(700,1816)]
SUS=[(0,960),(110,960),(200,945),(300,975),(380,965),(500,935),(560,945),(690,1000),(800,1022),(870,1020),(930,990),(975,930),(1020,850),(1050,790),(1080,750),(1100,650),(1090,600),(1050,640),(990,720),(940,800),(890,880),(800,930),(700,930),(780,1100),(790,1250),(770,1330),(770,1500),(700,1620),(600,1816)]
def des(L,h,st=18):
    P=[]
    for p,q in zip(L,L[1:]):
        n=max(1,int(np.hypot(q[0]-p[0],q[1]-p[1])/st));P+=[(p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n) for i in range(n)]
    return [(x,y,h) for x,y in P+[L[-1]]]
def uranusH(G,X0,Z0,D,NX,NZ):
    P=des(POALE,1.0)+des(C5,5.5)+des(C10,10.5)+des(SUS,14)
    P+=[(x,y,14.8) for x in range(-300,700,90) for y in range(1080,1816,90)]+[(x,y,14.8) for x in range(-300,0,90) for y in range(960,1080,60)]
    P+=[(x,y,1.0) for x in range(-100,860,80) for y in range(150,640,80)]+[(x,y,.7) for y in range(560,1816,80) for x in range(1240,1700,80)]
    P=np.array(P,float);W=M(P[:,:2]);f=LinearNDInterpolator(W,P[:,2]);n=NearestNDInterpolator(W,P[:,2]);h=f(G);h=np.where(np.isnan(h),n(G),h)
    h=nd.gaussian_filter(h.reshape(NZ,NX),.55).ravel()
    # stadionul: platformă săpată în versant
    dx,dz=G[:,0]+1476,G[:,1]+60;c,s=np.cos(-.42),np.sin(-.42);r=np.hypot((dx*c+dz*s)/118,(-dx*s+dz*c)/90);t=np.clip((1.45-r)/.4,0,1);t=t*t*(3-2*t);return h*(1-t)+6.4*t
DEAL=[(1640,1440),(1645,1472),(1700,1478),(1755,1458),(1840,1428),(1895,1360),(1935,1290),(1985,1225),(2050,1160),(2066,1092),(2000,1100),(1950,1125),(1890,1165),(1845,1210),(1800,1262),(1740,1312),(1690,1365),(1655,1405)]
DEAL2=[(1692,1430),(1740,1412),(1845,1385),(1848,1350),(1862,1300),(1882,1268),(1925,1222),(1925,1200),(1900,1202),(1862,1230),(1848,1262),(1820,1290),(1762,1322),(1738,1335),(1702,1380)]
DEAL3=[(1745,1398),(1838,1368),(1846,1325),(1868,1275),(1852,1270),(1790,1330),(1755,1360)]
def dealul():
    X0,Z0,D,NX,NZ=-440,120,12,42,36
    G=np.array([[X0+i*D,Z0+j*D] for j in range(NZ) for i in range(NX)],float)
    P=des(DEAL+DEAL[:1],0,8)+des(DEAL2+DEAL2[:1],8.6,8)+des(DEAL3+DEAL3[:1],10.6,8)+[(1800,1345,10.8),(1825,1355,10.8),(1850,1300,10.7),(1780,1380,10.6)]
    P=np.array(P,float);W=M(P[:,:2]);h=LinearNDInterpolator(W,P[:,2])(G);h=np.where(np.isnan(h),0,h)
    import cv2
    m=np.zeros((900,1200),np.uint8);pl=M(DEAL);cv2.fillPoly(m,[np.round((pl-[X0-100,Z0-100])).astype(np.int32)],1);ins=m[(G[:,1]-Z0+100).astype(int),(G[:,0]-X0+100).astype(int)]
    h=h*ins;h=nd.gaussian_filter(h.reshape(NZ,NX),.5);h[h<.05]=0
    return [X0,Z0,D,NX,NZ,np.round(h,2).ravel().tolist()],np.round(pl).astype(int).tolist()
if __name__=='__main__':
    E=np.array([float(x) for x in open('date/eudem.txt').read().split()]);R=len(E)//56;E=E[:R*56].reshape(R,56)
    s=nd.percentile_filter(E,30,size=(3,3)) # clădirile ies din modelul satelitar
    s=nd.gaussian_filter(s,1.0)-72.2;x0=-2100+80*28;s=np.clip(s[:,28:],0,7.5) # de la x=140 spre est
    xs=x0+80*np.arange(28);zs=-740+80*np.arange(R);X,Z=np.meshgrid(xs,zs)
    r=[(-316,-228),(-250,-110),(-120,10),(20,60),(140,140),(309,184),(467,200),(593,249),(658,359),(670,412)]
    r=np.array([(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t) for p,q in zip(r,r[1:]) for t in np.linspace(0,1,8)])
    d=np.min(np.hypot(X[...,None]-r[:,0],Z[...,None]-r[:,1]),-1)
    t=np.clip((d-60)/260,0,1);s=s*t*t*(3-2*t);t=np.clip((X-230)/240,0,1);s=s*t*t*(3-2*t);s=np.where((Z>250)&(X<700),0,s)
    s=nd.gaussian_filter(s,.6)
    print(np.round(s,1))
    dl,pl=dealul();print('deal',max(dl[5]))
    import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt;plt.imshow(np.array(dl[5]).reshape(dl[4],dl[3]),extent=(-440,64,552,120));plt.plot([-242,-212,-182],[362,403,317],'r.');plt.savefig('/tmp/d.png')
    open('src/0692_relief.js','w').write('const HD='+json.dumps(dl,separators=(',',':'))+',DEALP='+json.dumps(pl,separators=(',',':'))+';\n'+'// calculat de relief.py: înălțimea terenului la est de Piața Unirii, din EU-DEM (25 m), netezită\nconst HE='+json.dumps([int(x0),-740,80,28,R,np.round(s,1).ravel().tolist()],separators=(',',':'))+';\n'
    'function He(x,z){const a=(x-HE[0])/HE[2],b=(z-HE[1])/HE[2],i=Math.max(0,Math.min(HE[3]-2,Math.floor(a))),j=Math.max(0,Math.min(HE[4]-2,Math.floor(b)));if(a<=0)return 0;const u=Math.min(1,a-i),v=Math.max(0,Math.min(1,b-j)),g=(p,q)=>HE[5][q*HE[3]+p];return(g(i,j)*(1-u)+g(i+1,j)*u)*(1-v)+(g(i,j+1)*(1-u)+g(i+1,j+1)*u)*v}\n')
