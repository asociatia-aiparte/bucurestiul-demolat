# Scrie site/istorii.js, textele lungi citite de pagină, din istorii/date/*.json: python3 unelte/pagina_istorii.py [fișier]
import json,glob,os,sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));O={}
CUV=[('Descrierea proiectului','Fișa de pe pagină'),('descrierea proiectului','fișa de pe pagină'),('Fișa proiectului','Fișa de pe pagină'),('fișa proiectului','fișa de pe pagină'),('Proiectul spune','Fișa de pe pagină spune'),('proiectul spune','fișa de pe pagină spune'),('Proiectul','Fișa de pe pagină')]
def cur(t):
    if t.startswith('Proiectul i-a fost') or 'Proiectul este al unui' in t or 'Proiectul i-a fost' in t:return t
    for a,b in CUV:t=t.replace(a,b)
    return t
for f in sorted(glob.glob(R+'/istorii/date/*.json')):
    d=json.load(open(f))
    O[d['id']]={'r':cur(d.get('rezumat','')),'s':[[x['titlu'],cur(x['text']),x.get('surse',[])] for x in d.get('sectiuni',[]) if x.get('text')],
     'f':{k:v for k,v in (d.get('fapte') or {}).items() if v},'c':[cur(c) for c in d.get('contradictii') or []],
     'b':[[x['id'],x.get('titlu',''),x.get('autor',''),str(x.get('an') or ''),x.get('url',''),x.get('tip','')] for x in d.get('surse',[]) if x.get('titlu')],
     'i':[[x.get('url_pagina') or x.get('url_imagine'),x.get('descriere',''),x.get('autor',''),str(x.get('an') or ''),x.get('licenta',''),os.path.basename(x.get('url_imagine') or '')] for x in d.get('imagini',[])]}
open(sys.argv[1] if len(sys.argv)>1 else R+'/site/istorii.js','w').write('window.ISTORII='+json.dumps(O,ensure_ascii=False,separators=(',',':'))+';\n');print(len(O),'istorii')
