# Rețeaua de străzi din Căuzași, Văcărești și Lucaci după planul din 1927 (stjur.me/photomap-1927), în coordonatele modelului
import json,re,subprocess
from shapely.geometry import Polygon,LineString,Point
from shapely.ops import unary_union
V={'a':(327.9,-454.2),'b':(655.3,-454.2),'c':(655.3,-127.1),'d':(327.9,-236.1),'e':(327.9,-18),'f':(546.2,91)}
def p(t):
    o=[];k=None
    for w in t.split():
        if w in V:k=w;continue
        x,y=map(float,w.split(','));o.append([round(V[k][0]+x*.3605,1),round(V[k][1]+y*.3602,1)])
    return o
js=lambda s:json.loads(subprocess.run(['node','-e',s],capture_output=True,text=True,check=True).stdout)
INS=js("const fs=require('fs');(0,eval)(fs.readFileSync('/tmp/070825_copie0101_p.js','utf8')+';globalThis.INS=INS');console.log(JSON.stringify(INS))")
AXE=js("const fs=require('fs');(0,eval)(fs.readFileSync('/tmp/07081_copie0101_p.js','utf8')+';globalThis.AXE=AXE');console.log(JSON.stringify(AXE))")
E=AXE['est'];vac=E['CALEA VĂCĂREȘTI']
i=next(k for k,q in enumerate(vac) if q==[592.7,-96.7])
E['CALEA VĂCĂREȘTI']=p('a 372,372 432,452 465,495 560,625 602,690 640,775 672,848 700,905')+vac[i:next(k for k,q in enumerate(vac) if q==[736.9,140.7])+1]+p('f 600,225 700,405 735,540 770,670 805,808 832,905')
E['CALEA CĂLĂRAȘILOR']=p('a 0,792 258,637 440,519 672,370 840,262 1025,140 1195,26')
E.pop('STR. N. JITNIȚA');E['STR. ȘOIMULUI']=p('d 510,785 600,762 715,740 702,700 677,655 700,635 835,568')
E['STR. NEGRU VODĂ']=[q for q in E['STR. NEGRU VODĂ'] if q[0]<435]+p('e 300,362 478,262 520,258 600,283 730,330')
E['STR. OLTENI']=p('c 645,180 612,215 612,280 640,430 655,500 672,690')+p('f 995,110 1030,415 985,560 935,740 935,900')
E['STR. MIRCEA VODĂ']=p('b 540,0 531,330 515,470 530,610 590,780 603,905')+p('c 625,130 645,180')
N=[('a 372,112 445,118 500,106 600,75 740,30 860,0',6),('a 590,80 640,210 690,345',5),('a 920,0 1020,132',5),
('a 672,372 920,362 1050,352 b 150,346 270,341 370,350 530,362 640,350 740,310 850,265 940,205 1055,115',6),
('a 930,365 955,450 1030,580',5),('a 590,650 760,570 960,480',5),('a 820,560 885,690',4.5),('a 690,815 890,700 1040,610',5),('a 885,720 935,795',4),
('b 195,560 345,360',6),('a 1040,665 985,760 870,880 d 760,370',6),('b 215,680 310,800 400,900 c 480,75 600,150 645,180',6),
('b 115,690 90,755 170,870 c 262,8 385,18',6),('c 475,92 310,225 150,335 40,395',5),('b 320,800 460,795 475,865',4.5),('b 430,900 580,760 725,650',5),
('b 535,455 660,560 800,690 985,860',6),('b 665,553 830,410',5),('b 730,372 950,400 1010,404',5),('c 645,180 920,0',7),
('c 645,180 820,320 930,460 1010,560',7),('c 440,450 520,480 650,510',4.5),('c 365,510 325,725',4.5),
('f 325,512 450,480 690,405 770,385 900,400 1030,420 1211,455',5.5),('f 815,775 935,745 1211,725',5),('f 545,470 550,700 565,900',5),
('f 400,675 545,660',4.5),('f 595,240 545,430',4.5),('f 455,75 395,195 445,455',5),('f 285,240 395,200',4.5),('f 225,125 325,500',6),
('f 640,145 600,222',7),('e 730,330 725,410',6),('e 730,330 960,175',6),('d 500,560 560,655',4.5),('d 585,250 440,385',4.5),('d 715,740 770,733 800,738',3.5),
('a 430,720 550,640 575,660',5),('a 515,780 590,710',5),('a 258,637 400,730 500,785 600,835 660,855 695,900',8)]
S=[[p(t),w] for t,w in N]
old=INS['est']['s'];S+= [old[i] for i in (16,17,18,20,21,22,24,25,26,28,29,30)]
S.append([[[458.3,-68],[458.3,-196]],5]);S.append([[[716,-229],[717,-229]],33]) # Rondul Udricani
S.append([[[901,58],[901,78]],9]) # lărgirea din fața Bisericii Olteni
REG=[[252,20],[330,8],[345,-64],[462,-64],[462,-410],[486,-424],[544,-432],[595,-448],[664,-458],[762,-452],[762,-338],[880,-230],[1024,-118],[1020,62],[1020,215],[901,220],[901,385],[850,480],[770,470],[620,440],[262,330]]
REG=[[252,20],[330,8],[345,-64],[462,-64],[462,-410],[486,-424],[544,-432],[595,-448],[664,-458],[762,-452],[762,-338],[880,-236],[1024,-118],[1020,62],[1020,215],[924,220],[924,262],[900,385],[850,480],[770,470],[620,440],[262,330]]
W={'CALEA VĂCĂREȘTI':11,'STR. CĂUZAȘI':10,'CALEA CĂLĂRAȘILOR':12,'SPLAIUL UNIRII':10,'STR. AVRAM GOLDFADEN':9,'STR. LABIRINT':8,'STR. MIRCEA VODĂ':7,'STR. OLTENI':8,'STR. MĂMULARI':6}
import math
def leaga():
    for a,w in S[:-3]:
        for e in (0,-1):
            if math.hypot(a[e][0]-716.5,a[e][1]+229)<32:a.insert(0,[716.5,-229]) if e==0 else a.append([716.5,-229])
    L=[('E',n,a) for n,a in E.items()]+[('S',k,q[0]) for k,q in enumerate(S)]
    for t,n,a in L:
        for e in (0,-1):
            P=Point(a[e]);b=(1e9,None)
            for t2,n2,a2 in L:
                if a2 is a or len(a2)<2 or a[e]==[716.5,-229]:continue
                l=LineString(a2);q=l.interpolate(l.project(P));d=q.distance(P)
                if d<b[0]:b=(d,q)
            if .3<b[0]<17 and a is not S[-2][0]:
                c=[round(b[1].x,1),round(b[1].y,1)]
                if e==0:a.insert(0,c)
                else:a.append(c)
