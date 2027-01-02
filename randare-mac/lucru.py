# pregătește și randează imaginile, pe rând; cele deja făcute sunt sărite
import json,os,sys,subprocess,hashlib,math,time,shutil
os.chdir(os.path.dirname(os.path.abspath(__file__)))
proba='--proba' in sys.argv;W,H,SPP=('1920','1080','160')
if '--rapid' in sys.argv:W,H,SPP='800','450','24'
try:from nodejs_wheel import executable as nx;NODE=os.path.join(nx.ROOT_DIR,'bin','node')
except Exception:NODE=shutil.which('node')
if not NODE or not os.path.exists(NODE):NODE=shutil.which('node') or sys.exit('Lipsește node')
os.makedirs('imagini-5',exist_ok=True);C=json.load(open('bl/cadre.json'));NOI=json.load(open('noi2.json' if '--restul' in sys.argv else 'noi.json'));T=[c for c in C if c[0]=='bragadiru'] if proba else [c for c in C if c[0] in NOI]
T=[c for c in T if not os.path.exists(f'imagini-5/{c[0]}.jpg')];G={}
print(len(T),'imagini de făcut') if not proba else None
for c in T:G.setdefault(c[1],[]).append(c)
n=0;t0=time.time();rau=[]
for z,L in G.items():
    for k in range(0,len(L),4):
        g=L[k:k+4];json.dump(g,open('bl/lot.json','w'))
        r=subprocess.run([NODE,'--max-old-space-size=6000','bl/exp2.cjs',z,'1','bl/lot.json'],capture_output=True,text=True)
        if r.returncode:print('Pregătirea zonei',z,'nu a mers:',r.stderr[-800:])
        for c in g:
            x=c[0];n+=1;f=f'bl/ies/{x}.json'
            if not os.path.exists(f):print(x,'nu a putut fi pregătită');rau.append(x);continue
            J=json.load(open(f));S=[]
            for s in J['semne']:
                s['f']='s'+hashlib.md5((s['id']+'%.2f'%s['ratio']).encode()).hexdigest()[:10]
                if os.path.exists('bl/tex/'+s['f']+'.png'):S.append(s)
            J['semne']=S;json.dump(J,open(f,'w'));md=J.get('mod') or ''
            az=math.degrees(math.atan2(J['cam'][0]-J['tinta'][0],-(J['cam'][2]-J['tinta'][2])))+(J.get('so') if J.get('so') is not None else 48)
            o=dict(cam=J['cam'],tinta=J['tinta'],fov=J['fov'],soare=[J.get('el',38),az],isoare=1,lnor=8,nor=J.get('nor',5.1),exp=J.get('exp',0 if md=='noapte' or md.startswith('int') else -3.65),mod=J.get('mod'))
            if md=='noapte':o['ceata']=.012
            print(f'[{n}/{len(T)}] {x} … ',end='',flush=True);t=time.time()
            r=subprocess.run([sys.executable,'bl/ren.py',f'bl/ies/{x}',json.dumps(o),f'imagini-5/{x}.jpg',W,H,SPP],capture_output=True,text=True,env={**os.environ,'HQ':'1'})
            for l in r.stdout.splitlines():
                if l.startswith('placa video') and n==1:print(l,end=' … ')
            ok=os.path.exists(f'imagini-5/{x}.jpg');print(f'{time.time()-t:.0f} secunde' if ok else 'nu a mers: '+r.stderr[-600:],flush=True)
            if not ok:rau.append(x)
            for e in('.bin','.json'):
                if os.path.exists(f'bl/ies/{x}{e}'):os.remove(f'bl/ies/{x}{e}')
print('Gata,',n-len(rau),'imagini în',round((time.time()-t0)/60),'minute.',('Nu au mers: '+', '.join(rau)) if rau else '')
