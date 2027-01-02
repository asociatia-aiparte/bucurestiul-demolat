#!/usr/bin/env python3
"""Randează cadrele dintr-o listă, cu Blender Cycles. Merge pe Mac, pe Linux și în GitHub Actions.

python3 unelte/randeaza.py bl/poze.json iesire 1600 900 64 [--parte 0/20] [--doar id1,id2] [--rapid] [--schita]
--schita: de trei ori mai mică, pentru proba încadrării.
--rapid: lumină calculată mai simplu, pentru calculatoare fără placă video.

Un cadru: [id, "zona+zona", [cameră], [țintă], deschidere, {opțiuni}]. Opțiuni: R raza, el și so soarele, exp expunerea, W și H mărimea.
Cadrele deja făcute sunt sărite, deci o rulare oprită continuă de unde a rămas.
"""
import json,os,sys,subprocess,math,time,shutil
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
A=[a for a in sys.argv[1:] if not a.startswith('--')];op=lambda n:sys.argv[sys.argv.index(n)+1] if n in sys.argv else None
par,doar=op('--parte'),op('--doar');A=[a for a in A if a not in (par,doar)];LISTA,IES=A[:2];W,H,SPP=(A[2:5]+['1600','900','64'][len(A[2:5]):])
try:from nodejs_wheel import executable as nx;NODE=os.path.join(nx.ROOT_DIR,'bin','node')
except Exception:NODE=''
if not os.path.exists(NODE):NODE=shutil.which('node') or sys.exit('Lipsește node')
DIV=3 if '--schita' in sys.argv else 1;T=json.load(open(LISTA))
if doar:T=[c for c in T if c[0] in doar.split(',')]
T.sort(key=lambda c:c[1])
if par:i,n=map(int,par.split('/'));k=math.ceil(len(T)/n);T=T[i*k:(i+1)*k]
os.makedirs(IES,exist_ok=True);T=[c for c in T if not os.path.exists(f'{IES}/{c[0]}.jpg')];G={};print(len(T),'imagini de făcut',flush=True)
for c in T:G.setdefault(c[1],[]).append(c)
n=0;t0=time.time();rau=[]
for z,L in G.items():
    for k in range(0,len(L),4):
        g=L[k:k+4];json.dump(g,open('bl/lot.json','w'));r=subprocess.run([NODE,'--max-old-space-size=6000','bl/exp2.cjs',z,'1','bl/lot.json'],capture_output=True,text=True)
        if r.returncode:print('Zona',z,'nu s-a putut pregăti:',r.stderr[-800:])
        for c in g:
            x=c[0];n+=1;f=f'bl/ies/{x}.json'
            if not os.path.exists(f):rau.append(x);continue
            subprocess.run([NODE,'bl/tex.cjs',f'bl/ies/{x}'],capture_output=True,text=True)
            J=json.load(open(f));import hashlib
            for s in J['semne']:s['f']='s'+hashlib.md5((s['id']+'%.2f'%s['ratio']).encode()).hexdigest()[:10]
            J['semne']=[s for s in J['semne'] if os.path.exists('bl/tex/'+s['f']+'.png')];json.dump(J,open(f,'w'));md=J.get('mod') or '';e=c[5] if len(c)>5 else {}
            az=e['az'] if 'az' in e else math.degrees(math.atan2(J['cam'][0]-J['tinta'][0],-(J['cam'][2]-J['tinta'][2])))+e.get('so',48)
            o=dict(cam=J['cam'],tinta=J['tinta'],fov=J['fov'],soare=[e.get('el',38),az],isoare=1,lnor=8,nor=e.get('nor',5.1),exp=e.get('exp',0 if md=='noapte' or md.startswith('int') else -3.65),mod=J.get('mod'))
            if md=='noapte':o['ceata']=.012
            for q in('nedrept','dof','ceata','iarba'):
                if q in e:o[q]=e[q]
            t=time.time();r=subprocess.run([sys.executable,'bl/ren.py',f'bl/ies/{x}',json.dumps(o),f'{IES}/{x}.jpg',str(int(e.get('W',W))//DIV),str(int(e.get('H',H))//DIV),str(SPP)],capture_output=True,text=True,env={**os.environ,('FIN' if '--rapid' in sys.argv else 'HQ'):'1'})
            ok=os.path.exists(f'{IES}/{x}.jpg');print(f'[{n}/{len(T)}] {x}:',f'{time.time()-t:.0f} secunde' if ok else 'nu a mers: '+r.stderr[-600:],flush=True)
            if not ok:rau.append(x)
            for q in('.bin','.json'):
                if os.path.exists(f'bl/ies/{x}{q}'):os.remove(f'bl/ies/{x}{q}')
print('Gata,',n-len(rau),'imagini în',round((time.time()-t0)/60),'minute.','Nu au mers: '+', '.join(rau) if rau else '')