E['SPLAIUL UNIRII']+= [[690,398],[694.5,427.7]]
leaga()
ST=[LineString(a).buffer(W.get(n,7)/2+.25,cap_style=1) for n,a in E.items()]+[LineString(a).buffer(w/2+.25) for a,w in S]
oldB=unary_union([Polygon(q[1]).buffer(0) for q in INS['est']['b']])
# terenul vechi (fără ape), plus partea nouă de la nord de Calea Călărașilor
RG=js("const fs=require('fs');const s=fs.readFileSync('/tmp/m2.js','utf8');const B=new (require('module'))('x');let t=s.replace(/return\\{parts/,'globalThis.__q={a:[...RE_N,...RE_S]};return{parts');fs.writeFileSync('/home/claude/spital/mq.js',t);require('/home/claude/spital/mq.js')(require('/home/claude/spital/node_modules/three'),4,0,'est');console.log(JSON.stringify(__q))")
apa=Polygon(RG['a']).buffer(3.5)
import sys
nord=Polygon(REG).buffer(0).difference(apa)
G=nord.difference(unary_union(ST)).buffer(-2.2,join_style=2).buffer(2.2,join_style=2)
B=[['',[[round(a,1),round(b,1)] for a,b in list(g.simplify(.3).exterior.coords)[:-1]]] for g in G.geoms if g.area>90]
sudv=[]
RIU=LineString(E['SPLAIUL UNIRII'])
B=[q for q in B if not(Polygon(q[1]).buffer(0).distance(apa)<2 and Polygon(q[1]).buffer(-13).is_empty)]
for g in G.geoms:
    if g.interiors and g.area>90:print('gol în insulă',[ (round(Polygon(h).centroid.x),round(Polygon(h).centroid.y)) for h in g.interiors])
print(len(B),'insule; înainte',len(INS['est']['b']))
INS['est']={'b':B+sudv,'s':S}
o="/* ---------- insule recalculate din rețeaua de străzi (insule2.py); zona de est după planul din 1927 (est27.py) ---------- */\nconst INS={"
for z in INS:o+=z+':{b:'+json.dumps(INS[z]['b'],separators=(',',':'))+',s:'+json.dumps(INS[z]['s'],separators=(',',':'))+'},'
open('src/070825_insule.js','w').write(o+'};\n')
h=open('/tmp/07081_copie0101_p.js').read().split('const AXE=')[0]
open('src/07081_axe.js','w').write(h+'const AXE='+json.dumps(AXE,ensure_ascii=False,separators=(',',':'))+';\n')
json.dump(REG,open('/tmp/rege.json','w'))
import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as P
f,ax=P.subplots(figsize=(13,15))
for q in B:ax.fill(*zip(*q[1]),color='#cdb')
for q in sudv:ax.fill(*zip(*q[1]),color='#bbd')
for n,a in E.items():ax.plot(*zip(*a),'r',lw=1)
for a,w in S:ax.plot(*zip(*a),'b',lw=1)
ax.invert_yaxis();ax.set_aspect('equal');f.savefig('/tmp/c2.jpg',dpi=75,bbox_inches='tight')
