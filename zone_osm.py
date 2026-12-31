# case și loturi pentru zonele Călărași și Ștefan cel Mare, din OpenStreetMap: contururile vechi rămân, blocurile de după demolări ies, golurile se umplu cu loturi tipice
import json,math,random
from shapely.geometry import Polygon,LineString,MultiPolygon,Point,box
from shapely.ops import unary_union
from shapely.strtree import STRtree
C={'cal':dict(ax=[[894,-554],[922,-565],[948,-574],[1037,-588],[1109,-600],[1207,-616],[1255,-618],[1337,-614],[1435,-609],[1537,-602],[1598,-590],[1675,-575],[1740,-562],[1821,-548],[1903,-533],[1991,-517],[2127,-487],[2241,-464],[2300,-454],[2393,-437]],n='CALEA CĂLĂRAȘILOR',w=11.5,t=2.2,bz=(880,-800,2385,-330),rz=105,
  keep=lambda b,c:False,skip=[(1573,-626,25),(1192,-639,17),(1645,-698,24)]),
 'obo':dict(ax=[[345,-2808],[535,-2805],[789,-2800],[945,-2795],[1053,-2788],[1131,-2777],[1202,-2767],[1302,-2752],[1397,-2736],[1458,-2718],[1519,-2696],[1574,-2677],[1641,-2650],[1700,-2620],[1762,-2572],[1800,-2535],[1850,-2480]],n='ȘOS. ȘTEFAN CEL MARE',w=17,t=4.2,bz=(350,-2990,1880,-2440),rz=125,
  keep=lambda b,c:c<0,skip=[])}
# planul din 1962 (Crângași), transformat în coordonatele modelului; pixelii sunt cei din capturile lucrate la 1,1826
def M62(P):
    o=[]
    for x,y in P:
        x,y=x-875.1,y+177.4;o.append([round(1.12114444*x+.0475233644*y-4911.39377,1),round(-.0475233644*x+1.12114444*y-3487.33623,1)])
    return o
CR=[['ȘOS. CRÂNGAȘI',[(330,390),(400,385),(500,376),(615,372),(830,372),(880,395),(945,433),(1030,440),(1130,452),(1211,462)],8.5,1.9],
['STR. CPT. GROZEANU',[(615,372),(600,312),(566,265),(541,205),(531,140),(533,60)],5.6,1.4],['STR. CPT. BĂLĂCESCU RADU',[(580,282),(640,207),(700,165),(750,125),(835,78),(890,45)],5.6,1.4],['INTR. CPT. ELIADE',[(662,372),(663,275)],4.6,1.2],
['STR. SLT. GALICEANU',[(705,372),(715,290),(706,232),(673,187)],5.2,1.3],['STR. SLT. TULBURE',[(810,372),(801,285),(766,212),(735,137)],5.2,1.3],['STR. SIDEFULUI',[(848,378),(846,290),(822,212),(800,180),(706,232)],5.2,1.3],
['STR. MR. BASSARABESCU',[(800,103),(850,178),(912,235)],5.2,1.3],['STR. MEHADIA',[(893,398),(926,310),(915,230),(1010,195),(1130,152)],5.8,1.4],['STR. CPT. CERNAT M.',[(1030,440),(1015,193)],5.2,1.3],['STR. LT. SAIDAC GH.',[(1072,445),(1047,182)],5.2,1.3],['STR. LT. ALBOTEANU',[(1118,451),(1083,168)],5.2,1.3],['STR. G-RAL FRANGULEA',[(1165,456),(1120,155)],5.2,1.3],
['INTR. CPT. CERNĂIANU',[(705,372),(690,480),(664,550),(610,645)],5,1.2],['FUND. CRÂNGAȘI',[(555,374),(555,466)],4.4,1.1],['ALEEA DE LA RÂU',[(640,372),(641,488)],4.4,1.1],['STR. AGNITA',[(766,372),(782,488)],5,1.2],['STR. CRIVINA',[(825,372),(832,482)],5,1.2],['INTR. CIUREL',[(912,415),(884,482)],4.6,1.2],['STR. NUCȘOARA',[(497,376),(492,440),(456,470),(450,540),(428,600)],5,1.2]]
CR=[[n,M62(p),w,t] for n,p,w,t in CR]
C.update(rah=dict(ax=[[-1496,1122],[-1540,1158],[-1590,1204],[-1640,1246],[-1705,1295],[-1779,1344],[-1868,1410],[-1950,1472],[-2035,1536],[-2100,1583],[-2165,1633],[-2215,1684],[-2300,1766],[-2400,1866],[-2450,1916]],n='CALEA RAHOVEI',w=14,t=2.8,bz=(-2450,1080,-1460,1960),rz=98,keep=lambda b,c:False,skip=[]),
 cra=dict(ax=CR[0][1],n=CR[0][0],w=8.5,t=1.9,ST=CR,R=M62([(400,60),(890,35),(1190,140),(1195,500),(1010,505),(985,560),(760,560),(690,600),(400,600)]),bz=(-6000,-4000,-3000,-2000),rz=1,keep=lambda b,c:False,skip=[(*M62([(478,262)])[0],70),(*M62([(585,268)])[0],14)],rows=(),sat=1),
 alb=dict(ax=[[1988,-524],[1996,-471],[2009,-352],[2019,-282],[2052,-105],[2096,146]],n='STR. POPA NAN',w=8.5,t=2,bz=(1800,-440,2330,190),rz=230,minus=[[1290,-118],[1300,-40],[1590,-20],[1700,-60],[1790,-20],[1800,140],[1960,185],[2120,70],[2230,30],[2250,120],[2090,290],[1970,410],[1290,500]],keep=lambda b,c:False,skip=[],rows=(28,46,64,84,104,124,146,168,190)),
 gra=dict(ax=[[-3211,-3350],[-3172,-3279],[-3144,-3232],[-3104,-3165],[-3080,-3121],[-3040,-3046],[-2993,-2981]],n='CALEA GRIVIȚEI',w=12,t=2.4,bz=(-3560,-3340,-2960,-2700),rz=1,R=[[-3225,-3335],[-3050,-3335],[-2965,-3010],[-3080,-2900],[-3260,-2745],[-3440,-2745],[-3530,-2860],[-3440,-3020]],keep=lambda b,c:False,skip=[(-3200,-3061,60),(-3240,-3020,75),(-3150,-3110,40),(-3290,-2970,70),(-3330,-2930,40),(-3130,-3130,14),(-3104,-3157,15),(-3409,-2850,15)],rows=(),noi=[['CALEA GIULEȘTI',[[-3535,-3050],[-3472,-2965],[-3424,-2872],[-3380,-2740]],11,2.4]]))
