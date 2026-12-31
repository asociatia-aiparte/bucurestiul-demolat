import json,re
r=json.load(open('hm/insule.json'))
# corecții făcute după planul din 1911 și observațiile echipei
from shapely.geometry import Polygon,LineString,box
def taie(z,zona,min_a=90):
    O=[]
    for k,p in r[z][0]:
        q=Polygon(p).buffer(0).difference(zona)
        for g in (q.geoms if hasattr(q,'geoms') else [q]):
            if g.area>min_a:O.append([k,[[round(a,1),round(b,1)] for a,b in list(g.simplify(.3).exterior.coords)[:-1]]])
    r[z][0]=O
# străduța din fața Bisericii Olteni, cu gura mai largă
OL=[[881,64.5],[850,62.5],[836,60]]
taie('est',LineString(OL).buffer(3.75,cap_style=2).union(Polygon([[882,55],[882,74],[866,67.5],[866,59.8]])))
r['est'][1].append([OL,6])
# lângă Sf. Vineri: strada dintre cele două zone și fundătura care dă în ea
taie('est',box(450,-156.5,480,-147.5));r['est'][1]+=[[[[458.3,-68],[458.3,-222]],5],[[[477,-152],[458.3,-152]],6]]
o="/* ---------- insule recalculate din rețeaua de străzi (insule2.py): străzile au lățime constantă, tot restul e teren de insulă ---------- */\nconst INS={"
for z in r:
    b,s=r[z];o+=z+':{b:'+json.dumps(b,separators=(',',':'))+',s:'+json.dumps(s,separators=(',',':'))+'},'
open('src/070825_insule.js','w').write(o+'};\n')
