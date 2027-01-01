# Pune centrele clădirilor din locuri.geojson în site/locuri.js: python3 centre.py <dosar>
import json,sys,re
P=sys.argv[1]+'/locuri.geojson';J=json.load(open(P));C={}
for f in J['features']:
    p=f['properties']
    if p['forma'] not in('contur','dreptunghi'):continue
    c=f['geometry']['coordinates'][0];x0,y0=c[0];A=X=Y=0
    for a,b in zip(c,c[1:]):
        a=(a[0]-x0,a[1]-y0);b=(b[0]-x0,b[1]-y0);k=a[0]*b[1]-b[0]*a[1];A+=k;X+=(a[0]+b[0])*k;Y+=(a[1]+b[1])*k
    la,lo=round(y0+Y/3/A,6),round(x0+X/3/A,6);o=p['centru']
    if (((la-o[0])*111200)**2+((lo-o[1])*79480)**2)**.5>60:continue
    p['centru']=[la,lo];C[f['id']]=[la,lo]
json.dump(J,open(P,'w'),ensure_ascii=False,indent=1)
s=open('site/locuri.js').read();i=s.find('\n// centrul fiecărei clădiri');s=(s[:i] if i>=0 else s).rstrip()
s+="\n// centrul fiecărei clădiri, din conturul modelului (date/locuri.geojson)\nfor(const [k,g] of Object.entries("+json.dumps(C,separators=(',',':'))+"))LOCID[k]&&(LOCID[k].gps=g);\n"
open('site/locuri.js','w').write(s);print(len(C),'centre')
