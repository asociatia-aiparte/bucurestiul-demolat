import numpy as np,json,math,sys
from PIL import Image,ImageDraw
W,H,S,X0,Z0=3600,4000,.25,-440,-660
ty=np.fromfile('hm/ty',np.uint8).reshape(H,W);ob=np.fromfile('hm/ob',np.uint8).reshape(H,W)
C=np.array([[0,0,0],[120,120,125],[170,150,130],[215,210,200],[235,220,170],[120,175,90]],np.uint8);im=C[ty];im[ob>0]=[60,30,30]
im=Image.fromarray(im);d=ImageDraw.Draw(im);px=lambda x,z:((x-X0)/S,(z-Z0)/S)
for n,x,y,z,a in json.load(open('hm/obiecte.json')):
    if n[0]=='d':
        c,s=math.cos(a),math.sin(a);d.polygon([px(x+c*u-s*v,z+s*u+c*v) for u,v in((-2.17,-.85),(2.17,-.85),(2.17,.85),(-2.17,.85))],fill=(230,20,30));q=px(x-c*2.2,z-s*2.2);d.ellipse([q[0]-3,q[1]-3,q[0]+3,q[1]+3],fill=(255,255,0))
    else:
        q=px(x,z);d.ellipse([q[0]-3,q[1]-3,q[0]+3,q[1]+3],fill=(30,60,230))
import os
if os.path.exists('hm/lampi.json'):
    for l in json.load(open('hm/lampi.json')):
        q=px(l['p'][0],l['p'][2]);d.ellipse([q[0]-6,q[1]-6,q[0]+6,q[1]+6],fill=(255,150,0) if l['k']=='s' else (255,60,220))
for g in range(-400,460,50):
    q=px(g,0)[0];d.line([q,0,q,H],fill=(255,0,255));d.text((q+3,3),str(g),fill=(255,0,255))
for g in range(-650,341,50):
    q=px(0,g)[1];d.line([0,q,W,q],fill=(255,0,255));d.text((3,q+3),str(g),fill=(255,0,255))
im.save('hm/harta.png');im.crop((700,1630,2720,3660)).save('hm/c.jpg',quality=85);im.crop((2050,0,3600,2560)).save('hm/n.jpg',quality=85);a=im.resize((1900,1794),Image.LANCZOS);a.save('hm/h.jpg',quality=88)
