# cronologia și poveștile zonelor, din istoriile cu surse ale clădirilor (istorii/date/*.json) -> site/zone.js
import json,re,subprocess,os,sys
R='istorii/date/' if len(sys.argv)<2 else sys.argv[1]
L=json.loads(subprocess.check_output(['node','-e',"global.window=global;eval(require('fs').readFileSync('site/locuri.js','utf8').replace(/^const /gm,'var '));console.log(JSON.stringify([ZONE,LOC]))"]))
ROM={'XVI':1550,'XVII':1650,'XVIII':1750,'XIX':1850,'XX':1950}
def an(t):
    m=re.search(r'\b(1[5-9]\d\d|20\d\d)\b',t or '')
    if m:return int(m[1])
    m=re.search(r'secolul (?:al )?(XVIII|XVII|XVI|XIX|XX)',t or '');return ROM[m[1]] if m else None
Z={}
for z in L[0]:
    c=[];p=[]
    for l in [l for l in L[1] if l['z']==z['id']]:
        f=R+l['id']+'.json'
        if not os.path.exists(f):continue
        d=json.load(open(f));F=d.get('fapte',{})
        for k,v in(('c',F.get('an_constructie')),('d',F.get('an_demolare'))):
            a=an(v)
            if a:
                if k=='d' and l['st']=='e':continue
                s=re.split(r'[;(]',v)[0].strip().rstrip(',')
                s=re.sub(r'^(terminată|terminat|mutată|mutat|deschis|deschisă|demontat|demontată) în ','',s)
                r=re.search(r'\d{4}(?:-\d{4})?',s);e=[a,s if len(s)<=20 else (r[0] if r else ('sec. '+re.search(r'X[VI]+',s)[0] if re.search(r'X[VI]+',s) else s)),l['id'],'m' if k=='d' and l['st']=='m' else k]
                if len(s)>20:e.append(s)
                c.append(e)
        for s in d.get('sectiuni',[]):
            if re.match('Pove',s['titlu']) and not re.match(r'(Nu am|Nu există|Nu avem)',s['text']):s['text'] in [q[1] for q in p] or p.append([l['id'],s['text'],len(s.get('surse',[]))])
    c.sort(key=lambda a:a[0]);Z[z['id']]={'c':[x[1:] for x in c],'p':[x[:2] for x in p]}
open('site/zone.js','w').write('window.ZIST='+json.dumps(Z,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+';\n')
for k,v in Z.items():print(k,len(v['c']),len(v['p']),[len(x[1]) for x in v['p']])
