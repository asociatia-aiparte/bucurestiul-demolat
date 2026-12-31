/* ---------- Biserica Enei și strada ei, în 1976: demolată la 28-30 aprilie 1977, după cutremur ----------
   Biserica urmează fotografiile din 6 mai 1944 (Willy Pragher) și din aprilie 1977 (Radu Ștefănescu); dimensiunile sunt măsurate pe fotografie,
   după înălțimea oamenilor. Străzile și contururile vecinilor vin din OpenStreetMap; blocurile de după 1977 sunt scoase. */
const REGH=[[-212,-822],[-212,-1112],[228,-1112],[228,-880],[130,-858],[80,-852],[-95,-812]];
const EN_S=[['BD. N. BĂLCESCU',[[42,-1112],[53,-1083],[69,-1040],[86,-991],[101,-950],[117,-907],[130,-862]],22,3.6],['STR. BISERICA ENEI',[[43,-924],[43,-936],[37,-954],[27,-965],[-38,-993],[-60,-1003],[-102,-1021],[-138,-1036]],7,2.2],['STR. ACADEMIEI',[[-97,-816],[-102,-868],[-104,-890],[-106,-945],[-112,-982],[-130,-1022],[-140,-1040],[-178,-1076]],8,2.3],['STR. EDGAR QUINET',[[-211,-840],[-160,-855],[-103,-876],[-5,-910],[43,-926]],7,2.2]];
// arcadă oarbă brâncovenească: pilaștri rotunzi legați prin arce, panoul rămâne în spate
function arcOarbe(k,x0,x1,n,y0,ys,m='stAlb',r=.055){const w=(x1-x0)/n;for(let i=0;i<=n;i++)k.lathe(m,[[r*1.5,y0],[r*1.5,y0+.1],[r,y0+.14],[r,ys-.1],[r*1.6,ys-.04],[r*1.6,ys+.02]],x0+i*w,0,.02,7);for(let i=0;i<n;i++){const R=w/2;k.arc(m,x0+(i+.5)*w,ys,[[R-r,0],[R-r,.05],[R,.085],[R+r*.6,.05],[R+r*.6,0]].reverse(),0,Math.PI,12)}}
// brâu cu zimți: ciubuc, două rânduri de cărămizi în colț, ciubuc
function brauZimti(k,L,y,m='stAlb'){k.prof(m,[[0,0],[.1,.03],[.13,.09],[.06,.15],[0,.16]],-.03,L+.03,0,y);for(const h of [.2,.42]){const n=Math.max(1,Math.round(L/.21)),s=L/n;for(let i=0;i<n;i++)k.inst('zimtB',q=>q.tris(m,[-.1,0,.01, .0,0,.115, 0,.13,.115, -.1,0,.01, 0,.13,.115, -.1,.13,.01, 0,0,.115, .1,0,.01, .1,.13,.01, 0,0,.115, .1,.13,.01, 0,.13,.115, -.1,.13,.01, 0,.13,.115, .1,.13,.01]),(i+.5)*s,y+h,0,s/.2,1,1)}k.prof(m,[[0,0],[.06,.02],[.15,.08],[.17,.15],[.08,.24],[0,.25]],-.04,L+.04,0,y+.58)}
function bisEnei(){const a=.4,c=[-47,-1012.6],F=axS(c,a),m='stAlb',W=4.3,L1=17.6,H=6.35,R=W,cz=-L1; // z=0 fațada de vest, altarul spre -z
  // conturul: nava dreaptă și altarul în cinci laturi, aproape cât nava
  const ap=[];for(let i=0;i<=5;i++){const t=i*Math.PI/5;ap.push([Math.cos(t)*R,cz-Math.sin(t)*R])}
  const P=[[-W,0],[W,0],...ap];const fer=[2.2,6.1,10.4,13.2];
  P.forEach((A,i)=>{const B=P[(i+1)%P.length],k=F.face(A[0],A[1],B[0],B[1]),L=k.L;if(L<.3)return;const nav=L>10,vest=i===0,sud=nav&&A[0]>0,ops=[];
    if(vest)ops.push({c:L/2,w:1.5,y0:.35,ys:2.6,arch:1});
    if(nav)for(const f of fer)ops.push({c:sud?f:L-f,w:.55,y0:1.05,ys:2.75,arch:1});if(nav&&sud)ops.push({c:15.6,w:.8,y0:.2,ys:2.05});if(i===P.length-3-1+0||(!nav&&!vest&&i===4))ops.push({c:L/2,w:.55,y0:1.05,ys:2.75,arch:1});
    k.wall(m,0,L,-.6,H,0,ops,.7);k.box('soclu',0,L,-.6,.28,-.1,.1);
    for(const q of ops){if(q.w>1.2){k.box('lemnInchis',q.c-.75,q.c+.75,.35,3.4,-.45,-.36);for(const s of [-1,1]){k.box('lemn',q.c+s*.37-.3,q.c+s*.37+.3,.6,1.35,-.36,-.32);k.box('lemn',q.c+s*.37-.3,q.c+s*.37+.3,1.5,2.5,-.36,-.32)}k.box('piatra',q.c-1.02,q.c-.76,.3,2.6,-.1,.12);k.box('piatra',q.c+.76,q.c+1.02,.3,2.6,-.1,.12);k.arc('piatra',q.c,2.6,[[.76,-.1],[.76,.12],[1.02,.16],[1.02,-.1]].reverse(),0,Math.PI,18);k.box('piatra',q.c-1.3,q.c+1.3,-.1,.3,0,.9);k.box('piatra',q.c-1.55,q.c+1.55,-.3,.1,0,1.3);continue}
      if(q.w>.7){k.box('lemnInchis',q.c-.42,q.c+.42,.2,2.05,-.3,-.22);k.box('soclu',q.c-.7,q.c+.7,-.2,.18,0,.7);/* copertina mică de tablă, pe doi stâlpi */k.quad('tabla',[q.c-.85,2.22,1.05],[q.c+.85,2.22,1.05],[q.c+.85,2.62,0],[q.c-.85,2.62,0]);k.poly('tabla',[[q.c-.85,2.14],[q.c+.85,2.14],[q.c+.85,2.26],[q.c-.85,2.26]],1.0,1.06);for(const s of [-1,1])k.box('lemnInchis',q.c+s*.78-.05,q.c+s*.78+.05,-.1,2.2,.92,1.02);continue}
      winI(k,q.c,.55,1.05,2.75,-.38,{arch:1,m:'lemnInchis'});for(let y=1.25;y<3;y+=.24)k.box('fier',q.c-.27,q.c+.27,y-.009,y+.009,-.06,-.045);for(const x of [-.14,0,.14])k.box('fier',q.c+x-.009,q.c+x+.009,1.05,2.95,-.06,-.045)}
    const n=nav?15:vest?7:2;if(vest){arcOarbe(k,.1,L/2-1.35,2,.5,2.75);arcOarbe(k,L/2+1.35,L-.1,2,.5,2.75)}else arcOarbe(k,.08,L-.08,nav?15:1,.3,nav?2.95:2.75);
    brauZimti(k,L,3.72);arcOarbe(k,.08,L-.08,nav?15:vest?7:1,4.72,nav||vest?5.55:5.2);
    k.prof(m,[[0,0],[.08,.03],[.14,.12],[.3,.2],[.32,.3],[0,.34]],-.06,L+.06,0,H-.34);
    if(nav)for(const f of [4.2,11.6])k.box('camera',(sud?f:L-f)-.13,(sud?f:L-f)+.13,5.05,5.4,.0,.012);
    if(nav)for(const f of [.15,9.0,L-.12]){k.cyl('burlan',f,H/2-.1,.17,.055,H-.5,'y',8);for(let y=.8;y<H-.5;y+=1.6)k.box('burlan',f-.08,f+.08,y,y+.05,0,.23);k.box('burlan',f-.1,f+.1,H-.5,H-.24,.06,.28)}
    if(vest){/* icoana hramului deasupra ușii */k.box('camera',L/2-.5,L/2+.5,4.78,5.75,0,.02);k.box('pictata',L/2-.45,L/2+.45,4.82,5.7,.02,.05);frameBox(k,'piatra',L/2-.52,L/2+.52,4.76,5.78,0,.1,.1)}});
  // învelitoarea joasă de tablă, cu streașina lată; peste altar, fețele se strâng sub cruce
  const e=.85,y0=H-.12,yc=H+1.95,Ew=W+e,Re=R+e/Math.cos(Math.PI/10);F.quad('tabla',[Ew,y0,e],[Ew,y0,cz],[0,yc,cz],[0,yc,-W*.95]);F.quad('tabla',[-Ew,y0,cz],[-Ew,y0,e],[0,yc,-W*.95],[0,yc,cz]);F.quad('tabla',[-Ew,y0,e],[Ew,y0,e],[0,yc,-W*.95],[0,yc,-W*.95]);
  for(let i=0;i<5;i++){const t=i*Math.PI/5,u=(i+1)*Math.PI/5;F.quad('tabla',[Math.cos(t)*Re,y0,cz-Math.sin(t)*Re],[Math.cos(u)*Re,y0,cz-Math.sin(u)*Re],[0,yc,cz],[0,yc,cz])}
  {const S=[[-Ew,e],[Ew,e],[Ew,cz]];for(let i=1;i<5;i++)S.push([Math.cos(i*Math.PI/5)*Re,cz-Math.sin(i*Math.PI/5)*Re]);S.push([-Ew,cz]);const I=[[-W,0],[W,0],[W,cz]];for(let i=1;i<5;i++)I.push([Math.cos(i*Math.PI/5)*R,cz-Math.sin(i*Math.PI/5)*R]);I.push([-W,cz]);S.forEach((p,i)=>{const j=(i+1)%S.length;F.quad('lemnStr',[p[0],y0-.03,p[1]],[S[j][0],y0-.03,S[j][1]],[I[j][0],y0-.03,I[j][1]],[I[i][0],y0-.03,I[i][1]]);const f=F.face(p[0],p[1],S[j][0],S[j][1]);f.box('zinc',0,f.L,y0-.07,y0+.05,-.05,.03);f.cyl('burlan',f.L/2,y0-.02,.08,.07,f.L,'x',7)});
   for(const [A,B] of [[[Ew,y0,e],[0,yc,-W*.95]],[[-Ew,y0,e],[0,yc,-W*.95]],[[0,yc,-W*.95],[0,yc,cz]],...[1,2,3,4].map(i=>[[Math.cos(i*Math.PI/5)*Re,y0,cz-Math.sin(i*Math.PI/5)*Re],[0,yc,cz]])])F.tube('zinc',[A,[(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2],B],.035,1,5)}
  F.blob('alama',0,yc+.28,cz,.2,.2,.2,0,2);cruce(F,0,yc+.4,cz,1.7,'fier');
  // turla: baza pătrată albă, cu cornișă de tablă, tambur în opt laturi cu ferestre înalte și arhivolte duble
  const tz=-8.6,b=2.65,yb=H+2.35;F.box(m,-b,b,H-.2,yb,tz-b,tz+b);for(const f of [F.face(-b,tz+b,b,tz+b),F.face(b,tz+b,b,tz-b),F.face(b,tz-b,-b,tz-b),F.face(-b,tz-b,-b,tz+b)])f.prof(m,[[0,0],[.08,.04],[.22,.16],[.24,.26],[0,.3]],-.24,2*b+.24,0,yb-.3);
  F.lathe('tabla',[[(b+.35)*1.414,yb],[1.9,yb+.62]],0,0,tz,4,Math.PI/4);{const T=F.sub(0,yb,tz);for(const s of [0,1,2,3]){const q=[[1,1],[1,-1],[-1,-1],[-1,1]],A=q[s],B=q[(s+1)%4],E=b+.32;T.quad('tabla',[A[0]*E,0,A[1]*E],[B[0]*E,0,B[1]*E],[B[0]*1.35,.6,B[1]*1.35],[A[0]*1.35,.6,A[1]*1.35])}
   T.lathe(m,[[2.35,.1],[2.35,.42],[2.22,.5],[2.22,.72],[2.08,.8],[2.08,.95]],0,0,0,8);}
  turlaN(F,0,tz,1.85,yb+.85,3.45,'br',m);
  REPERE.push({t:'Biserica Enei, 1720-1724',c:0,p:[...F.map(0,yb+7.5,tz)]});uocK(F,-W-1.5,W+1.5,cz-R-1.5,1.5);return F}
function enei(){const s0=seed;seed=1977;const W=world('foto');W.slab('trotuar',REGH,-.3,.13);
  const banda=(P,w,m,dy)=>{const n=Math.max(1,Math.ceil(lun(P)/5)),pos=[];let a=null;for(let i=0;i<=n;i++){const e=pe(P,Math.min(.99999,i/n)),q=[-w/2,w/2].map(o=>[e.p[0]-e.u[1]*o,dy,e.p[1]+e.u[0]*o]);if(a)pos.push(...a[0],...a[1],...q[1],...a[0],...q[1],...q[0]);a=q}W.tris(m,pos);for(let i=0;i<P.length;i++)W.lathe(m,[[w/2,dy-.002],[0,dy]],P[i][0],0,P[i][1],14)};
  for(const [,P,w] of EN_S)banda(P,w+.5,'bordura',.145);EN_S.forEach(([n,P,w],i)=>banda(P,w,i===1?'piatraP':'asfalt',.158+.002*i));
  for(const o of [-5.6,0,5.6])for(let s=4;s<lun(EN_S[0][1])-4;s+=o?6:3.2){const e=pe(EN_S[0][1],s/lun(EN_S[0][1])),k=new K((X,Y,Z)=>[e.p[0]+e.u[0]*X-e.u[1]*(Z+o),Y,e.p[1]+e.u[1]*X+e.u[0]*(Z+o)],'foto');k.quad('marcaj',[0,.166,.07],[o?2.6:3.2,.166,.07],[o?2.6:3.2,.166,-.07],[0,.166,-.07])}
  // curtea bisericii: pământ bătut și câțiva pomi
  {const p=[[-64,-1011.5],[-29,-996.5],[-6,-988],[-3,-1008],[8,-1016],[0,-1030],[-8,-1050],[-12,-1066],[-50,-1058],[-62,-1056],[-78,-1022]];W.slab('curte',p,-.05,.16);
   W.slab('curte',[[-58,-966],[-64,-949],[-52,-926],[-34,-921],[15,-937],[30,-934],[31,-954],[24,-960],[-38,-986.5],[-58,-995]],-.05,.16);
   // gardul Institutului spre strada Biserica Enei și căsuțele din spatele bisericii, ca în fotografia demolării
   for(const [a,b] of [[[-24,-980.5],[-8,-973.6]],[[-1,-970.6],[24,-960]]]){const L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L];gardU(new K((X,Y,Z)=>[a[0]+u[0]*X-u[1]*Z,Y+.14,a[1]+u[1]*X+u[0]*Z],'context'),L,0)}
   for(const [x,z,t,w,d,T] of [[-34,-1040,.4,11,8,0],[-52,-1047,.42,9,8,0],[-19,-1051,-1.2,9,7,0]]){const k=new K((X,Y,Z)=>[x+Math.cos(t)*X-Math.sin(t)*Z,Y+.14,z+Math.sin(t)*X+Math.cos(t)*Z],'context');casaU(k,w,d,T,{});uocK(k,0,w,-d,.3)}}
  const F=bisEnei();
  // vecinii: [contur, niveluri, înălțime, culoare, opțiuni]
  const V=[[[[-92,-871],[-51,-886],[4,-907],[43,-919],[80,-930],[96,-899],[80,-867],[20,-878],[-43,-852],[-90,-838]],3,17,'casa2',{t:'Universitatea',sp:3.6,w:1.5,wh:2.8,orn:1}],
   [[[-66,-907],[-63,-899],[20,-927],[14,-937],[-35,-920]],3,15.5,'casa1',{t:'Institutul de Arhitectură „Ion Mincu”',sp:3.4,w:1.4,wh:2.6,orn:1,r:'olane'}],
   [[[-83,-915],[-107,-982],[-77,-993],[-70,-978],[-86,-971],[-68,-917]],4,18,'casa3',{sp:3.2,w:1.5,flat:1}],
   [[[-124,-959],[-114,-961],[-121,-982],[-134,-1007],[-157,-991],[-159,-974],[-136,-980],[-133,-961]],6,21,'casa4',{t:'Hotel Muntenia',shop:1,sp:3.1}],
   [[[-148,-1068],[-102,-1080],[-95,-1054],[-97,-1034],[-124,-1046]],9,31,'casa3',{t:'Hotel Union',shop:1,sp:3,flat:1}],
   [[[-79,-1054],[-90,-1030],[-81,-1027],[-69,-1050],[-60,-1060]],6,20,'casa2',{shop:1,sp:3}],
   [[[-99,-1081],[-54,-1092],[-56,-1076],[-68,-1062],[-94,-1056]],5,18,'casa5',{sp:3}],
   [[[1,-1090],[8,-1075],[-8,-1069],[-2,-1048],[16,-1036],[30,-1029],[41,-1033],[17,-1094]],7,24,'casa1',{shop:1,sp:3,flat:1}],
   [[[16,-1096],[11,-1108],[-20,-1100],[-15,-1087]],8,28,'casa3',{shop:1,flat:1}],
   [[[-179,-922],[-211,-919],[-211,-938],[-183,-938]],9,30,'casa3',{flat:1,sp:3}],[[[-176,-916],[-172,-900],[-117,-908],[-117,-929],[-138,-932]],2,13,'casa1',{t:'Teatrul Giulești, sala Majestic (azi Odeon)',orn:1,sp:3.6}],
   [[[-117,-954],[-118,-938],[-141,-932],[-146,-948]],3,12,'casa5',{shop:1}],[[[-143,-932],[-179,-921],[-181,-930],[-151,-939]],4,15,'casa2',{}],[[[-162,-973],[-166,-994],[-211,-983],[-211,-962]],6,21,'casa4',{sp:3}],
   [[[-205,-999],[-165,-1010],[-162,-1003],[-205,-990]],4,15,'casa1',{}],[[[-163,-1047],[-148,-1028],[-179,-1024],[-181,-1042]],4,15,'casa6',{shop:1}],[[[-158,-1095],[-132,-1101],[-128,-1084],[-155,-1077],[-177,-1088]],6,21,'casa2',{shop:1}],
   [[[-150,-868],[-112,-882],[-112,-896],[-150,-890]],5,18,'casa3',{shop:1}],[[[-160,-843],[-112,-858],[-108,-830],[-150,-822]],6,22,'casa1',{shop:1,flat:1}],[[[-205,-832],[-168,-842],[-160,-822],[-205,-823]],5,18,'casa2',{shop:1}]];
  const AL=V.map(q=>q[0]);for(const [p,fl,h,m,o] of V){casaO(p,{h,fl,m,sp:o.sp||2.9,w:o.w||1.2,wh:o.wh,orn:o.orn||0,shop:o.shop||0,r:o.r||'tabla',flat:o.flat,c:'releveu'},AL);const c=[p.reduce((s,a)=>s+a[0],0)/p.length,p.reduce((s,a)=>s+a[1],0)/p.length];if(o.t)REPERE.push({t:o.t,c:4,p:[c[0],h+4,c[1]]});const X=p.map(a=>a[0]),Z=p.map(a=>a[1]);UOC.push([c[0],c[1],[[Math.min(...X),Math.max(...Z)],[Math.max(...X),Math.max(...Z)],[Math.min(...X),Math.min(...Z)],[Math.max(...X),Math.min(...Z)]]])}
  // Blocul Dunărea: bloc interbelic de colț, prăbușit parțial la 4 martie 1977
  {const p=[[1,-1006],[9,-987],[40,-999],[46,-1004],[47,-1011],[43,-1022],[12,-1012]];blocB(p,{h:36,fl:11,m:'casa1',balc:.35});REPERE.push({t:'Blocul Dunărea, prăbușit la cutremurul din 1977',c:0,p:[25,41,-1004]});UOC.push([25,-1004,[[1,-987],[47,-987],[1,-1022],[47,-1022]]])}
  // biserica Sf. Nicolae din strada Academiei
  bisSimpla('Biserica Sf. Nicolae, strada Academiei (există)',[-111,-998.5],-.36,{W:3.9,L:17,H:6.6,m:'stAlb',ac:'olane',t:[[0,-7,1.7,4.4,1.6,'br','stAlb']]});
  // Hotelul Intercontinental, plan în trei lobi concavi, 1970; Teatrul Național, cu fațada de dinainte de 1983
  {const c=[141,-1024],p=[];for(let i=0;i<3;i++){const t=-.35+i*2.0944,u=[Math.cos(t),Math.sin(t)],n=[-u[1],u[0]];for(const s of [-1,1])p.push([c[0]+u[0]*29+n[0]*s*7.4,c[1]+u[1]*29+n[1]*s*7.4]);const v=[Math.cos(t+1.0472),Math.sin(t+1.0472)],w=[-v[1],v[0]];for(const s of [-1,0,1])p.push([c[0]+v[0]*(s?13.2:11.2)+w[0]*s*6.2,c[1]+v[1]*(s?13.2:11.2)+w[1]*s*6.2])}blocB(p,{h:77,fl:22,m:'stAlb',balc:.9});REPERE.push({t:'Hotelul Intercontinental, 1970 (există)',c:4,p:[c[0],82,c[1]]});UOC.push([...c,[[112,-996],[170,-996],[112,-1052],[170,-1052]]])}
  {const p=[[222,-1028],[204,-1018],[185,-1003],[193,-972],[206,-946],[222,-948]];casaO(p,{h:24,fl:4,m:'stAlb',sp:5,w:2.6,wh:3.6,orn:0,flat:1,c:'releveu'},[p]);REPERE.push({t:'Teatrul Național (există, mult schimbat)',c:4,p:[204,30,-985]});UOC.push([204,-985,[[185,-946],[222,-946],[185,-1028],[222,-1028]]])}
  // pomi, oameni, mașini, stâlpi
  const L_=(P,s,o)=>{const e=pe(P,Math.max(.0001,Math.min(.9999,s/lun(P))));return[[e.p[0]-e.u[1]*o,e.p[1]+e.u[0]*o],e]};
  for(const [x,z,s] of [[-20,-1000,1],[-13,-1008,.9],[-66,-1020,1.05],[-60,-1036,.9],[-42,-1032,1.1],[-20,-1026,.85],[-20,-945,1.1],[2,-948,.95],[-45,-960,1.05],[-30,-972,.9]]){treeP('platan',733,'foios');new K((X,Y,Z)=>[x+X,Y,z+Z],'context').inst('platan',()=>{},0,.1,0,s,s*1.15,s)}
  const liberP=p=>!UOC.some(r=>Math.abs(r[0]-p[0])<60&&Math.abs(r[1]-p[1])<60&&inP(p[0],p[1],[r[2][0],r[2][1],r[2][3],r[2][2]]));
  for(const o of [-14.2,14.2])for(let s=10;s<lun(EN_S[0][1])-6;s+=11){const [p]=L_(EN_S[0][1],s,o);if(!liberP(p)||EN_S.slice(1).some(q=>{for(let t=0;t<=1;t+=.02){const e=pe(q[1],Math.min(.999,t));if(Math.hypot(e.p[0]-p[0],e.p[1]-p[1])<q[2]/2+2)return true}return false}))continue;const n='pom'+Math.floor(rnd()*3);treeP(n,101+n.charCodeAt(3)*37,'foios');const s1=.7+rnd()*.2;new K((X,Y,Z)=>[p[0]+X,Y,p[1]+Z],'context').inst(n,()=>{},0,.1,0,s1,s1,s1)}
  EN_S.forEach(([n,P,w,h],i)=>{const L=lun(P);for(let s=14;s<L-10;s+=i?26+rnd()*30:9+rnd()*14){const d=rnd()<.5?1:-1,[p,e]=L_(P,s,d*(i?w/2-1.05:2.2+rnd()*6.5)),c=['dac1','dac2','dac3','dac4','dac5'][Math.floor(rnd()*5)];atH(p,e.a+(d>0?0:Math.PI)+Math.PI,'context',.03).inst('dacia_'+c,q=>daciaG(q,c,0),0,.12,0)}
   for(let s=8;s<L-5;s+=i?9+rnd()*14:5+rnd()*8){const d=rnd()<.5?1:-1,[p,e]=L_(P,s,d*(w/2+.9+rnd()*1.2));if(!liberP(p))continue;const v=Math.floor(rnd()*OMV.length),z=(OMV[v].s||1)*(OMV[v].f?.95:1.02);atH(p,-(e.a+(rnd()<.5?0:Math.PI))+Math.PI/2,'context',.14).inst('omS'+v,q=>omG(q,v),0,0,0,z,z,z)}
   let g=0;for(let s=8;s<L-4;s+=i?28:32){const d=g++%2?1:-1,[p,e]=L_(P,s,d*(w/2+.55));if(Math.hypot(p[0]+44,p[1]+990)<17)continue;stalpU(p,Math.atan2(-e.u[0]*d,e.u[1]*d),.13)}for(let j=0;j<(i?1:2);j++){const [p,e]=L_(P,L*(i?.45:.3+j*.4),0);numeU(n,p,e.u,h)}});
  seed=s0}
