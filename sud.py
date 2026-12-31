# Zonele adăugate în decembrie 2026: sudul Căii Rahovei (B), malul drept al Splaiului (A), Piața Puișor (C)
import cv2,numpy as np,json,re
from relief import M,DEAL,dealul
K=1211/1024
UD=json.loads(re.search(r'const UD=(.*);',open('src/0707_uranusdate.js').read()).group(1));RU=[tuple(p) for p in UD['r']]
i=lambda p:RU.index(p)
def arc(a,b):
    a,b=i(a),i(b);n=len(RU);f=[RU[(a+k)%n] for k in range((b-a)%n+1)];g=[RU[(a-k)%n] for k in range((a-b)%n+1)];return f if len(f)<len(g) else g
A=arc((-613,-517),(-437,152))+[(-432,152),(-430,52),(-430,-328),(-452,-352),(-540,-462),(-583,-520)]
B=[(-437,152)]+arc((-437,152),(-844,749))[1:]+[(-790,790),(-700,800),(-610,735),(-560,620),(-390,560),(-300,566),(-110,540),(-45,470),(20,380),(60,222),(-300,222),(-300,52),(-430,52),(-432,152)]
C=[(-1706,268),(-1694,286),(-1696,338),(-1737,351),(-1810,344),(-1994,419),(-2020,360),(-1985,230),(-1880,110),(-1790,30),(-1690,40)]
P=lambda q:[tuple(np.round(v,1)) for v in M(q)]
RAH=P([(1845,985),(1700,1095),(1575,1210),(1430,1350)]);print('Rahovei',RAH)
ST=[
['CALEA RAHOVEI',11,[(-191,42)]+RAH+[(-599,381)]],
['B-DUL GEORGE COȘBUC',15,[(-74,150),(-126,188),(-197,239),(-237,269),(-319,329),(-411,397),(-477,442),(-556,500),(-634,558),(-720,620),(-794,673),(-862,722)]],
['STR. 11 IUNIE',11,[(-448,270),(-432,301),(-431,399),(-424,442),(-404,494),(-381,549),(-388,657)]],
['STR. PRINCIPATELE UNITE',10,[(-10,500),(-67,514),(-162,543),(-273,555),(-381,547),(-466,546)]],
['STR. JUSTIȚIEI',8,[(-606,216),(-556,378),(-482,438),(-484,468),(-476,522),(-464,602)]],
['STR. POIANA FLORILOR',8,[(-404,497),(-476,522),(-541,512),(-575,494),(-655,508)]],
['STR. SF. ILIE',8,[(-150,203),(-188,154),(-235,157),(-277,165),(-329,157)]],
['STR. SILVESTRU',7,[(-329,157),(-291,203),(-237,269)]],
['STR. MOROIU',7,[(-463,203),(-429,251),(-448,270)]],
['STR. IENĂCHIȚĂ VĂCĂRESCU',8,[(-31,321),(-60,345),(-93,371),(-65,416),(-43,457),(-30,503)]],
['STR. EPISCOPUL CHESARIE',8,[(-634,558),(-608,725),(-590,853)]],
['STR. GRAMONT',8,[(-792,704),(-608,725),(-533,734)]],
['STR. CHINDIEI',7,[(-531,514),(-530,552),(-610,557),(-634,558)]],
['STR. SCHITUL DARVARI',0,[]],
['ALEEA DEALUL MITROPOLIEI',9,[(12,186),(-79,239),(-133,277),(-185,316),(-196,328)]],
['STR. DEALUL MITROPOLIEI',7,[(4,206),(-27,226),(-68,300),(-93,371)]],
['SPLAIUL INDEPENDENȚEI',13,[(-585,-505),(-548,-462),(-503,-404),(-436,-318),(-412,-282)]],
['STR. SAPIENȚEI',7,[(-554,-412),(-528,-390),(-478,-372)]],
['STR. POLIȚIEI',7,[(-528,-385),(-519,-290),(-528,-240)]],
['STR. BRUTUS',7,[(-589,-308),(-565,-331),(-524,-343)]],
['STR. SF. APOSTOLI',9,[(-563,-276),(-552,-247),(-523,-162),(-474,-100),(-429,-50)]],
['STR. VÂNĂTORI',7,[(-523,-162),(-481,-168),(-430,-170)]],
['STR. APOLODOR',9,[(-577,-74),(-496,-88),(-431,-123)]],
['STR. PAUL ORLEANU',7,[(-559,-56),(-531,-2),(-500,-11),(-429,-50)]],
['STR. MEDIC ZLATESCU',0,[]]]
ST=[s for s in ST if s[1]]
STC=[['CALEA 13 SEPTEMBRIE',12,[(-1682,309),(-1790,352),(-1880,388),(-1990,420)]],['STR. PUIȘOR',9,[(-1835,371),(-1822,330),(-1792,262),(-1764,190),(-1735,107),(-1702,30)]],['STR. IZVOR',9,[(-1686,223),(-1760,250),(-1792,262),(-1900,285)]]]
X0,Z0=-2050,-560;S=2
def ras(p,v,im,k=1):cv2.fillPoly(im,[np.round((np.array(p,float)-[X0,Z0])*S).astype(np.int32)],v)
W,H=(80-X0)*S,(860-Z0)*S
def blocuri(reg,st,fara=[]):
    m=np.zeros((H,W),np.uint8);ras(reg,1,m)
    for q in fara:ras(q,0,m)
    for n,w,p in st:
        cv2.polylines(m,[np.round((np.array(p,float)-[X0,Z0])*S).astype(np.int32)],False,0,int((w+5)*S))
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((13,13),np.uint8));cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);o=[]
    for c in cs:
        if cv2.contourArea(c)<700*S*S:continue
        p=cv2.approxPolyDP(c,2.2*S,True)[:,0,:]/S+[X0,Z0]
        if len(p)>2:o.append(np.round(p,1).tolist())
    return o
