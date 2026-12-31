import numpy as np;from PIL import Image,ImageFilter;from scipy import ndimage as nd
W,H=3787,2480
import sys;W,H=int(sys.argv[1]),int(sys.argv[2])
t=np.fromfile('hm/tm',np.uint8).reshape(H,W);o=np.fromfile('hm/occ',np.uint8).reshape(H,W)
# interiorul clădirilor: tot blocat
o=o|nd.binary_opening((t==10)|(t==11),iterations=2)
# gangurile prin care se trece pe jos
o=o.astype(np.uint8).copy()
for (x0,z0),(x1,z1) in [((107.4,-233),(108.2,-213)),((118.4,-164),(116.6,-181)),((-592.5,176.4),(-579,170))]:
    for k in range(60):
        x=x0+(x1-x0)*k/59;z=z0+(z1-z0)*k/59;i=int((x+2060)/.75);j=int((z+740)/.75);o[j-1:j+2,i-1:i+2]=0
im=Image.fromarray(((1-o)*255).astype(np.uint8)).convert('1');im.save('site/pasi.png',optimize=True)
C={0:(238,240,241),1:(222,226,229),2:(214,218,220),3:(243,244,244),4:(233,231,224),5:(200,217,189),6:(92,150,196),7:(190,196,199),8:(214,160,140),9:(222,226,229),10:(120,134,150),11:(176,92,72),12:(230,230,228),13:(150,181,137)}
P=np.zeros((256,3),np.uint8)
for k,c in C.items():P[k]=c
rgb=P[t];b=((t==10)|(t==11));sh=np.zeros_like(b);sh[3:,3:]=b[:-3,:-3];sh&=~b
rgb[sh]=(rgb[sh]*.82).astype(np.uint8)
import json,cv2
m=np.zeros((H,W),np.uint8)
for p in json.load(open('hm/reg.json')):cv2.fillPoly(m,[np.round((np.array(p,float)-[-2060,-740])/.75).astype(np.int32)],255)
cv2.polylines(m,[np.round((np.array([[-1740,-715],[-1300,-665],[-900,-630],[-680,-600],[-540,-470],[-320,-215]],float)-[-2060,-740])/.75).astype(np.int32)],False,255,90)
f=cv2.GaussianBlur(m,(61,61),0)[...,None]/255.
rgb=(rgb*f+(np.array([238,240,241])*.72+rgb*.28)*(1-f)).astype(np.uint8)
Image.fromarray(rgb).resize((W//2,H//2),Image.LANCZOS).quantize(48).save('site/harta.png',optimize=True)
import os;print(os.path.getsize('site/pasi.png'),os.path.getsize('site/harta.png'),o.mean())
Image.open('site/harta.png').convert('RGB').save('hm/v.jpg')
