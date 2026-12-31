# georeferențiază harta din 1970 și scrie cvartalele, străzile și relieful cartierului Uranus
import numpy as np,json
from scipy.interpolate import RBFInterpolator
A=lambda P:[(440+x/2.422,100+y/2.422) for x,y in P]
B=lambda P:[(440+x/2.422,450+y/2.422) for x,y in P]
C3=lambda P:[(740+x/2.883,280+y/2.883) for x,y in P]
D=lambda P:[(380+x/2.422,750+y/2.422) for x,y in P]
E=lambda P:[(x*1.3212,y*1.3212) for x,y in P]
CP=[((479,302),(-1342,-273)),((469,835),(-1394,687)),((582,851),(-1212,753)),((431,1066),(-1487,1114)),((472,962),(-1337,912)),((683,800),(-937,582)),((703,866),(-922,766)),((944,413),(-474,-100)),((1035,322),(-323,-248)),((1154,413),(-116,-49)),((1106,464),(-191,51)),((1196,509),(-76,137)),((872,568),(-622,186)),((729,137),(-884,-620)),((498,125),(-1311,-657)),((1290,175),(205,-470)),((284,370),(-1665,-105)),((970,945),(-477,965))]
S=np.array([c[0] for c in CP],float);W=np.array([c[1] for c in CP],float)
M=np.c_[S,np.ones(len(S))];af,_,_,_=np.linalg.lstsq(M,W,rcond=None);res=W-M@af
f=RBFInterpolator(S,res,kernel='thin_plate_spline',smoothing=3000)
T=lambda P:(np.c_[np.array(P,float),np.ones(len(P))]@af+f(np.array(P,float)))
BL={ # cvartale: contur pe hartă
'a1':A([(147,362),(215,278),(276,345),(188,425),(150,433)]),'a2':A([(190,505),(350,378),(393,405),(290,518),(217,546)]),'a3':A([(322,255),(393,199),(398,245),(337,282)]),'a4':A([(410,328),(490,277),(520,322),(620,307),(622,337),(517,362)]),'a5':A([(540,243),(625,187),(628,250),(552,268)]),'a6':A([(395,510),(460,430),(425,538)]),'a7':A([(540,425),(592,417),(542,590),(530,588)]),'a8':A([(255,790),(385,700),(480,565),(482,585),(465,770),(430,810),(280,853)]),'a9':A([(155,585),(195,655),(167,676)]),'a10':A([(255,605),(360,555),(365,578),(297,602),(312,658),(297,673)]),
'a12':A([(-60,545),(70,562),(95,600),(110,715),(150,810),(215,812),(226,868),(118,895),(-60,860)]),'mv':A([(712,190),(800,196),(890,200),(900,236),(835,268),(757,255),(715,240)]),'ars':A([(668,402),(865,350),(910,365),(932,497),(845,660),(840,690),(870,772),(866,850),(797,870)])+B([(805,130),(640,232),(610,215),(357,170),(385,100),(470,8)]),
'a16':A([(975,277),(1095,250),(1115,320),(978,333)]),'a17':A([(985,370),(1005,372),(1028,455),(990,488)]),'a18':A([(1035,380),(1095,385),(1115,402),(1052,422)]),'a19':A([(1075,520),(1120,467),(1135,543)]),'a20':A([(985,548),(1000,552),(995,600),(942,596)]),'a21':A([(1040,575),(1080,592),(1110,640),(1036,688)]),'a22':A([(900,700),(995,737),(1000,755),(930,790),(907,772)]),'a24':A([(995,808),(1165,697),(1180,730),(1012,820)]),
'a26':A([(155,115),(215,110),(235,140),(196,170)]),'a27':A([(250,215),(275,199),(285,215),(263,234)]),'a28':A([(500,112),(560,112),(560,150),(500,130)]),
'b2':B([(130,103),(313,67),(296,108)]),'b3':B([(295,288),(320,232),(348,232),(334,292)]),'b4':B([(390,240),(410,242),(405,298),(382,298)]),'b5':B([(455,250),(587,270),(585,325),(441,305)]),'b6':B([(268,365),(360,367),(350,450),(241,437)]),'b7':B([(402,369),(448,372),(439,461),(391,459)]),'b8':B([(476,375),(514,378),(499,469),(459,467)]),'b9':B([(536,378),(609,385),(580,489),(521,482)]),'b11':B([(665,390),(724,379),(739,396),(734,450),(651,443)]),'b10':B([(635,330),(650,317),(679,330),(671,343)]),'b12':B([(635,485),(749,499),(744,514),(633,499)]),'b13':B([(225,487),(739,566),(734,579),(213,499)]),'b14':B([(195,540),(704,621),(695,631),(191,554)]),'b15':B([(175,592),(349,621),(344,641),(164,614)]),'b16':B([(402,629),(671,669),(664,679),(401,654)]),'b17':B([(145,661),(349,696),(344,721),(129,699)]),'b18':B([(402,709),(639,718),(639,729),(401,729)]),'b19':B([(105,759),(354,786),(364,842),(96,807)]),'b20':B([(412,789),(594,786),(510,844),(421,842)]),'b21':B([(90,863),(368,901),(332,958),(91,934)]),'b22':B([(783,346),(824,333),(854,440),(806,481)]),'b23':B([(850,313),(907,380),(895,394),(854,322)]),'b24':B([(895,286),(949,325),(940,339),(896,300)]),'b25':B([(710,271),(824,213),(834,235),(716,292)]),'b26':B([(838,71),(874,53),(899,98),(861,119)]),'b27':B([(880,186),(945,153),(1004,244),(970,267),(911,239)]),'b28':B([(935,26),(1079,11),(1099,50),(985,52),(946,54)]),'b29':B([(1005,104),(1114,113),(1114,136),(1006,129)]),'b30':B([(912,485),(1035,320),(1088,494),(960,594),(945,589),(927,526)]),'b31':B([(780,621),(829,601),(908,626),(737,714)]),'b32':B([(1020,650),(1124,566),(1174,589),(1036,661)]),'b33':B([(738,791),(829,756),(856,839),(800,869),(757,849)]),'b34':B([(30,366),(174,351),(188,346),(110,539),(61,566)]),
'antim':C3([(462,800),(530,700),(600,718),(655,885),(560,960),(450,905)]),'c2':C3([(627,512),(718,640),(723,690),(768,775),(662,883),(602,714),(560,620),(610,540)]),'c8':C3([(895,796),(964,736),(1044,820),(991,879)]),
'd1':D([(205,664),(390,372),(500,270),(715,165),(792,155),(858,186),(843,244),(600,420)]),'d2':D([(0,372),(188,334),(213,420),(210,490),(90,686),(0,652)]),'d3':D([(250,257),(364,271),(260,277)]),'d4':D([(268,326),(367,316),(286,404)]),
'e2':E([(286,466),(321,461),(317,547),(291,539)]),'e3':E([(326,458),(358,455),(336,528),(327,530)]),'e1':E([(229,478),(279,469),(277,512),(246,505)]),'e6':E([(332,560),(362,547),(348,600),(302,581)]),'e7':E([(182,561),(343,610),(338,624),(178,585)]),'e4':E([(98,522),(170,492),(166,530),(103,560)]),'e5':E([(187,500),(224,491),(234,530),(182,535)]),'e8':E([(188,612),(350,651),(198,680)]),
'f1':E([(240,112),(356,102),(350,212),(302,238),(247,264),(227,250)]),'sta':E([(234,292),(262,271),(348,236),(357,250),(384,328),(399,344),(394,358),(362,370),(410,386),(404,424),(222,441),(227,332)]),'pro':E([(100,205),(170,215),(212,270),(205,330),(140,390),(30,370),(60,260)])}
ST=[('STR. URANUS',[(728,150),(716,262),(690,340),(660,410),(620,470),(575,530),(545,590),(515,670),(485,750),(473,820),(476,940)],9,2.6,'t'),('STR. MIHAI VODĂ',[(885,185),(830,228),(780,240),(700,252),(640,262),(580,250)],8,2.3,'t'),('STR. IZVOR',[(870,170),(800,162),(735,165),(660,190),(600,225),(540,275),(480,305),(420,320),(350,350),(305,385),(292,460),(284,560)],9,2.6,'t'),('STR. ARHIVELOR',[(812,218),(750,206),(714,205)],6,1.8,''),('STR. FONTERIEI',[(655,265),(648,350),(640,420),(650,450)],6,1.8,''),('STR. PUȚUL CU APĂ RECE',[(625,360),(575,400),(520,425),(490,400),(484,350),(482,310)],6,1.7,''),('STR. MAIOR ENE',[(600,455),(560,468),(500,478)],6,1.6,''),('CALEA 13 SEPTEMBRIE',[(545,570),(480,584),(400,590),(290,612),(180,655)],10,2.8,'t'),('STR. CAZĂRMII',[(555,592),(640,597),(700,570),(760,530),(830,490),(900,493)],7,2,''),('STR. MILITARI',[(585,535),(690,555)],6,1.6,''),('STR. SCHITUL MAICILOR',[(690,630),(720,588),(790,552),(820,530)],6,1.7,''),('STR. LĂZUREANU',[(540,640),(745,670)],6,1.8,''),('STR. MINOTAURULUI',[(525,662),(735,698)],6,1.8,''),('STR. ECOULUI',[(515,684),(720,717)],6,1.8,''),('STR. METEORILOR',[(505,712),(705,740)],6,1.8,''),('STR. ARIONOAIA',[(492,748),(695,763)],6,1.8,''),('STR. SALVATORULUI',[(480,795),(600,812)],6,1.8,''),('STR. ION ȚĂRANU',[(597,660),(596,740),(600,800)],5,1.5,''),('STR. SABINELOR',[(380,810),(470,836),(580,851)],7,1.9,''),('CALEA RAHOVEI',[(880,672),(800,722),(735,762),(690,790),(583,850),(520,930),(445,1050)],10,2.8,'t'),('STR. ANTIM',[(740,735),(770,670),(830,600),(890,535)],7,1.9,''),('STR. C. MOROIU',[(745,590),(757,650)],5,1.4,''),('STR. BATERIILOR',[(862,290),(815,360),(795,400),(800,460),(775,470)],6,1.8,''),('STR. SF. APOSTOLI',[(818,200),(840,290),(900,320),(950,400)],7,2,''),('STR. APOLODOR',[(830,440),(890,430),(944,400)],7,1.8,''),('STR. SAPIENȚEI',[(835,232),(905,245)],6,1.6,''),('STR. B.P. HASDEU',[(497,150),(482,295)],8,2,''),('B-DUL GEORGE COȘBUC',[(860,770),(795,810),(700,875),(600,945),(480,1030)],14,3.2,'t'),('STR. JUSTIȚIEI',[(770,460),(780,520),(830,555),(880,590),(900,650)],7,1.8,''),('STR. PALAS',[(778,590),(785,640)],5,1.4,''),('STR. ALEX. ORĂSCU',[(530,335),(580,310),(625,275)],6,1.5,''),('SPLAIUL INDEPENDENȚEI',[(300,112),(500,138),(700,150),(860,150),(960,260)],9,2.8,'')]
ST[-1]=('SPLAIUL INDEPENDENȚEI',None,9,2.8,'')
HP=[((690,400),12.5),((800,420),8),((740,300),10.5),((543,575),14),((610,480),14),((575,690),13.5),((500,740),11.5),((478,900),8),((700,560),12),((690,660),8),((735,190),4.6),((766,175),6.2),((782,200),6.8),((800,185),6.2),((806,203),6.6),((640,360),10),((560,360),5.5),((480,320),3),((570,240),3),((640,180),3),((820,480),6),((760,620),5.5),((830,560),3.2),((790,680),1.6),((720,760),2.5),((640,790),6),((580,855),5.5),((400,580),12),((300,600),10),((350,400),7),((300,470),8.5),((400,800),8),((900,430),1.6),((950,350),.4),((880,250),2.5),((880,600),1.4),((960,520),.6),((1000,620),.3),((840,740),1.2),((700,870),2.5),((450,1040),5),((200,650),8.5)]
if __name__=='__main__':
    print('rezidual',np.round(np.hypot(*(W-T(S)).T)).astype(int).tolist())
    bl={k:np.round(T(v),1).tolist() for k,v in BL.items()}
    st=[[n,(np.round(T(p),1).tolist() if p else [[-1560,-652],[-1250,-620],[-900,-588],[-760,-572],[-660,-545],[-590,-500],[-480,-360],[-420,-285]]),w,h,t] for n,p,w,h,t in ST]
    # dealul Mihai Vodă, corectat după planul oficial din 1911 (1:5000), legat prin repere care există și azi (abatere sub 10 m)
    bl['mv']=[[x-8,z+17] for x,z in bl['mv']]
    P11={'STR. MIHAI VODĂ':[[-588.9,-522.7],[-634,-484],[-692,-467],[-749,-440],[-795,-403],[-910,-386],[-1053.4,-381.3],[-1164.1,-399.2]],'STR. ARHIVELOR':[[-748,-432],[-775,-430],[-839,-447],[-907,-466]]}
    for q in st:
        if q[0] in P11:q[1]=P11[q[0]]
    # relief: valori estimate, singura cotă documentată este diferența de 6,2 m la Mihai Vodă
    XY=[(T([p])[0],h) for p,h in HP]
    XY=[(tuple(p),h) for p,h in XY]
    rv=[(-1826,-779),(-1716,-722),(-1469,-679),(-1318,-665),(-1100,-640),(-929,-626),(-779,-612),(-669,-592),(-596,-548),(-480,-408),(-354,-243)]
    z=[((x,y),0) for x,y in rv]+[((x,y+38),.2) for x,y in rv]+[((x,y-60),0) for x,y in rv]
    z+=[((-430,y),0) for y in range(-240,260,50)]+[((-330,y),0) for y in range(-200,1400,100)]+[((x,1350),0) for x in range(-2100,-300,150)]+[((-2150,y),3) for y in range(-700,1350,150)]
    P=np.array([a[0] for a in XY]+[a[0] for a in z],float);h=np.array([a[1] for a in XY]+[a[1] for a in z],float)
    g=RBFInterpolator(P,h,kernel='thin_plate_spline',smoothing=2e4);X0,Z0,D_,NX,NZ=-2100,-720,30,60,70
    G=np.array([[x,z_] for z_ in range(Z0,Z0+NZ*D_,D_) for x in range(X0,X0+NX*D_,D_)],float);from relief import uranusH;H=uranusH(G,X0,Z0,D_,NX,NZ)
    from scipy.interpolate import interp1d
    fx=np.clip((-428-G[:,0])/60,0,1)*np.clip((1330-G[:,1])/200,0,1)*np.clip((G[:,0]+2090)/200,0,1)
    d=np.min([np.hypot(G[:,0]-(a[0]+(b[0]-a[0])*t),G[:,1]-(a[1]+(b[1]-a[1])*t)) for a,b in zip(rv,rv[1:]) for t in np.linspace(0,1,12)],axis=0);south=G[:,1]>np.interp(G[:,0],[r[0] for r in rv],[r[1] for r in rv])
    H=H*np.clip((-428-G[:,0])/60,0,1)*np.clip((d-32)/55,0,1)*south
    pt=lambda x,y:np.round(T([(x,y)])[0],1).tolist()
    json.dump({'b':bl,'s':st,'h':[X0,Z0,D_,NX,NZ,np.round(H,2).tolist()]},open('uranus.json','w'))
    open('src/0707_uranusdate.js','w').write('// calculat de uranus.py din harta anului 1970, legată de OpenStreetMap; relieful vine din curbele de nivel ale planului din 1911\nconst UD='+json.dumps({'b':bl,'s':st,'h':[X0,Z0,D_,NX,NZ,np.round(H,1).tolist()]},separators=(',',':'),ensure_ascii=False)+';\n')
    for n,q in dict(manastire=(735,196),alba=(796,492),spirea=(562,560),izvorul=(462,322),schit=(728,612),pomp=(625,425),scoalaR=(657,277)).items():print(n,pt(*q))
    import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
    F,a=plt.subplots(figsize=(15,15));a.imshow(H.reshape(NZ,NX),extent=(X0,X0+NX*D_,Z0+NZ*D_,Z0),cmap='terrain',alpha=.5)
    for k,p in bl.items():
        p=np.array(p+[p[0]]);a.plot(p[:,0],p[:,1],'k');a.text(p[:-1,0].mean(),p[:-1,1].mean(),k)
    for n,p,*_ in st:p=np.array(p);a.plot(p[:,0],p[:,1],'r',lw=.8)
    a.set_xlim(-2100,-250);a.set_ylim(1300,-720);a.set_aspect('equal');F.savefig('hm/u.png',dpi=75)
    # cvartale la mărimea reală: fiecare teren merge la cel mai apropiat cvartal, minus lățimea străzilor
    import cv2
    from scipy import ndimage as nd
    X,Z,s=-2120,-700,1.0;Wd,Hd=1720,2060;lab=np.zeros((Hd,Wd),np.int32);names=[k for k in bl if k not in('a12','c2','c8','pro')]
    for i,k in enumerate(names):cv2.fillPoly(lab,[np.round((np.array(bl[k])-[X,Z])/s).astype(np.int32)],i+1)
    dist,(jj,ii)=nd.distance_transform_edt(lab==0,return_indices=True);near=lab[jj,ii]
    mask=dist<34;edge=np.zeros_like(mask)
    for ax in(0,1):
        q=np.roll(near,1,ax)!=near;edge|=q
    de=nd.distance_transform_edt(~edge);road=np.zeros((Hd,Wd),np.uint8)
    WM={'STR. URANUS':13,'CALEA RAHOVEI':14,'CALEA 13 SEPTEMBRIE':14,'STR. IZVOR':14,'B-DUL GEORGE COȘBUC':20,'STR. MIHAI VODĂ':11}
    for n,p,w,h,t in st:
        if n in WM:cv2.polylines(road,[np.round((np.array(p)-[X,Z])/s).astype(np.int32)],False,1,WM[n])
    river=np.array([(-1826,-779),(-1716,-722),(-1469,-679),(-1318,-665),(-929,-626),(-779,-612),(-669,-592),(-596,-548),(-354,-243),(-300,-200)])
    rr=np.zeros((Hd,Wd),np.uint8);cv2.polylines(rr,[np.round((river-[X,Z])/s).astype(np.int32)],False,1,64)
    keep=mask&(de>3.6)&(road==0)&(rr==0);keep[:,int((-436-X)/s):]=0
    out={}
    for i,k in enumerate(names):
        m=(keep&(near==i+1)).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8));cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
        A0=sum(cv2.contourArea(c) for c in cs)
        if A0>30000 and k not in('sta','ars','antim'):
            q=np.argwhere(m)[:,::-1].astype(float);cc=q.mean(0);w_,v=np.linalg.eigh(np.cov((q-cc).T));u=v[:,1];n_=v[:,0];yy,xx=np.mgrid[0:Hd,0:Wd];a_=(xx-cc[0])*u[0]+(yy-cc[1])*u[1];b_=(xx-cc[0])*n_[0]+(yy-cc[1])*n_[1];La=np.ptp(a_[m>0]);Lb=np.ptp(b_[m>0]);na=max(1,round(La/125));nb=max(1,round(Lb/72));m=m.copy()
            for t in range(1,na):m[np.abs(a_-(a_[m>0].min()+La*t/na))<3.1]=0 if False else m[np.abs(a_-(a_[m>0].min()+La*t/na))<3.1]*0
            a0,b0=a_[keep&(near==i+1)].min(),b_[keep&(near==i+1)].min();m=(keep&(near==i+1)).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
            for t in range(1,na):m[np.abs(a_-(a0+La*t/na))<3.1]=0
            for t in range(1,nb):m[np.abs(b_-(b0+Lb*t/nb))<3.1]=0
            cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
        cs=[c for c in cs if cv2.contourArea(c)>260]
        for j,c in enumerate(cs):
            p=cv2.approxPolyDP(c,1.8,True)[:,0,:]*s+[X,Z];
            if len(p)>=3:out[k+('' if j==0 else '_%d'%j)]=np.round(p).astype(int).tolist()
    _ar=lambda k:cv2.contourArea(np.array(out[k],np.int32))
    if _ar('ars_1')<_ar('ars_2'):out['ars_1'],out['ars_2']=out['ars_2'],out['ars_1'] # Arsenalul rămâne ars_1
    allm=(mask&(rr==0)).astype(np.uint8);allm[:,int((-436-X)/s):]=0;allm=cv2.morphologyEx(allm,cv2.MORPH_CLOSE,np.ones((41,41),np.uint8));cs,_=cv2.findContours(allm,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(cs,key=cv2.contourArea);RU=(cv2.approxPolyDP(c,5,True)[:,0,:]*s+[X,Z]).round().astype(int).tolist()
    _c=np.array([-803.,-486.]);_r=np.hypot((G[:,0]-_c[0])/62,(G[:,1]-_c[1])/46);_t=np.clip((1.75-_r)/.75,0,1);_t=_t*_t*(3-2*_t);H=H*(1-_t)+6.45*_t*np.clip((G[:,1]+598)/40,0,1)
    ins=np.zeros((Hd,Wd),np.uint8);cv2.fillPoly(ins,[np.round((np.array(RU)-[X,Z])/s).astype(np.int32)],1);cv2.fillPoly(ins,[np.round((np.array([(-1700,280),(-1810,350),(-1994,425),(-2030,360),(-1995,225),(-1885,95),(-1790,15),(-1680,20)])-[X,Z])/s).astype(np.int32)],1);di=nd.distance_transform_edt(ins)
    gi=np.clip(np.round((G-[X,Z])/s).astype(int),0,[Wd-1,Hd-1]);fd=np.clip((di[gi[:,1],gi[:,0]]-4)/np.where((G[:,1]>560)|(G[:,0]<-1650),45,75),0,1);H=H*(fd*fd*(3-2*fd))
    print('cvartale',len(out),'contur',len(RU));print('Hmax',H.max())
    open('src/0707_uranusdate.js','w').write('// calculat de uranus.py din harta anului 1970, legată de OpenStreetMap; relieful vine din curbele de nivel ale planului din 1911\nconst UD='+json.dumps({'b':out,'s':st,'r':RU,'h':[X0,Z0,D_,NX,NZ,np.round(H,1).tolist()]},separators=(',',':'),ensure_ascii=False)+';\n')
    F,a=plt.subplots(figsize=(15,15));a.imshow(H.reshape(NZ,NX),extent=(X0,X0+NX*D_,Z0+NZ*D_,Z0),cmap='terrain',alpha=.5)
    for k,p in out.items():p=np.array(p+[p[0]]);a.fill(p[:,0],p[:,1],color='#ddd');a.plot(p[:,0],p[:,1],'k',lw=.8);a.text(p[:-1,0].mean(),p[:-1,1].mean(),k,fontsize=9)
    p=np.array(RU+[RU[0]]);a.plot(p[:,0],p[:,1],'b');a.set_xlim(-2100,-400);a.set_ylim(1300,-720);a.set_aspect('equal');F.tight_layout();F.savefig('hm/u.png',dpi=80)