def case(f,pan,reg,st,fara):
    im=cv2.imread(f);out=[];m=np.zeros((H,W),np.uint8);ras(reg,1,m)
    for q in fara:ras(q,0,m)
    dr=np.ones((H,W),np.uint8)
    for n,w,p in st:cv2.polylines(dr,[np.round((np.array(p,float)-[X0,Z0])*S).astype(np.int32)],False,0,int(w*S))
    for x0,z0,w,h,s,ox,oy in pan:
        a,b,c,d=[int(round(v*K)) for v in (ox,oy,ox+w*s,oy+h*s)];q=im[b:d,a:c];g=(q.max(2)>120).astype(np.uint8)
        cs,_=cv2.findContours(g,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
        for t in cs:
            Ar=cv2.contourArea(t)/(s*K)**2
            if Ar<38 or Ar>950:continue
            p=cv2.approxPolyDP(t,1.0*s*K,True)[:,0,:]
            if (t[:,0,0].min()<2 or t[:,0,1].min()<2 or t[:,0,0].max()>q.shape[1]-3 or t[:,0,1].max()>q.shape[0]-3) or len(p)<3:continue
            P_=(p+.5)/(s*K)+[x0,z0];z=np.zeros((H,W),np.uint8);ras(P_,1,z);n=z.sum()
            if (z&m).sum()<.97*n or (z&dr).sum()<.93*n:continue
            y,x=t[len(t)//2,0,::-1];col=q[min(q.shape[0]-1,int(t[:,0,1].mean())),min(q.shape[1]-1,int(t[:,0,0].mean()))]
            out.append([3 if col[2]>150 and col[1]<120 else 0,np.round(P_,1).tolist()])
    return out
dl=M(DEAL).tolist();dc=np.array(dl).mean(0);dl2=[[dc[0]+(p[0]-dc[0])*1.04,dc[1]+(p[1]-dc[1])*1.04] for p in dl]
# locuri păstrate libere pentru clădirile modelate separat
LIB=[[(-482,455),(-440,455),(-440,482),(-482,482)],[(-478,488),(-448,488),(-448,514),(-478,514)]]
LIBA=[]
sd=dict(A=A,B=B,C=C,st=ST,stC=STC,blA=blocuri(A,ST),blB=blocuri(B,ST,[dl2]),blC=blocuri(C,STC),
 csA=case('date/osm_a.jpg',[(-620,-540,200,350,2.1,0,0),(-620,-190,200,350,2.1,430,0)],A,ST,LIBA),
 csB=case('date/osm_b.jpg',[(-620,200,560,420,1.8,0,0)],B,ST,[dl2]+LIB)+case('date/osm_c.jpg',[(-880,460,260,320,1.8,0,0)],[(-880,460),(-620,460),(-620,800),(-880,800)],ST,[])
 )
import itertools
sd['csB']=[c for c in sd['csB'] if cv2.pointPolygonTest(np.array(B,np.float32),tuple(np.mean(c[1],0).astype(float)),True)>4]
u=[]
for c in sd['csB']: # fără dubluri între cele două capturi
    k=np.mean(c[1],0)
    if all(np.hypot(*(k-np.mean(d[1],0)))>3 for d in u):u.append(c)
sd['csB']=u
print({k:len(v) for k,v in sd.items()})
f=lambda o:[[round(float(x),1) for x in p] for p in o]
for k in 'ABC':sd[k]=f(sd[k])
sd['st']=[[n,w,f(p)] for n,w,p in ST];sd['stC']=[[n,w,f(p)] for n,w,p in STC]
open('src/070865_suddate.js','w').write('// calculat de sud.py: străzi și case din OpenStreetMap și din planul oficial din 1911\nconst SD='+json.dumps(sd,separators=(',',':'),ensure_ascii=False)+';\n')
im=np.full((H,W,3),255,np.uint8)
for r,c in ((A,(255,220,200)),(B,(220,255,220)),(C,(220,220,255))):ras(r,c,im)
ras(dl,(160,200,160),im)
for k in('blA','blB','blC'):
    for p in sd[k]:cv2.polylines(im,[np.round((np.array(p)-[X0,Z0])*S).astype(np.int32)],True,(0,0,255),2)
for k in('csA','csB'):
    for t,p in sd[k]:ras(p,(60,60,60),im)
for n,w,p in ST+STC:cv2.polylines(im,[np.round((np.array(p,float)-[X0,Z0])*S).astype(np.int32)],False,(255,0,0),3)
cv2.imwrite('/tmp/s.png',im[:, (-900-X0)*S:]);cv2.imwrite('/tmp/sc.png',im[(0-Z0)*S:(450-Z0)*S,:400*S])
