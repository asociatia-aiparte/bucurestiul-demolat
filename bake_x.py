import numpy as np;from PIL import Image;from scipy import ndimage as nd
import sys
F=sys.argv[1];W,H=int(sys.argv[2]),int(sys.argv[3])
t=np.fromfile('hm/tm'+F,np.uint8).reshape(H,W);o=np.fromfile('hm/occ'+F,np.uint8).reshape(H,W)
# interiorul clădirilor: tot blocat
o=o|nd.binary_opening((t==10)|(t==11),iterations=2)
o=o.astype(np.uint8);Image.fromarray(((1-o)*255).astype(np.uint8)).convert('1').save('site/pasi-'+F+'.png',optimize=True)
C={0:(238,240,241),1:(222,226,229),2:(214,218,220),3:(243,244,244),4:(233,231,224),5:(200,217,189),6:(92,150,196),7:(190,196,199),8:(214,160,140),9:(222,226,229),10:(120,134,150),11:(176,92,72),12:(230,230,228),13:(150,181,137)}
P=np.zeros((256,3),np.uint8)
for k,c in C.items():P[k]=c
rgb=P[t];b=((t==10)|(t==11));sh=np.zeros_like(b);sh[3:,3:]=b[:-3,:-3];sh&=~b
rgb[sh]=(rgb[sh]*.82).astype(np.uint8)

y,x=np.mgrid[0:H,0:W];m=np.clip(np.minimum.reduce([x,y,W-1-x,H-1-y])/40.,0,1)[...,None];a=np.dstack([rgb,(m[...,0]*255).astype(np.uint8)])
Image.fromarray(a,'RGBA').resize((W//2,H//2),Image.LANCZOS).save('site/harta-'+F+'.png',optimize=True);print(o.mean())
