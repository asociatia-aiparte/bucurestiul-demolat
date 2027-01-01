/* ---------- Două sinagogi din jurul străzii Mămulari, după desenele de fațadă din arhiva Primăriei (publicate de S. Geissbühler, 2010) ----------
   Sunt modelate numai fațadele desenate; laturile, spatele și culorile sunt deduse. Locul: planul din 1927, pe străzile din 1984. */
const SIN_K=(p,a)=>new K((x,y,z)=>[p[0]+Math.cos(a)*x-Math.sin(a)*z,y,p[1]+Math.sin(a)*x+Math.cos(a)*z],'foto');
const sinUsa=(k,c,w,y0,ys,z=-.22)=>{k.box('lemnInchis',c-w/2,c+w/2,y0,ys,z-.08,z);for(const s of [-1,1]){const x=c+s*w/4;for(const [a,b] of [[.12,.34],[.38,.68],[.72,.96]])frameBox(k,'lemn',x-w/4+.09,x+w/4-.09,y0+(ys-y0)*a,y0+(ys-y0)*b,z,z+.05,.06)}k.box('lemn',c-.04,c+.04,y0,ys,z,z+.07)};
const sinCorn=(k,a,b,y,d=.4)=>k.prof('ornament',[[0,0],[d*.2,.04],[d*.3,.18],[d*.75,.3],[d,.4],[d,.5],[0,.56]],a,b,0,y);
const sinStea=(k,c,y,r,z,w=.045)=>{for(const f of [1,-1]){const P=[0,1,2,3].map(i=>{const q=f*Math.PI/2+i*Math.PI*2/3;return[c+Math.cos(q)*r,y+Math.sin(q)*r,z]});k.tube('fier',P,w,3,5)}};
function fraterna(){const A=-.658,W=15.2,D=14.6,F=SIN_K([532.2,-77.3],A),m='stAlb',g='ornament',H=7.55,X=[1.34,4.53,7.66,10.8,13.9];
  // fereastra maură: două rânduri de arcade gemene, panou la mijloc, evantai de bolțari deasupra
  const fer=(k,c)=>{const w=1.5,h=w/2;k.box('geamOp',c-h,c+h,1.1,5.0,-.3,-.26);k.arc('geamOp',c,5.0,[[0,-.28],[h,-.28]].reverse(),0,Math.PI,16);k.box(g,c-.07,c+.07,1.1,5.3,-.26,-.12);k.box(g,c-h,c+h,3.15,3.55,-.26,-.1);for(const s of [-1,1])k.cyl('stAlb',c+s*.36,3.35,-.1,.12,.03,'z',12);k.box(g,c-h,c+h,1.1,1.45,-.26,-.1);
    for(const s of [-1,1])for(const y of [2.72,4.78]){k.arc(g,c+s*.37,y,[[.28,-.26],[.28,-.12],[.38,-.12],[.38,-.26]].reverse(),0,Math.PI,10);k.box(g,c+s*.37+s*.28-.0,c+s*.37+s*.28+.06*s,y-1.2,y,-.26,-.12)}
    k.cyl('geamOp',c,5.42,-.24,.17,.03,'z',14);
    for(let i=0;i<9;i++){const a=(i+.5)*Math.PI/9,d=Math.PI/9*.42,r0=h+.04,r1=h+.42,z=.1,q=(r,t)=>[c+Math.cos(t)*r,5.0+Math.sin(t)*r];k.poly(i%2?'stAlb':'caramida',[q(r0,a-d),q(r1,a-d),q(r1+.08,a),q(r1,a+d),q(r0,a+d)],0,z)}
    for(const s of [-1,1]){k.box(g,c+s*(h+.14)-.1,c+s*(h+.14)+.1,1.1,4.8,0,.09);k.box(g,c+s*(h+.16)-.17,c+s*(h+.16)+.17,4.8,5.0,0,.15)}k.prof(g,[[0,0],[.1,.03],[.18,.12],[.18,.17],[0,.22]],c-h-.35,c+h+.35,0,.88)};
  const fata=(k,l,xs)=>{const o=xs.map(c=>({c,w:1.5,y0:1.1,ys:5.0,arch:1}));k.wall(m,0,l,0,H,0,o,.4);for(const c of xs)fer(k,c);
    // dungile orizontale ale tencuielii
    for(let y=1.15;y<6.2;y+=.42){let x=0;for(const c of [...xs,99]){const e=Math.min(l,c-1.06);if(e-x>.05)k.box('caramida',x,e,y,y+.17,0,.025);x=c+1.06}}
    k.box('soclu',0,l,0,.75,-.1,.12);k.prof('soclu',[[.12,0],[.1,.06],[0,.12]],0,l,0,.75);
    // friza de arcuțe, cornișa și aticul ajurat pe două rânduri
    const n=Math.round((l-.9)/.52),p=(l-.9)/n;for(let i=0;i<n;i++){const c=.45+(i+.5)*p;k.arc(g,c,6.55,[[p*.34,0],[p*.34,.12],[p*.5,.12],[p*.5,0]].reverse(),0,Math.PI,8);k.box(g,c-p/2-.05,c-p/2+.05,6.3,6.55,0,.14)}k.box(g,.3,l-.3,6.8,6.95,0,.14);sinCorn(k,-.1,l+.1,7.1,.5);
    k.box(m,0,l,7.66,7.95,-.3,.06);for(const y of [8.68,9.55])k.box(g,0,l,y,y+.14,-.28,.08);const q=Math.round(l/.42),w=l/q;for(let i=0;i<q;i++)for(const [a,b] of [[7.95,8.68],[8.82,9.55]])k.inst('atFr'+(a>8?1:0),t=>{t.box('ornament',-.07,.07,0,b-a,-.18,-.02);t.box('ornament',-.21,.21,b-a-.14,b-a,-.16,-.04)},(i+.5)*w,a,0);
    for(const x of [0,l])k.box(m,x?l-.4:0,x?l:.4,7.66,9.9,-.36,.12)},
   fin=(x,z,y,s=1)=>{const T=F.sub(x,y,z);T.box(g,-.3*s,.3*s,0,.16,-.3*s,.3*s);T.lathe(g,[[.24,.16],[.26,.4],[.14,.62],[.2,.78],[.1,1.0],[.03,1.35],[0,1.4]].map(([r,h])=>[r*s,h*s]),0,0,0,10)};
  fata(F.face(0,0,W,0),W,X);
  const lat=F.face(0,-D,0,0),L=lat.L;{const xs=[1.6,5.0,L-1.7];fata(lat,L,xs);/* intrarea prin curte: dedusă */const c=8.9;lat.box(m,c-1.5,c+1.5,0,4.9,0,.5);lat.box(g,c-1.65,c+1.65,4.9,5.15,0,.68);sinUsa(lat,c,1.7,.3,3.3,.52);lat.arc('geamOp',c,3.35,[[0,.52],[.85,.52]].reverse(),0,Math.PI,14);lat.arc(g,c,3.35,[[.87,.5],[.87,.62],[1.12,.62],[1.12,.5]].reverse(),0,Math.PI,16);for(const s of [-1,1])lat.box(g,c+s*1.0-.12,c+s*1.0+.12,.3,3.35,.5,.62);sinStea(lat,c,4.62,.2,.55,.025);for(let i=0;i<2;i++)lat.box('soclu',c-1.3-i*.3,c+1.3+i*.3,0,.3-i*.15,.5,1.0+i*.35)}
  // turnulețul mai înalt care se vede în desen în stânga fațadei
  {const T=F.sub(-.05,9.6,-5.7);T.box(m,-.5,.5,0,.7,-.5,.5);T.box(g,-.6,.6,.7,.85,-.6,.6);T.lathe('tablaN',[[.5,.85],[.5,1.1],[.3,1.5],[.12,1.7],[.16,1.9],[.03,2.2],[0,2.5]],0,0,0,12)}
  F.face(W,0,W,-D).wall(m,0,D,0,9.6,0,[],.4);F.face(W,-D,0,-D).wall(m,0,W,0,9.6,0,[],.4);
  F.quad('tabla',[.3,7.9,-.3],[W-.3,7.9,-.3],[W-.3,8.7,-D/2],[.3,8.7,-D/2]);F.quad('tabla',[.3,8.7,-D/2],[W-.3,8.7,-D/2],[W-.3,7.9,-D+.3],[.3,7.9,-D+.3]);
  for(const [x,z] of [[.2,-.2],[W-.2,-.2],[.2,-D+.2]])fin(x,z,9.9);
  // gardul cu poartă și două felinare, în stânga, ca în desen
  {const k=F.face(-4.6,0,0,0),a=1.0,b=3.3;for(const [p,q] of [[0,a],[b,4.5]]){k.box('soclu',p,q,0,.45,-.14,.14);for(let x=p+.1;x<q;x+=.14)k.box('fier',x-.011,x+.011,.45,1.7,-.011,.011);for(const y of [.6,1.5])k.box('fier',p,q,y,y+.04,-.018,.018)}for(const x of [a,b]){k.box(m,x-.2,x+.2,0,2.0,-.2,.2);k.box(g,x-.26,x+.26,2.0,2.12,-.26,.26);k.box('fier',x-.02,x+.02,2.12,2.4,-.02,.02);k.lathe('geam',[[.08,2.4],[.16,2.75]],x,0,0,4);k.lathe('fier',[[.2,2.75],[.05,2.9],[0,3.0]],x,0,0,4)}for(let x=a+.3;x<b-.2;x+=.14)k.box('fier',x-.011,x+.011,.12,1.75,-.011,.011);for(const y of [.25,1.0,1.65])k.box('fier',a+.2,b-.2,y,y+.045,-.02,.02);F.quad('dale',[-3.5,.03,-9.5],[-3.5,.03,0],[-1.4,.03,0],[-1.4,.03,-9.5])}
  const c=F.map(W/2,0,-7);REPERE.push({t:'Templul Fraterna',c:0,p:[c[0],16,c[2]]});UOC.push([c[0],c[2],[[-4.6,0],[W,0],[-4.6,-D],[W,-D]].map(([x,z])=>{const q=F.map(x,0,z);return[q[0],q[2]]})])}
