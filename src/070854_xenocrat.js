/* ---------- Vechiul Spital Xenocrat, în curtea din spatele Căii Văcărești nr. 57 ----------
   Contur: planul din 1927. Aripa cu fronton, latura cu ferestre arcuite, corpul mare și aripa de sud-est: fotografia din 1973. Restul laturilor este dedus. */
function xenocrat(){const F=SIN_K([655.5,-72.6],.867),m='stAlb',g='ornament',H=8.1,Y1=4.15;
  const sus=(c,w=1.15)=>({c,w,y0:5.0,ys:6.95}),arc=(c,w=1.1)=>({c,w,y0:4.55,ys:6.65,arch:1}),jos=(c,w=1.1)=>({c,w,y0:1.15,ys:2.95}),
   zid=(k,o,h=H,p={})=>{const l=k.L;k.wall(m,0,l,0,h,0,o,.42);for(const q of o){if(q.usa){sinUsa(k,q.c,q.w,q.y0,q.ys);k.box('piatra',q.c-q.w/2-.25,q.c+q.w/2+.25,0,q.y0,-.1,.5)}else{winI(k,q.c,q.w,q.y0,q.ys,-.2,{arch:q.arch,m:'lemnAlb',cur:Math.round(q.c)%3});k.box(g,q.c-q.w/2-.12,q.c+q.w/2+.12,q.y0-.14,q.y0-.04,0,.12)}}
     k.box(g,0,l,Y1,Y1+.13,0,.07);k.box('soclu',0,l,0,.5,-.1,.05);if(!p.jos){k.box(g,0,l,h-1.0,h-.9,0,.06)}k.prof(g,[[0,0],[.08,.04],[.14,.16],[.38,.28],[.46,.36],[.46,.44],[0,.5]],0,l,0,h-.42)},
   burlan=(k,x,h=H)=>k.tube('zincL',[[x,h,.44],[x,h-.3,.4],[x,h-.95,.12],[x,.25,.12]],.065,8,8),
   apa=(a,b,c,d)=>F.quad('tabla',a,b,c,d);
  // aripa cu fronton, spre stradă: ușa sub fronton arcuit, o fereastră arcuită înaltă în dreapta
  const a=8.6,b=7.1;{const k=F.face(0,0,a,0),x=[1.5,4.3,7.0];zid(k,[sus(x[0],1.1),sus(x[1],1.1),arc(x[2],1.15),jos(x[0]),{c:x[1],w:1.25,y0:.45,ys:2.75,usa:1},jos(x[2])]);
    k.poly(m,[[0,H],[a,H],[a/2,H+1.75]],-.45,0);for(const s of [-1,1]){const P=s<0?[[-.5,H+.02],[a/2,H+1.98],[a/2,H+2.24],[-.5,H+.28]]:[[a+.5,H+.28],[a/2,H+2.24],[a/2,H+1.98],[a+.5,H+.02]];k.poly(g,P.slice().reverse(),-.5,.46)}
    const c=x[1];for(const s of [-1,1]){k.box(g,c+s*.85-.14,c+s*.85+.14,.45,3.0,0,.16);k.box(g,c+s*.95-.13,c+s*.95+.13,3.0,3.35,0,.42)}k.box(g,c-.72,c+.72,2.8,3.0,0,.1);k.box(g,c-1.2,c+1.2,3.35,3.5,0,.55);k.arc(g,c,2.55,[[1.18,0],[1.18,.5],[1.42,.58],[1.42,0]].reverse(),.72,Math.PI-.72,16);k.arc(m,c,2.55,[[0,.06],[1.2,.06]].reverse(),.9,Math.PI-.9,12);
    for(let i=0;i<2;i++)k.box('soclu',c-1.1-i*.3,c+1.1+i*.3,0,.45-i*.22,.0,.9+i*.35);burlan(k,a-.1)}
  {const k=F.face(a,0,a,-b);zid(k,[1.5,3.5,5.5].map(c=>arc(c)));burlan(k,.25);const q=F.face(0,-b,0,0);zid(q,[1.6,3.6,5.6].map(c=>sus(c)).concat([1.6,5.6].map(c=>jos(c))))}
  apa([-.48,H+.06,.45],[a/2,H+2.04,.45],[a/2,H+2.04,-b-3.5],[-.48,H+.06,-b-3.5]);apa([a/2,H+2.04,.45],[a+.48,H+.06,.45],[a+.48,H+.06,-b-3.5],[a/2,H+2.04,-b-3.5]);
  // corpul mare
  const W=14.3,z0=-b,z1=-24.2;{zid(F.face(a,z0,W,z0),[1.7,4.0].map(c=>sus(c)).concat([1.7,4.0].map(c=>jos(c))));const e=F.face(W,z0,W,-16);zid(e,[1.6,4.3,7.0].map(c=>sus(c,1.05)).concat([jos(1.6,1.0),{c:5.0,w:1.1,y0:.2,ys:2.5,usa:1}]));burlan(e,.2);burlan(e,e.L-.3);
    const n=F.face(W,z1,-6.8,z1),xs=Array.from({length:8},(_,i)=>1.4+i*2.6);zid(n,xs.map(c=>sus(c)).concat(xs.map((c,i)=>i===3?{c,w:1.5,y0:.45,ys:3.0,usa:1}:jos(c))));
    zid(F.face(-6.8,z1,-6.8,-16.5),[2,5.6].map(c=>sus(c)).concat([2,5.6].map(c=>jos(c))));zid(F.face(-6.8,-16.5,0,-16.5),[2,4.8].map(c=>sus(c)).concat([2,4.8].map(c=>jos(c))));zid(F.face(0,-16.5,0,-14.5),[]);
    hip(F,0,W,z1,z0,H+.06,3.3,.48,'tabla');hip(F,-6.8,1.5,z1+.0,-16.5,H+.03,1.7,.48,'tabla');for(const [x,z] of [[3.2,-13],[10.6,-12],[7,-19.5],[11,-20.5]]){F.box('caramida',x-.35,x+.35,H+1,H+3.9,z-.5,z+.5);F.box('soclu',x-.43,x+.43,H+3.9,H+4.05,z-.58,z+.58)}}
  // aripa de sud-est, mai joasă, cu ferestre drepte și ușă spre curte
  const h=7.5,E=26.4;{const k=F.face(W,-16,E,-16),xs=[1.8,5.2,8.6,11.0].map(x=>x);zid(k,xs.slice(0,3).map(c=>sus(c,1.1)).concat([sus(11.1,1.0),{c:7.0,w:1.1,y0:.15,ys:2.45,usa:1},jos(9.4,.9)]).map(q=>q.usa?q:{...q,y0:q.y0-.2,ys:q.ys-.25}),h);burlan(k,.25,h);zid(F.face(E,-16,E,z1),[2.2,6].map(c=>({...sus(c),y0:4.8,ys:6.7})).concat([2.2,6].map(c=>jos(c))),h);zid(F.face(E,z1,W,z1),[2,5,8,11].map(c=>({...sus(c),y0:4.8,ys:6.7})).concat([2,5,8,11].map(c=>jos(c))),h);hip(F,W-3.5,E,z1,-16,h+.05,2.1,.46,'tabla');for(const x of [17,22.5]){F.box('caramida',x-.6,x+.6,h+1.2,h+2.9,-20.4,-19.8);F.box('soclu',x-.7,x+.7,h+2.9,h+3.05,-20.5,-19.7)}}
  // aripa de nord-vest, după plan, cu un singur nivel
  {const q=4.3,x0=-24.2,X=-.05,za=-7.6,zb=-14.5,v=(k,n)=>{const l=k.L,o=Array.from({length:n},(_,i)=>jos((i+.5)*l/n));k.wall(m,0,l,0,q,0,o,.4);for(const w of o)winI(k,w.c,w.w,w.y0,w.ys,-.2,{m:'lemnAlb'});k.box('soclu',0,l,0,.5,-.1,.05);sinCorn(k,0,l,q-.5,.35)};v(F.face(x0,za,X,za),7);v(F.face(X,zb,x0,zb),7);v(F.face(x0,zb,x0,za),2);hip(F,x0,X+1,zb,za,q+.05,2.0,.4,'tigla')}
  // curtea din fotografie: magazia cu copertină, butoaiele, arțarul, aleea de piatră
  {const k=F.sub(13.5,0,-3.6);k.box(m,-1.1,1.1,0,2.1,-.9,.9);k.box('soclu',-1.4,1.5,2.1,2.25,-1.2,1.6);k.box('lemnInchis',.2,.95,.05,1.85,.9,.93);for(const [x,z,c] of [[-2.2,1.4,'tabla'],[-1.4,2.2,'tablaN']])k.lathe(c,[[0,0],[.29,0],[.3,.28],[.29,.3],[.29,.58],[.3,.6],[.29,.88],[0,.88]],x,0,z,14);F.quad('dale',[15.5,.03,-15.6],[15.5,.03,1],[17.4,.03,1],[17.4,.03,-15.6]);F.quad('dale',[17.4,.03,-15.6],[17.4,.03,-13.8],[26,.03,-13.8],[26,.03,-15.6]);treeP('pom2',101+50*37,'foios');F.sub(11.6,0,1.6).inst('pom2',()=>{},0,0,0,.62,.62,.62);for(let i=0;i<9;i++)F.blob('gardviu',a+.7+(i%3)*.5,.35,-.6-i*.68,.42,.45,.4)}
  const c=F.map(8,0,-12);REPERE.push({t:'Spitalul Xenocrat',c:3,p:[c[0],16,c[2]]});UOC.push([c[0],c[2],[[-24.2,-6],[E,1],[-24.2,z1],[E,z1]].map(([x,z])=>{const q=F.map(x,0,z);return[q[0],q[2]]})])}
