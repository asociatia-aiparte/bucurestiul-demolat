#!/usr/bin/env python3
"""Din fișele istorii/date/*.json face baza de date SQLite, tabelele CSV și documentul docs/ISTORII.md.
Rulare, din rădăcina proiectului:  python3 unelte/istorii.py"""
import csv,json,re,sqlite3,subprocess,sys
from pathlib import Path
R=Path(__file__).resolve().parent.parent;D=R/'istorii'
# locurile și zonele vin din site/locuri.js, ca să existe un singur adevăr
J=json.loads(subprocess.run(['node','-e',"const fs=require('fs');console.log(JSON.stringify((0,eval)('(()=>{'+fs.readFileSync(process.argv[1],'utf8').replace(/\\bwindow\\b/g,'globalThis')+';return{L:LOC,Z:ZONE}})()')))",str(R/'site/locuri.js')],capture_output=True,text=True,check=True).stdout)
ZONE=[(z['id'],z['n']) for z in J['Z']];LOC=[[l['id'],l['z'],l['n'],l['an'],l['st'],l['x'],l['y'],l['t'],l['gps']] for l in J['L']];ST={'d':'demolat','m':'mutat','e':'există și azi'}
F={};gresit=[]
for f in sorted((D/'date').glob('*.json')):
    try:F[f.stem]=json.loads(f.read_text())
    except Exception as e:gresit.append(f'{f.name}: {e}')
ids={l[0] for l in LOC}
for k in F:
    if k not in ids:gresit.append(f'{k}: nu există în site/locuri.js')
    S={s['id'] for s in F[k].get('surse',[])}
    for s in F[k].get('sectiuni',[]):
        for q in s.get('surse',[]):
            if q not in S:gresit.append(f'{k}: sursa {q} lipsește')
T={'locuri':['id','zona','nume','stare','an_constructie','arhitect','ctitor_sau_comanditar','proprietar_interbelic','adresa','an_demolare','azi_pe_loc','lat','lon','rezumat','verificare'],
   'sectiuni':['loc','ordine','titlu','text','surse'],'surse':['loc','cod','titlu','autor','an','tip','url'],'imagini':['loc','descriere','autor','an','licenta','url_pagina','url_imagine','vazuta'],
   'verificari':['loc','gravitate','ce','in_fotografie','in_randare','imagine','stare'],'contradictii':['loc','text']}
V={k:[] for k in T}
for l in LOC:
    j=F.get(l[0],{});a=j.get('fapte',{});g=l[8];v=j.get('verificare',{})
    V['locuri'].append([l[0],l[1],l[2],ST.get(l[4],l[4]),a.get('an_constructie',''),a.get('arhitect',''),a.get('ctitor_sau_comanditar',''),a.get('proprietar_interbelic',''),a.get('adresa',''),a.get('an_demolare',''),a.get('azi_pe_loc',''),g[0],g[1],j.get('rezumat',''),v.get('concluzie','')])
    for i,s in enumerate(j.get('sectiuni',[])):V['sectiuni'].append([l[0],i+1,s['titlu'],s['text'],' '.join(s.get('surse',[]))])
    for s in j.get('surse',[]):V['surse'].append([l[0]]+[s.get(k,'') for k in ('id','titlu','autor','an','tip','url')])
    for s in j.get('imagini',[]):V['imagini'].append([l[0]]+[s.get(k,'') for k in ('descriere','autor','an','licenta','url_pagina','url_imagine')]+['da' if s.get('vazuta') else 'nu'])
    for s in v.get('diferente',[]):V['verificari'].append([l[0]]+[s.get(k,'') for k in ('gravitate','ce','in_fotografie','in_randare','imagine')]+[s.get('stare','de verificat')])
    for s in j.get('contradictii',[]):V['contradictii'].append([l[0],s])
(D/'csv').mkdir(parents=True,exist_ok=True);B=D/'bucurestiul-demolat.sqlite';B.unlink(missing_ok=True);c=sqlite3.connect(B)
for t,k in T.items():
    c.execute(f'create table {t} ('+','.join(f'"{x}"' for x in k)+')');c.executemany(f'insert into {t} values ({",".join("?"*len(k))})',V[t])
    with open(D/'csv'/f'{t}.csv','w',newline='',encoding='utf-8-sig') as h:w=csv.writer(h);w.writerow(k);w.writerows(V[t])