function orChudos(){const A=Math.atan2(.65,-.76),W=13.6,D=12.6,F=SIN_K([513.4,-102.4],A),m='stAlb',g='ornament',t=3.35,HT=11.9,HB=11.0,k=F.face(0,0,W,0),C=W/2;
  const fd=(k,c,w,a,b,z=-.24)=>{winI(k,c,w,a,b,z,{m:'lemnInchis'});frameBox(k,g,c-w/2-.15,c+w/2+.15,a-.15,b+.15,0,.07,.15);k.prof(g,[[0,0],[.1,.03],[.18,.1],[.18,.15],[0,.2]],c-w/2-.25,c+w/2+.25,0,a-.34);k.poly(g,[[c-.12,b],[c+.12,b],[c+.18,b+.42],[c-.18,b+.42]],0,.14)},
   ron=(k,c,y,r)=>{k.cyl('geamOp',c,y,.0,r,.04,'z',28);k.arc(g,c,y,[[r,0],[r,.12],[r+.2,.12],[r+.2,0]].reverse(),0,Math.PI*2,32)};
  // parterul: trei uși, două ferestre, asize orizontale
  const U=[[t/2,1.6,3.4],[C,1.75,3.25],[W-t/2,1.6,3.4]],fj=[C-2.25,C+2.25],oj=[...U.map(([c,w,ys])=>({c,w,y0:.45,ys})),...fj.map(c=>({c,w:1.2,y0:2.25,ys:4.6}))],os=[{c:t/2,w:1.2,y0:8.0,ys:10.3},{c:W-t/2,w:1.2,y0:8.0,ys:10.3},...fj.map(c=>({c,w:1.05,y0:7.8,ys:10.1})),{c:C,w:2.3,y0:7.7,ys:10.2,arch:1}];
  k.wall(m,0,W,0,HB,0,[...oj,...os],.45);for(let y=1.25;y<7;y+=.48){let x=0;const ob=[...oj.filter(o=>o.y0<y+.05&&o.ys+.5>y).map(o=>[o.c-o.w/2-.35,o.c+o.w/2+.35]),...(y>4.7&&y<7?[[t/2-1.0,t/2+1.0],[W-t/2-1.0,W-t/2+1.0]]:[]),...(y<6.4?[[C-1.35,C+1.35]]:[])].sort((a,b)=>a[0]-b[0]);for(const [a,b] of [...ob,[W,W]]){if(a-x>.05)k.box('ornament',x,a,y,y+.05,0,.03);x=Math.max(x,b)}}
  k.box('soclu',0,W,0,.9,-.1,.1);k.prof('soclu',[[.1,0],[.08,.06],[0,.12]],0,W,0,.9);
  for(const o of oj.slice(3))fd(k,o.c,o.w,o.y0,o.ys);for(const o of os.slice(0,4))fd(k,o.c,o.w,o.y0,o.ys);
  for(const [c,w,ys] of U){const mij=c===C;k.box('piatra',c-w/2-.2,c+w/2+.2,0,.45,-.3,.5);k.box('piatra',c-w/2-.4,c+w/2+.4,0,.22,.5,.85);sinUsa(k,c,w,.45,ys);for(const s of [-1,1]){const x=c+s*(w/2+.24);k.box(m,x-.2,x+.2,.45,ys+.1,0,.2);k.box(g,x-.25,x+.25,ys-.1,ys+.1,0,.26)}k.box(g,c-w/2-.5,c+w/2+.5,ys+.1,ys+.42,0,.24);sinCorn(k,c-w/2-.62,c+w/2+.62,ys+.42,.42);
    if(mij){k.box(m,c-.95,c+.95,ys+.98,ys+1.75,0,.16);k.box('lemnInchis',c-.8,c+.8,ys+1.1,ys+1.62,.16,.19);k.box(g,c-1.05,c+1.05,ys+1.75,ys+1.9,0,.24)}else{k.poly(g,[[c-w/2-.5,ys+.95],[c+w/2+.5,ys+.95],[c,ys+1.42]],0,.2);ron(k,c,6.0,.68)}}
  // brâul dintre etaje
  k.prof(g,[[0,0],[.1,.03],[.14,.12],[.26,.2],[.26,.3],[0,.36]],0,W,0,7.05);
  // fereastra mare din mijloc, cu fronton arcuit pe pilaștri
  winI(k,C,2.3,7.7,10.2,-.26,{arch:1,m:'lemnInchis'});for(const s of [-1,1]){const x=C+s*1.4;k.box(m,x-.17,x+.17,7.45,11.45,0,.2);k.box(g,x-.23,x+.23,11.2,11.45,0,.28)}k.arc(g,C,10.2,[[1.17,0],[1.17,.1],[1.36,.1],[1.36,0]].reverse(),0,Math.PI,20);k.box(g,C-1.7,C+1.7,11.45,11.62,0,.3);k.prof(g,[[0,0],[.16,.04],[.3,.16],[.3,.24],[0,.3]],C-1.8,C+1.8,0,11.62);
  // turnurile scunde de la colțuri, cu cornișă și glob
  for(const s of [0,1]){const x0=s?W-t:0,x1=x0+t,T=F.sub((x0+x1)/2,0,-t/2);for(const [f,l] of [[F.face(x0,.12,x1,.12),t],[s?F.face(W,.12,W,-t):F.face(0,-t,0,.12),t+.12],[s?F.face(x0,-t,x0,.12):F.face(x1,.12,x1,-t),t+.12],[F.face(x1,-t,x0,-t),t]]){f.wall(m,0,l,HB-.1,HT,0,[],.3);f.box(g,-.0,l,HB-.05,HB+.1,0,.1);sinCorn(f,-.02,l+.02,HT-.3,.5)}
    for(const e of [.0,t-.5])k.box(m,x0+e,x0+e+.5,7.41,HB,0,.12);
    T.box('tablaN',-t/2-.35,t/2+.35,HT+.2,HT+.3,-t/2-.35,t/2+.45);T.lathe(g,[[1.25,HT+.3],[1.15,HT+.55],[.75,HT+.75],[.55,HT+.9],[.5,HT+1.0]],0,0,0,20);const y=HT+1.72,r=.85;T.lathe('tablaN',Array.from({length:14},(_,i)=>{const a=-1.05+i/13*(Math.PI/2+1.05);return[Math.cos(a)*r+.001,y+Math.sin(a)*r]}),0,0,0,28);for(let i=0;i<8;i++){const a=i*Math.PI/4;T.tube('zincL',Array.from({length:9},(_,j)=>{const b=-.9+j/8*(Math.PI/2+.9);return[Math.sin(a)*Math.cos(b)*(r+.02),y+Math.sin(b)*(r+.02),Math.cos(a)*Math.cos(b)*(r+.02)]}),.025,8,4)}T.lathe('fier',[[.1,y+r-.03],[.06,y+r+.2],[.03,y+r+.5]],0,0,0,8);sinStea(T,0,y+r+.78,.34,0,.04)}
  // frontonul înalt: roza cu steaua, sfeșnicele, umerii cu urne, edicula și coroana
  const a=t+.05,b=W-t-.05,Y=15.6;k.box(m,a,b,HB-.1,Y,-.5,0);k.box(g,a-.1,b+.1,Y,Y+.22,-.6,.14);k.box(g,a,b,12.25,12.35,0,.06);ron(k,C,13.75,1.05);sinStea(k,C,13.75,.95,.07,.05);for(let i=0;i<6;i++){const q=i*Math.PI/3;k.tube('fier',[[C,13.75,.06],[C+Math.cos(q)*1.0,13.75+Math.sin(q)*1.0,.06]],.02,2,4)}
  for(const s of [-1,1]){const x=C+s*2.15;k.box(g,x-.05,x+.05,12.9,14.5,0,.08);k.box(g,x-.3,x+.3,12.8,12.92,0,.1);for(const r of [.2,.4,.6])k.arc(g,x,14.3,[[r-.035,0],[r-.035,.07],[r+.035,.07],[r+.035,0]].reverse(),Math.PI,Math.PI*2,14);k.box(g,x-.66,x+.66,14.3,14.37,0,.08);
    const e=C+s*(C-a-.05);k.box(m,e-.36,e+.36,12.6,Y+.1,-.56,.18);k.box(g,e-.44,e+.44,Y+.0,Y+.28,-.64,.26);for(const d of [-.18,0,.18])k.box(g,e+d-.04,e+d+.04,12.9,15.3,.18,.22);k.lathe(g,[[.22,Y+.28],[.12,Y+.42],[.3,Y+.75],[.3,Y+.95],[.16,Y+1.15],[.07,Y+1.35],[.1,Y+1.48],[0,Y+1.62]],e,0,-.2,14);
    k.arc(g,C+s*1.55,Y+.22,[[.0,-.4],[.95,-.4],[.95,.05],[0,.05]].reverse(),s>0?0:Math.PI/2,s>0?Math.PI/2:Math.PI,12)}
  k.box(m,C-1.55,C+1.55,14.95,17.3,-.5,.2);k.box(g,C-1.75,C+1.75,17.3,17.55,-.6,.34);k.box('geamOp',C-.75,C+.75,15.5,16.1,.2,.22);k.arc('geamOp',C,16.1,[[0,.21],[.75,.21]].reverse(),0,Math.PI,16);k.arc(g,C,16.1,[[.77,.2],[.77,.32],[1.0,.32],[1.0,.2]].reverse(),0,Math.PI,18);for(const s of [-1,1])k.box(g,C+s*.88-.11,C+s*.88+.11,15.4,16.1,.2,.32);
  k.box(m,C-.8,C+.8,17.55,17.85,-.4,.14);for(const s of [-1,1]){k.box(g,C+s*.3-.28,C+s*.3+.28,17.85,18.75,-.25,.02);k.arc(g,C+s*.3,18.75,[[0,-.25],[.28,-.25],[.28,.02],[0,.02]].reverse(),0,Math.PI,12);for(let i=0;i<5;i++)k.box('ornament',C+s*.3-.18,C+s*.3+.18,17.98+i*.15,18.02+i*.15,.02,.04)}
  // laturile și acoperișul, deduse
  for(const s of [0,1]){const f=s?F.face(W,-t,W,-D):F.face(0,-D,0,-t),l=f.L,xs=[l/6,l/2,l*5/6],o=xs.flatMap(c=>[{c,w:1.2,y0:2.25,ys:4.6},{c,w:1.2,y0:7.7,ys:9.7,arch:1}]);f.wall(m,0,l,0,HB,0,o,.4);for(const q of o)winI(f,q.c,q.w,q.y0,q.ys,-.24,{arch:q.arch,m:'lemnInchis'});f.box('soclu',0,l,0,.9,-.1,.1);f.prof(g,[[0,0],[.1,.03],[.24,.2],[.24,.3],[0,.36]],0,l,0,7.05);sinCorn(f,0,l,HB-.5,.4);const e=s?F.face(W,0,W,-t):F.face(0,-t,0,0);e.wall(m,0,t,0,HB,0,[],.4);e.box('soclu',0,t,0,.9,-.1,.1);e.prof(g,[[0,0],[.1,.03],[.24,.2],[.24,.3],[0,.36]],0,t,0,7.05)}
  F.face(W,-D,0,-D).wall(m,0,W,0,HB,0,[],.4);{const y=HB,r=2.9;F.quad('tabla',[-.3,y,-.5],[C,y+r,-.5],[C,y+r,-D+2.5],[-.3,y,-D-.3]);F.quad('tabla',[C,y+r,-.5],[W+.3,y,-.5],[W+.3,y,-D-.3],[C,y+r,-D+2.5]);F.quad('tabla',[-.3,y,-D-.3],[C,y+r,-D+2.5],[C,y+r,-D+2.5],[W+.3,y,-D-.3])}
  F.quad('dale',[1,.03,.8],[1,.03,6],[W-1,.03,6],[W-1,.03,.8]);
  const c=F.map(C,0,-6);REPERE.push({t:'Sinagoga Or Chudoș, 1904',c:0,p:[c[0],22,c[2]]});UOC.push([c[0],c[2],[[0,0],[W,0],[0,-D],[W,-D]].map(([x,z])=>{const q=F.map(x,0,z);return[q[0],q[2]]})])}
