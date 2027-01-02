# adună textele din en/*.txt în en.js și însemnează blocurile din index.html; rulat de asam.sh după copiere
import json,re,sys
import os;RAD=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,RAD+'/en');import scoate as X
E=RAD+'/en/';pub=sys.argv[1]
rd=lambda f:[l.split('|',1) for l in open(E+f).read().strip().split('\n') if l]
ui=dict(rd('ui.txt'));din=dict(rd('din.txt'));html={};lip=[];B=X.B;ins=[]
for n in X.out:
    if isinstance(n,tuple):continue
    t=B[n.oe:n.ie];k=X.H(t)
    if k not in ui:lip.append((k,t[:80]));continue
    A=re.findall(r'<a [^>]*>',t);html[k]=re.sub(r'\{(\d)\}',lambda m:A[int(m[1])-1],ui[k]).replace('{/}','</a>')
    ins.append((n.oe-1,f' data-t="{k}"'))
for m in re.finditer(r'(?:alt|aria-label|placeholder)="([^"]{3,})"',B):
    k=X.H(m[1])
    if k in ui:din[m[1]]=ui[k]
    elif m[1] not in din:lip.append((k,m[1]))
for p,t in sorted(ins,reverse=True):B=B[:p]+t+B[p:]
open(pub+'/index.html','w').write(X.S[:X.i0]+B+X.S[X.i1:])
din['Bucureștiul demolat']='Demolished Bucharest'
loc={a:b.split('|') for a,b in rd('loc.txt')};zone={a:b.split('|') for a,b in rd('zone.txt')};tur={};c=None
for l in open(E+'tur.txt').read().strip().split('\n'):
    if l[0]=='#':i,n,t=l[1:].split('|');c=tur[i]={'n':n,'t':t,'p':[]}
    else:c['p'].append(l)
U=' Heights are estimated from windows and cars. The position comes from the 1911 plan and the order of the houses in the photographs; it may be a few metres out.'
cum={i:b.replace('~U',U) for a,b in rd('cum.txt') for i in a.split(',')}
open(pub+'/en.js','w').write('window.EN='+json.dumps(dict(loc=loc,zone=zone,tur=tur,pov=dict(rd('pov.txt')),cum=cum,foto=dict(rd('foto.txt')),html=html,din=din),ensure_ascii=False,separators=(',',':'))+';\n'+open(E+'motor.js').read())
ids=re.findall(r"^\['([^']+)','[^']+','",open(RAD+'/site/locuri.js').read().split('const LOC=')[1].split('const LOCID')[0],re.M)+re.findall(r'^\["([^"]+)","',open(RAD+'/site/locuri.js').read(),re.M)
for i in ids:
    if i not in loc:lip.append(('loc',i))
    if i not in cum:lip.append(('cum',i))
print('engleză:',len(html),'blocuri,',len(din),'șiruri; lipsă:',[x for x in lip if x[0] not in ('734a78','25bcf0','a23fb8')] or 'nimic')