c.commit();c.close()
M=['# Istoriile locurilor','',f'{len(LOC)} de locuri, {len(V["surse"])} de trimiteri la surse și {len(V["imagini"])} la imagini. Documentul e generat din `istorii/date/*.json` cu `python3 unelte/istorii.py`; corecturile se fac în fișele JSON.','','Textele sunt parafraze ale surselor citate. Unde o informație lipsește, sursele citite nu o dau. Imaginile sunt doar legături către paginile unde au fost publicate.','']
M+=['## Cuprins','']+[f'- [{n}](#{z})' for z,n in ZONE if any(l[1]==z for l in LOC)]
ET=[('an_constructie','Construit'),('arhitect','Arhitect'),('ctitor_sau_comanditar','Ctitor sau comanditar'),('proprietar_interbelic','Proprietar în interbelic'),('adresa','Adresă'),('an_demolare','Demolat'),('azi_pe_loc','Azi pe loc')]
def lk(t,u):return f'[{t}]({u.replace("(","%28").replace(")","%29").replace(" ","%20")})' if u else t
for z,n in ZONE:
    L=[l for l in LOC if l[1]==z]
    if not L:continue
    M+=['',f'<a id="{z}"></a>','',f'## {n}']
    for l in L:
        j=F.get(l[0]);M+=['',f'### {l[2]}','']
        if not j:M+=[l[7],'','*Fișa de istorie nu e scrisă încă.*'];continue
        M+=[j.get('rezumat',''),''];fa=[f'- **{b}:** {j["fapte"][a]}' for a,b in ET if j.get('fapte',{}).get(a)]
        if fa:M+=fa+['']
        for s in j.get('sectiuni',[]):M+=[f'**{s["titlu"]}.** {s["text"]}'+(f' <sup>{", ".join(s["surse"])}</sup>' if s.get('surse') else ''),'']
        if j.get('contradictii'):M+=['**Unde sursele nu se potrivesc**','']+[f'- {q}' for q in j['contradictii']]+['']
        if j.get('surse'):M+=['<details><summary>Surse</summary>','']+[f'- `{s["id"]}` '+lk(s['titlu'],s.get('url',''))+''.join(f', {s[q]}' for q in ('autor','an') if s.get(q)) for s in j['surse']]+['','</details>','']
        if j.get('imagini'):M+=['<details><summary>Imagini folosite la verificare</summary>','']+[f'- '+lk(s.get('descriere') or 'imagine',s.get('url_pagina') or s.get('url_imagine',''))+''.join(f', {s[q]}' for q in ('autor','an','licenta') if s.get(q)) for s in j['imagini']]+['','</details>','']
(R/'docs/ISTORII.md').write_text('\n'.join(M)+'\n')
O={'mare':0,'medie':1,'mica':2}
S=['# Sarcini, pe clădiri','','Lista e generată de `python3 unelte/istorii.py` din verificările față de fotografii. Cum preiei una: [CONTRIBUTING.md](../CONTRIBUTING.md). Diferențele sunt observate pe imaginile randate până la 1 ianuarie 2027; verifică întâi modelul actual, pentru că unele pot fi deja rezolvate. Când repari ceva, pune `"stare":"rezolvat"` la diferența respectivă, în fișa din `istorii/date/`.','']
for z,n in ZONE:
    r=[]
    for l in LOC:
        if l[1]!=z:continue
        d=sorted([q for q in F.get(l[0],{}).get('verificare',{}).get('diferente',[]) if q.get('stare') not in('rezolvat','inchis')],key=lambda q:O.get(q['gravitate'],3))
        if l[0] in F and not d and F[l[0]].get('verificare',{}).get('concluzie')!='nu s-a putut verifica':continue
        r+=['',f'### {l[2]} `{l[0]}`','']
        if l[0] not in F:r+=['- [ ] de scris fișa de istorie']
        elif not d:r+=['- [ ] de găsit o fotografie pentru verificare']
        r+=[f'- [ ] **{q["gravitate"]}**: {q["ce"]}. În fotografie: {q.get("in_fotografie","")}'.rstrip('. ')+'.'+(f' [fotografia]({q["imagine"].replace("(","%28").replace(")","%29").replace(" ","%20")})' if str(q.get('imagine','')).startswith('http') else '')+(f' Amânat: {q["nota"]}' if q.get('stare')=='amanat' and q.get('nota') else '') for q in d]
    if r:S+=[f'## {n}']+r+['']
(R/'docs/SARCINI.md').write_text('\n'.join(S)+'\n')
print(len(F),'fișe din',len(LOC),'locuri;',', '.join(f'{k} {len(v)}' for k,v in V.items()));
for g in gresit:print('GREȘIT',g)
sys.exit(1 if gresit else 0)
