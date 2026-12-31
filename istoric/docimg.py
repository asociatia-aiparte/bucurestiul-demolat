import glob,os,json,re
from PIL import Image,ImageOps
import numpy as np
F=sorted(glob.glob('/tmp/claude-tool-results/*/mcp-remote-devices-blob-*.jpg'),key=lambda f:int(re.search(r'blob-(\d+)',f)[1]))
T=lambda f:int(re.search(r'blob-(\d+)',f)[1])
pl=[f for f in F if 1798659620000<T(f)<1798659640000];ph=[f for f in F if 1798659535000<T(f)<1798659584000];print(len(pl),len(ph))
S=1211/1024;W=Image.new('L',(4844,1816),255)
for i,f in enumerate(pl):W.paste(Image.open(f).convert('L'),(round(i%4*1024*S),round(i//4*768*S)))
W.save('bl/plan1911.png')
# ordinea capturilor: 0,3,1,2,4,5,6,7,8,9
o=[0,3,1,2,4,5,6,7,8,9]
N={0:'spital-fatada',1:'spital-1842',2:'spital-antoniu',3:'spital-coridor',4:'balasa-antoniu',5:'balasa-loc',6:'tribunal',7:'hala-1917',8:'hala-ghica',9:'pescarie',10:'piata-legume',11:'piata-bibescu',12:'manuc-szathmary',13:'manuc-2012',14:'manuc-gang',15:'manuc-2023',16:'mihaivoda-1986',17:'mihaivoda-azi',18:'bucuresti-1927',19:'farmacia-stoenescu',20:'pompieri-1901',21:'arsenal-pompieri',22:'templu-1941',23:'templu-1941b',24:'malbim',25:'vacaresti-1977',28:'schit-azi',29:'antim',30:'adriatica',33:'mitropolie-1910',34:'romanescu'}
for k,f in zip(o,ph):
    im=Image.open(f).convert('RGB');a=np.asarray(im).max(2)
    for q in range(4):
        n=N.get(k*4+q)
        if not n:continue
        x0,y0=[0,606][q%2],[0,454][q//2];c=a[y0:y0+454,x0:x0+605];m=c>26;r=np.nonzero(m.mean(1)>.12)[0];l=np.nonzero(m.mean(0)>.12)[0]
        im.crop((x0+l[0]+2,y0+r[0]+2,x0+l[-1]-1,y0+r[-1]-1)).save(f'site/doc/{n}.jpg',quality=86);print(n,l[-1]-l[0],r[-1]-r[0])
# decupaje din planul 1911 pentru fiecare fișă
L=json.loads(os.popen("node -e \"eval(require('fs').readFileSync('site/locuri.js','utf8')+';console.log(JSON.stringify(LOC.map(l=>[l.id,l.x,l.y])))')\"").read())
A,C,TX,TZ=.99796310,-.00093024,0,0
P=[((5171.9,4668.7),(-49,-61)),((4352.1,3964),(-876,-765)),((4329.4,4107.2),(-881,-623)),((4650,4201.5),(-575,-524)),((6999.7,5104.3),(1776,374))]
M=[];b=[]
for (x,y),(X,Z) in P[:4]:M+=[[x,-y,1,0],[y,x,0,1]];b+=[X,Z]
a,c,tx,ty=np.linalg.lstsq(np.array(M,float),np.array(b,float),rcond=None)[0]
def inv(X,Z):d=a*a+c*c;u,v=X-tx,Z-ty;return (a*u+c*v)/d,(-c*u+a*v)/d
print('verificare Vitan',a*6999.7-c*5104.3+tx,c*6999.7+a*5104.3+ty)
print('COEF',a,c,tx,ty)
