# Completează contururile lipsă din harta de sus a modelului (hm/tm*, pas 0,75 m): python3 contururi.py <dosar>
import json,sys,cv2,numpy as np
D=sys.argv[1];J=json.load(open(D+'/locuri.geojson'));S=.75
G={'':(-2060,-740,5787,2480),'v':(1885,2824,428,428),'m':(985,-2400,1240,1784),'g':(-1945,-2215,840,640),'e':(-225,-1125,620,462),'c':(-3240,-800,340,270),'p':(5530,-1950,560,540),'l':(880,-805,2010,640),'o':(345,-2995,2050,745),'r':(-2560,1040,1500,1310),'n':(-5458,-3304,1260,880),'t':(-3560,-3345,810,810),'a':(1775,-445,800,860)}
PR={'mos':'m','gri':'g','vac':'v','cot':'c','pan':'p','cal':'l','obo':'o','rah':'r','cra':'n'}
ANS={'clopotnita','arhive','vac-f','vac-t','vac-p','vulturul','arsenal'};T={k:np.isin(np.fromfile('hm/tm'+k,np.uint8).reshape(h,w),(10,11,12)).astype(np.uint8) for k,(x,z,w,h) in G.items()}
FARA={'pompieri','grant-pod','splai','dambovita','pod-mihai','pod-hasdeu','stadion','puisor','gradina'};n=0
for f in J['features']:
    p=f['properties']
    if f['id'] in FARA:
        la,lo=p['centru'];p['forma']='punct';f['geometry']={'type':'Point','coordinates':[lo,la]};continue
    R=None
    if p['forma']=='dreptunghi':
        c=f['geometry']['coordinates'][0];R=abs(sum(c[t-1][0]*c[t][1]-c[t][0]*c[t-1][1] for t in range(1,len(c)))/2*79480*111200)
    la,lo=p['centru'];x=(lo-26.0975)*79480-259.4;z=-(la-44.4285)*111200-85.2
    k=PR.get(f['id'].split('-')[0],'e' if f['id'] in('enei','dunarea','universitatea','arhitectura','intercontinental') else 'l' if f['id']=='calarasi' else 'n' if f['id']=='crangasi' else 'a' if f['id']=='popa-nan' else '');X,Z,w,h=G[k];m=T[k];i,j=int((x-X)/S),int((z-Z)/S)
    if not(0<=i<w and 0<=j<h):print('afară',f['id'],k);continue
    _,L,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8)),connectivity=4)
    b=None
    for r in range(0,24):
        q=L[max(0,j-r):j+r+1,max(0,i-r):i+r+1];q=q[q>0]
        if q.size:b=np.bincount(q).argmax();break
    if b is None:print('nimic',f['id']);continue
    c=max(cv2.findContours((L==b).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0],key=cv2.contourArea);c=cv2.approxPolyDP(c,1.5,True)[:,0]
    a=cv2.contourArea(c)*S*S
    if R and not .35*R<a<1.2*R:continue
    print(f['id'],round(a),'m2',len(c),'puncte')
    P=[[round((X+(u+.5)*S+259.4)/79480+26.0975,7),round(44.4285-(Z+(v+.5)*S+85.2)/111200,7)] for u,v in c.tolist()]
    ar=sum(P[t-1][0]*P[t][1]-P[t][0]*P[t-1][1] for t in range(len(P)))
    if ar<0:P.reverse()
    p['forma']='ansamblu' if f['id'] in ANS else 'contur';f['geometry']={'type':'Polygon','coordinates':[P+[P[0]]]};n+=1
json.dump(J,open(D+'/locuri.geojson','w'),ensure_ascii=False,indent=1)
import collections;print(n,collections.Counter(f['properties']['forma'] for f in J['features']))