MAIN={'Strada Traian':8.5,'Strada Popa Nan':8,'Strada Romulus':8,'Strada Lizeanu':8.5,'Strada Viitorului':8,'Calea Călărașilor':0,'Șoseaua Ștefan cel Mare':0,'Pasajul Obor':0,'Bulevardul Corneliu Coposu':0,'Calea Moșilor':0,'Calea Rahovei':0,'Bulevardul Unirii':0,'Bulevardul Decebal':0,'Piața Alba Iulia':0,'Bulevardul Burebista':0,'Șoseaua Progresului':0,'Calea Ferentari':8.5,'Strada Mihail Sebastian':8.5,'Bulevardul Tudor Vladimirescu':12,'Bulevardul George Coșbuc':0,'Șoseaua Viilor':9,'Strada Uranus':0,'Podul Grant':0,'Pasajul':0,'Piața Obor':0,'Șoseaua Colentina':0,'Șoseaua Mihai Bravu':0,'Bulevardul Lacul Tei':9,'Bulevardul Hristo Botev':0}
for z,c in C.items():
    random.seed(1978);d=json.load(open('hm/osm_%s.json'%{'alb':'cal','gra':'cra'}.get(z,z)));ax=LineString(c['ax']);R=Polygon(c['R']) if 'R' in c else ax.buffer(c['rz'],cap_style=2).intersection(box(*c['bz']))
    if 'minus' in c:R=R.difference(Polygon(c['minus']).buffer(0))
    if R.geom_type!='Polygon':R=max(R.geoms,key=lambda g:g.area)
    side=lambda p:(lambda s:(lambda a,b:(b.x-a.x)*(p.y-a.y)-(b.y-a.y)*(p.x-a.x))(ax.interpolate(max(0,s-1)),ax.interpolate(s+1)))(ax.project(p))
    ST=[[c['n'],c['ax'],c['w'],c['t']]]
    if 'ST' in c:ST=[list(q) for q in c['ST']];d=dict(s=[],b=[])
    ST+=c.get('noi',[])
    if 'noi' in c:d['s']=[]
    by={}
    for n,h,p in d['s']:
        w=MAIN.get(n,5.6)
        if not w or 'Aleea' in n or 'Pasaj' in n:continue
        by.setdefault((n,w),[]).append(LineString(p))
    from shapely.ops import linemerge
    axb=ax.buffer(c['w']/2)
    for (n,w),L in by.items():
        m=unary_union(L);m=linemerge(m) if m.geom_type!="LineString" else m;m=[m] if m.geom_type=='LineString' else list(m.geoms)
        for g in m:
            q=[list(p) for p in g.simplify(.6).coords]
            for e in (0,-1): # capetele rămase la mică distanță de stradă se leagă din nou de ea
                p=Point(q[e]);D=ax.distance(p)
                if 6<D<75:
                    a=q[1 if e==0 else -2];u=(p.x-a[0],p.y-a[1]);l=math.hypot(*u) or 1;ray=LineString([q[e],(p.x+u[0]/l*95,p.y+u[1]/l*95)]);it=ray.intersection(ax)
                    if not it.is_empty and it.geom_type=='Point' and p.distance(it)<95:(q.insert(0,[it.x,it.y]) if e==0 else q.append([it.x,it.y]))
            g=LineString(q).intersection(R)
            for g in ([g] if g.geom_type=='LineString' else getattr(g,'geoms',[])):
                if g.geom_type!='LineString' or g.length<18:continue
                if g.intersection(ax.buffer(c['w']/2+c['t']+2)).length>.55*g.length:continue
                nn=n.replace('Strada','STR.').replace('Bulevardul','BD.').replace('Intrarea','INTR.').replace('Șoseaua','ȘOS.').upper()
                ST.append([nn,[[round(x,1),round(y,1)] for x,y in g.coords],w,1.9 if w>7 else 1.5])
    roads=unary_union([LineString(p).buffer(w/2+t+.15,cap_style=2 if i==0 else 1,join_style=2) for i,(n,p,w,t) in enumerate(ST)])
    BL=[];OC=[]
    for l,n,p in d['b']:
        if len(p)<3:continue
        l=l or 0
        g=Polygon(p).buffer(0)
        if g.is_empty or g.geom_type!='Polygon' or g.area<28 or not R.contains(g.centroid):continue
        s=side(g.centroid);bloc=l>=7 or n.startswith('Bl') or z=='rah' and l==0 and g.area>260 and g.minimum_rotated_rectangle.area/g.area>1.55 and g.distance(ax)<60
        if any(math.hypot(g.centroid.x-x,g.centroid.y-y)<r for x,y,r in c['skip']):continue
        if any(q in n for q in('MOL','OMV','Petrom','Kaufland','Business','Residence','Ibiza','Center','Citygo','Lina Hotel','Hyperion','Allegria')) or z not in('cal','obo') and any(q in n for q in('Jumbo','Lidl','Lukoil','McDonald','Mall','AFI','Auchan','Salon','Sweet','Depozit en gros','Baraj','Transform','Smart','Tower','Podul Grant','Punct Termic','Conectica','Le Château','Beijing','Phoenicia','Hotel','Cămin','Universitatea')) :continue
        if (bloc or l>=6) and not(c['keep'](g,s) and bloc):continue
        if z=='obo' and s>0 and g.area>900:continue
        g=g.difference(roads)
        if g.is_empty:continue
        if g.geom_type!='Polygon':g=max(g.geoms,key=lambda q:q.area)
        if g.area<28:continue
        g=Polygon(g.exterior).simplify(.7)
        if OC and any(g.intersection(o).area>4 for o in OC if o.distance(g)<.1):continue
        OC.append(g);fl=l if bloc else (l if 0<l<6 else (2 if g.area>150 and random.random()<.55 else 1))
        BL.append([1 if bloc else 0,fl,n if 'Pavilion' in n or 'Muzeu' in n or 'Casă de' in n else '',[[round(x,1),round(y,1)] for x,y in list(g.exterior.coords)[:-1]],round(ax.distance(g))])
    # loturi tipice în golurile de pe fronturi
    NORD=-1 if z=='obo' else 0;LT=[];hol=unary_union([Point(x,y).buffer(r) for x,y,r in c['skip']]) if c['skip'] else Polygon()
    inel=[]
    def lot(P,s,w,D,o,sd,fr):
        a=P.interpolate(s);b=P.interpolate(s+w);u=((b.x-a.x),(b.y-a.y));l=math.hypot(*u);
        if l<w*.96:return
        u=(u[0]/l,u[1]/l);n=(-u[1]*sd,u[0]*sd);A=(a.x+n[0]*o,a.y+n[1]*o);Bq=(b.x+n[0]*o,b.y+n[1]*o)
        q=Polygon([A,Bq,(Bq[0]+n[0]*D,Bq[1]+n[1]*D),(A[0]+n[0]*D,A[1]+n[1]*D)])
        if not R.contains(q) or q.intersects(hol) or q.buffer(-.1).intersects(roads):return
        for g in OC:
            if g.distance(q)<(.3 if fr else 1.2):return
        # stânga privitorului din stradă: pe partea sd>0 fața privește spre -n
        if sd>0:A,Bq=Bq,A
        ang=math.atan2(Bq[1]-A[1],Bq[0]-A[0]);OC.append(q);LT.append([round(A[0],2),round(A[1],2),round(ang,3),round(w,1),round(D,1),1 if fr and 'sat' not in c else 0]);return True
    for i,(n,p,w,t) in enumerate(ST):
        P=LineString(p)
        for sd in(1,-1):
            for ret in ((random.uniform(.4,3.2) if 'sat' in c else .3),):
                if z=='obo' and i==0 and sd==NORD:continue
                s=1.
                while s<P.length-6:
                    W=random.uniform(8.5,14) if i==0 and 'sat' not in c else random.uniform(6.2,9.2) if 'sat' in c else random.uniform(7.5,11.5);D=random.uniform(7,10) if 'sat' in c else random.uniform(9.5,13);ok=False
                    for f in(1,.8,.62):
                        if s+W*f<P.length and lot(P,s,W*f,D*(1 if f==1 else .85),w/2+t+ret,sd,i==0):ok=True;s+=W*f+(random.uniform(3.5,11) if 'sat' in c else random.choice([.05,.05,3.2]) if i==0 else random.uniform(1.8,5));break
                    if not ok:s+=1.5
                    elif 'sat' in c and random.random()<.16:s+=random.uniform(8,20)
    # rânduri în adâncul insulelor
    for o in c.get('rows',(28,46,64,84)):
        for sd in(1,-1):
            if z=='obo' and sd==NORD:continue
            s=2.
            while s<ax.length-12:
                W=random.uniform(7,11)
                if lot(ax,s,W,random.uniform(7,10),o+random.uniform(-2,2),sd,0):s+=W+random.uniform(3,9)
                else:s+=3
    json.dump(dict(R=[[round(x),round(y)] for x,y in list(R.exterior.simplify(1).coords)[:-1]],S=ST,B=BL,L=LT),open('hm/zona_%s.json'%z,'w'),ensure_ascii=False,separators=(',',':'))
    print(z,len(ST),len(BL),len(LT))
    from PIL import Image,ImageDraw
    x0,y0,x1,y1=c['bz'];k=1.25;x0,y0,x1,y1=[int(v) for v in R.bounds];im=Image.new('RGB',(int((x1-x0)*k),int((y1-y0)*k)),'#efe9dc');D=ImageDraw.Draw(im);T=lambda P:[((x-x0)*k,(y-y0)*k) for x,y in P]
    D.polygon(T(R.exterior.coords),fill='#dfe8cf')
    for n,p,w,t in ST:D.line(T(p),fill='#888',width=int((w)*k))
    for g,b in zip(BL,BL):D.polygon(T(b[3]),fill='#36c' if b[0] else '#b86')
    for a in LT:
        x,y,t,w,dd,f=a;u=(math.cos(t),math.sin(t));n=(u[1],-u[0]);D.polygon(T([(x,y),(x+u[0]*w,y+u[1]*w),(x+u[0]*w+n[0]*dd,y+u[1]*w+n[1]*dd),(x+n[0]*dd,y+n[1]*dd)]),fill='#d33' if f else '#e90')
    im.save('/tmp/z_%s.png'%z)
D={z:json.load(open('hm/zona_%s.json'%z)) for z in C}
open('src/070935_date_osm.js','w').write('// contururi și străzi din OpenStreetMap (ODbL), loturi tipice în locul blocurilor de după demolări; generat de zone_osm.py\nconst ZOSM='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';\n')
