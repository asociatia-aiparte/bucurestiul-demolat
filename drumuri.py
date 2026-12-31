import numpy as np,json,cv2,sys
W,H=8680,3720;S=.5
o=np.fromfile('hm/dr_occ',np.uint8).reshape(H,W);s=np.fromfile('hm/dr_sina',np.uint8).reshape(H,W)
im=np.full((H,W,3),255,np.uint8);m=np.zeros((H,W),np.uint8)
for z,n,P,w in json.load(open('hm/dr_st.json')):
    p=np.round((np.array(P,float)-[-2060,-740])/S).astype(np.int32)
    cv2.polylines(im,[p],False,(205,205,205),int(w/S));cv2.polylines(m,[p],False,255,int((w-1.2)/S))
im[o>0]=(120,90,60);im[s>0]=(40,160,40);im[(o>0)&(m>0)]=(0,0,255)
x0,z0,x1,z1,f=map(float,sys.argv[1:6]);a=im[int((z0+740)/S):int((z1+740)/S),int((x0+2060)/S):int((x1+2060)/S)]
a=cv2.resize(a,None,fx=f,fy=f,interpolation=cv2.INTER_AREA);cv2.imwrite('/tmp/dr.png',a);print(a.shape)
