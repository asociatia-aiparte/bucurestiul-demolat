/* ---------- Pavilionul din piață, după releveul din 1961 (Rv.548) ---------- */
const H={pl:.37,B:1.86,S:2.25,A:2.6,sl:3.28,gs:5.25,GT:6.8,C1:7.72,PL:8.07,PT:8.74,US:8.97,us:11.15,cp:12.25,UT:12.9,CO:13.15,BK:13.85,C2:14.6,R:16.45},BD=.305;
const wh=1.31,R0=wh/2;
function courses(k,x0,x1,z=0){for(let i=0;i<3;i++)k.box('bosaj',x0+.02,x1-.02,.46+i*.47,.46+i*.47+.43,z-.05,z+.13)}
function bands(k,x0,x1,y0,y1,z=0,o={}){if(x1-x0<.05)return;const n=Math.round((y1-y0)/BD),h=(y1-y0)/n;for(let i=0;i<n;i++){const a=y0+i*h,br=(i%2===0)!==!!o.flip;let s=[[x0,x1]];
    if(o.cut)for(const c of o.cut){const ym=a<c.y?c.y:a,d=ym-c.y;if(a+h>c.y&&d<c.r){const u=Math.sqrt(c.r*c.r-d*d);s=s.flatMap(([p,q])=>{const r=[];if(p<c.x-u)r.push([p,Math.min(q,c.x-u)]);if(q>c.x+u)r.push([Math.max(p,c.x+u),q]);return r})}}
    for(const [p,q] of s)if(q-p>.03)br?k.box('caramida',p+.01,q-.01,a,a+h,z-.05,z+.035):k.box(o.flat?ST:'buciard',p,q,a+.012,a+h-.012,z-.05,z+(o.flat?.05:.1))}}
function basement(k,x0,x1,wins,mode){const ops=[];for(const c of wins){if(mode==='trei')ops.push({c,w:1.5,y0:.5,ys:1.68,g:'grila'});else for(const s of [-1,1])ops.push({c:c+s*.36,w:.56,y0:.55,ys:1.62,g:'bare'})}
  k.wall(ST,x0,x1,0,H.B+.05,0,ops,.3);k.prof('soclu',[[.2,0],[.2,H.pl-.05],[.14,H.pl],[0,H.pl]],x0,x1);
  const g=gaps(x0,x1,wins.map(c=>({c,w:mode==='trei'?1.62:1.5})));g.forEach(([a,b])=>courses(k,a,b));
  for(const o of ops){winI(k,o.c,o.w,o.y0,o.ys,-.16,{g:mode==='trei'?'tr3':'',cur:0});if(o.g==='bare')for(const s of [-.14,0,.14])k.box('fier',o.c+s-.012,o.c+s+.012,o.y0,o.ys,-.05,-.02);else{for(let i=-2;i<3;i++)k.box('fier',o.c+i*.25-.012,o.c+i*.25+.012,o.y0,o.ys,-.05,-.02)}}
  k.prof(ST,[[0,0],[.12,.02],[.3,.1],[.34,.12],[.34,.2],[.26,.24],[.2,.3],[.18,.36],[.14,.39],[0,.39]],x0-.14,x1+.14,0,H.B);k.prof(ST,[[.13,0],[.13,.12],[.08,.24],[.06,.35],[0,.35]],x0-.05,x1+.05,0,H.S)}
function cornice1(k,x0,x1,tone){k.box(ST,x0-.05,x1+.05,H.GT-.02,H.GT+.12,-.1,.12);rep(x0,x1,.5,(x,s)=>O(k,'tors',TORS,x,H.GT+.19,.1,s,1,1));k.box(ST,x0-.08,x1+.08,H.GT+.12,H.GT+.55,-.1,.1);rep(x0,x1,.31,(x,s)=>O(k,'guil',GUIL,x,H.GT+.4,.1,s*.98,.98,1));
  k.prof(ST,[[.1,0],[.16,.02],[.2,.08],[.38,.12],[.42,.14],[.42,.24],[.47,.28],[.5,.36],[.5,.4],[0,.52]],x0-.1,x1+.1,0,H.GT+.53)}
function cornice2(k,x0,x1,kind){k.prof(ST,[[.06,0],[.14,.05],[.14,.14],[.18,.2],[.18,.25],[0,.27]],x0-.06,x1+.06,0,H.UT);k.box(ST,x0-.1,x1+.1,H.CO,H.BK+.02,-.1,.14);
  kind==='pal'?rep(x0,x1,.27,(x,s)=>O(k,'pala',PALA,x,H.CO+.35,.14,s,1,1.2)):rep(x0,x1,.42,(x,s)=>O(k,'cofr',COFR,x,H.CO+.35,.14,s,1,1.2));
  k.prof(ST,[[.3,0],[.42,.05],[.42,.12],[.62,.2],[.72,.24],[.72,.36],[.8,.42],[.9,.56],[.92,.62],[.92,.7],[0,.76]],x0-.14,x1+.14,0,H.BK)}
function archGF(k,c,o={}){const rO=o.rO||1.2,sp=H.gs;k.arc(ST,c,sp,[[R0,-.2],[R0,.07],[R0+.05,.11],[R0+.12,.11],[R0+.15,.05]].reverse(),0,Math.PI,22);
  const n=15,a0=0,da=Math.PI/n;for(let i=0;i<n;i++){const st=i%2===0,a=a0+i*da;k.vous(st?ST:'caramida',c,sp,R0+.14,rO+(st?.03:0),a+.012,a+da-.012,-.04,st?.15:.11,2)}
  k.arc(ST,c,sp,[[rO+.02,-.02],[rO+.02,.17],[rO+.09,.17],[rO+.09,-.02]].reverse(),0,Math.PI,26);
  k.poly(ST,[[c-.12,sp+R0-.02],[c+.12,sp+R0-.02],[c+.19,sp+rO+.12],[c-.19,sp+rO+.12]],0,.25);O(k,'ckey',CKEY,c,sp+R0+.3,.2,.8,.8,.55);
  k.box(ST,c-.8,c+.8,H.A+.02,H.sl-.02,-.02,.05);panel(k,c-.62,c+.62,H.A+.1,H.sl-.12,.05);k.box(ST,c-.76,c+.76,H.sl-.09,H.sl+.01,-.2,.14)}
function stairsWin(){}
// travee pe două niveluri. type: 'a' (pilaștri dubli) sau 'd' (rezalit, pilaștri simpli)
function twoStorey(k,L,wins,type,o={}){const d=type==='d',q=o.q??.82,rO=d?1.18:1.2;basement(k,0,L,wins,d?'trei':'');
  const go=wins.map(c=>({c,w:wh,y0:H.sl,ys:H.gs,arch:1})),uo=wins.map(c=>({c,w:wh-.03,y0:H.US+.06,ys:H.us,arch:1}));
  k.wall(ST,0,L,H.A,H.GT+.1,0,o.blind?[]:go,.34);
  // parter: benzi de cărămidă și piatră buciardată
  const cut=wins.map(x=>({x,y:H.gs,r:rO+.09}));for(const [a,b] of gaps(0,L,go.map(g=>({c:g.c,w:g.w+.28}))))bands(k,a,b,H.A,H.gs-.34,0);bands(k,0,q,H.gs-.34+.0,H.GT-.02,0,{flip:1,cut});bands(k,L-q,L,H.gs-.34,H.GT-.02,0,{flip:1,cut});
  if(!d)for(let i=0;i<wins.length-1;i++){const m=(wins[i]+wins[i+1])/2;bands(k,m-.34,m+.34,H.gs-.34,H.GT-.02,0,{flip:1,cut})}
  for(const c of wins){archGF(k,c,{rO});if(!o.blind)winI(k,c,wh,H.sl,H.gs,-.17,{arch:1,cur:(Math.round(c*7)%3)});else k.box(ST,c-R0,c+R0,H.sl,H.gs,-.2,-.12);
    for(const s of [-1,1]){const x=c+s*(R0+.14+(d?.27:.27));k.box(ST,x-.27,x+.27,H.gs-.34,H.gs,-.02,.13);O(k,'impo',IMPO,x,H.gs-.18,.12,d?1.0:1.0,1,1);k.box(ST,x-.3,x+.3,H.gs-.03,H.gs+.02,-.02,.2);if(!d){k.poly(ST,[[c+s*.62,H.GT-.06],[c+s*1.36,H.GT-.06],[c+s*1.36,H.gs+.62]].sort((a,b)=>s>0?0:0),0,.05);O(k,'roz',ROZ,c+s*1.17,H.GT-.27,.05,.72,.72,.9)}}}
  if(d)for(let i=0;i<=wins.length;i++){const x=i===0?wins[0]-1.22:i===wins.length?wins[i-1]+1.22:(wins[i-1]+wins[i])/2;if(i&&i<wins.length)O(k,'foli',FOLI,x,H.GT-.5,.03,1.22,1.12,1);else{for(const s of [-1,1]){O(k,'roz',ROZ,x+(i?-1:1)*.2,H.GT-.24,.05,.8)}}}
  cornice1(k,0,L);
  // parapet
  k.as(null,o.up||'sus');const U=k.as(null,o.up||k.e);U.L=L;const pil=[];if(d){for(let i=0;i<=wins.length;i++)pil.push(i===0?wins[0]-1.22:i===wins.length?wins[i-1]+1.22:(wins[i-1]+wins[i])/2)}else for(const c of wins)pil.push(c-1.12,c+1.12);
  U.box(ST,-.08,L+.08,H.C1-.02,H.PL,-.3,.2);U.box(ST,0,L,H.PL,H.PT,-.3,.1);U.prof(ST,[[.1,0],[.18,.04],[.24,.1],[.24,.17],[.14,.24],[0,.25]],-.12,L+.12,0,H.PT);
  for(const c of wins)panel(U,c-.62,c+.62,H.PL+.12,H.PT-.08,.1);const pw=d?.4:.34;for(const p of pil){U.box(ST,p-pw/2-.07,p+pw/2+.07,H.C1+.1,H.PT+.0,0,.2);frameBox(U,ST,p-pw/2-.02,p+pw/2+.02,H.PL+.1,H.PT-.06,.18,.235,.035);diamond(U,p-pw/2+.03,p+pw/2-.03,H.PL+.16,H.PT-.12,.2);U.prof(ST,[[0,0],[.28,.0],[.32,.07],[.32,.14],[.2,.22],[0,.23]],p-pw/2-.12,p+pw/2+.12,0,H.PT)}
  for(const [a,b] of [[0,q],[L-q,L]]){frameBox(U,ST,a+.08,b-.08,H.PL+.1,H.PT-.06,.1,.15,.04);diamond(U,a+.14,b-.14,H.PL+.16,H.PT-.12,.1)}
  // etaj
  U.wall(ST,0,L,H.US-.02,H.UT+.05,0,o.blind?[]:uo,.34);bands(U,0,q,H.US+.02,H.UT,0);bands(U,L-q,L,H.US+.02,H.UT,0);
  if(!d)for(let i=0;i<wins.length-1;i++)bands(U,wins[i]+1.32,wins[i+1]-1.32,H.US+.02,H.cp+.0,0,{flat:1});
  for(const p of pil){U.prof(ST,[[0,0],[.24,0],[.24,.1],[.17,.16],[.2,.22],[.15,.28],[0,.28]],p-pw/2-.04,p+pw/2+.04,0,H.US);U.box(ST,p-pw/2,p+pw/2,H.US+.25,H.cp+.08,0,.13);
    if(d){U.box(ST,p-pw/2-.03,p+pw/2+.03,10.24,10.46,0,.17);O(U,'tors',TORS,p,10.35,.15,.78,1,.8)}else{U.box(ST,p-pw/2-.05,p+pw/2+.05,H.US,10.3,0,.18);frameBox(U,ST,p-pw/2+.02,p+pw/2-.02,H.US+.36,10.2,.18,.21,.04);U.prof(ST,[[0,0],[.22,0],[.25,.05],[.25,.1],[0,.14]],p-pw/2-.06,p+pw/2+.06,0,10.28)}
    U.box(ST,p-pw/2,p+pw/2,H.cp,H.UT-.04,0,.15);O(U,'capi',CAPI,p,H.cp+.05,.04,pw*1.32,1.0,.62);U.box(ST,p-pw/2-.12,p+pw/2+.12,H.UT-.06,H.UT+.01,0,.27)}
  // bandă canelată între capiteluri
  {const xs=[q,...pil,L-q].sort((a,b)=>a-b);for(let i=0;i<xs.length-1;i++){const a=xs[i]+(i?pw/2:0),b=xs[i+1]-(i<xs.length-2?pw/2:0);if(b-a<.1)continue;U.box(ST,a,b,H.cp+.06,H.UT-.12,0,.05);rep(a,b,.1,x=>U.box(ST,x-.022,x+.022,H.cp+.1,H.UT-.15,.04,.085));U.box(ST,a,b,H.cp+.0,H.cp+.07,0,.09)}}
  for(const c of wins){const r=wh/2;if(!o.blind)winI(U,c,wh-.03,H.US+.06,H.us,-.17,{arch:1,cur:(Math.round(c*5)%3)});else U.box(ST,c-R0,c+R0,H.US,H.us,-.2,-.12);
    U.arc(ST,c,H.us,[[r,-.2],[r,.06],[r+.05,.09],[r+.09,.03]].reverse(),0,Math.PI,20);const n=13,da=Math.PI/n;for(let i=0;i<n;i++)U.vous(i%2?'caramida':ST,c,H.us,r+.08,r+.31,i*da+.012,(i+1)*da-.012,-.03,i%2?.08:.12,2);U.arc(ST,c,H.us,[[r+.3,0],[r+.3,.13],[r+.36,.16],[r+.4,.16],[r+.4,0]].reverse(),0,Math.PI,22);
    O(U,'ckey',CKEY,c,H.us+r+.22,.13,.62,.62,.6);
    for(const s of [-1,1]){const x=c+s*(r+.15);U.box(ST,x-.12,x+.12,H.US,H.us-.28,0,.09);U.prof(ST,[[0,0],[.16,0],[.16,.1],[.11,.16],[0,.17]],x-.15,x+.15,0,H.US);O(U,'capi',CAPI,x,H.us-.27,.0,.3,.44,.5);U.box(ST,x-.19,x+.19,H.us-.03,H.us+.02,0,.17);if(d)U.inst('spd'+s,g=>{for(let i=0;i<3;i++)scroll(g,s*(-.02-.05*i)+s*.1,.02+.13*i,.02,.11-.02*i,s)},c+s*(r+.27),H.us+.38,.04);}
  }
  cornice2(U,0,L,d?'pal':'cof')}
const scroll=(g,x,y,z,r,s)=>mesh(sculpt('scr'+r.toFixed(2)+s+x.toFixed(2)+y.toFixed(2),[x-r*1.4,y-r*1.4,-.03,x+r*1.4,y+r*1.4,.09],.0115,.012,[...spiral(x,y,z+.02,r,s,1.5,.018,0,12)],(d,a,b,c)=>cap01(d,c)),g);
function plainSide(k,L,o={}){ // perete lateral simplu, cu benzi
  const e=o.up||k.e,U=k.as(null,e);k.prof('soclu',[[.2,0],[.2,H.pl-.05],[.14,H.pl],[0,H.pl]],0,L);k.wall(ST,0,L,0,H.B+.05,0);courses(k,0,L);k.prof(ST,[[0,0],[.12,.02],[.3,.1],[.34,.12],[.34,.2],[.26,.24],[.2,.3],[.18,.36],[.14,.39],[0,.39]],-.14,L+.14,0,H.B);k.prof(ST,[[.13,0],[.13,.12],[.08,.24],[.06,.35],[0,.35]],-.05,L+.05,0,H.S);
  const op2=(a,b)=>(o.pair||[]).flatMap(c=>[-.62,.62].map(s=>({c:c+s,w:1,y0:a,ys:b,arch:1})));k.wall(ST,0,L,H.A,H.GT+.1,0,op2(H.sl,H.gs-.1),.3);for(const q of [...op2(H.sl,H.gs-.1)])winI(k,q.c,q.w,q.y0,q.ys,-.17,{arch:1,g:'neo',cur:1});for(const q of op2(H.US+.45,H.us))winI(U,q.c,q.w,q.y0,q.ys,-.17,{arch:1,g:'neo',cur:2});const cutG=(o.pair||[]).map(c=>[c-1.55,c+1.55]);const gg=gaps(0,L,(o.pair||[]).map(c=>({c,w:3.1})));gg.forEach(([a,b])=>bands(k,a,b,H.A,H.GT-.02,0,{flat:!(a===0||b===L)&&0}));cornice1(k,0,L);
  U.box(ST,-.08,L+.08,H.C1-.02,H.PL,-.3,.2);U.box(ST,0,L,H.PL,H.PT,-.3,.1);U.prof(ST,[[.1,0],[.18,.04],[.24,.1],[.24,.17],[.14,.24],[0,.25]],-.12,L+.12,0,H.PT);rep(.2,L-.2,2.2,(x,s)=>panel(U,x-.9*s,x+.9*s,H.PL+.12,H.PT-.08,.1));U.wall(ST,0,L,H.US-.02,H.UT+.05,0,op2(H.US+.45,H.us),.3);gaps(0,L,(o.pair||[]).map(c=>({c,w:3.1}))).forEach(([a,b])=>bands(U,a,b,H.US+.02,H.UT,0));cornice2(U,0,L,'cof');
  for(const c of o.pair||[])for(const [K1,y0,ys] of [[k,H.A+.1,H.gs-.1],[U,H.US+.1,H.us]]){bands(K1,c-1.55,c+1.55,ys,y0<5?H.GT-.02:H.UT,0,{flat:1,cut:[-.62,.62].map(s=>({x:c+s,y:ys,r:.72}))});for(const s of [-1,1]){K1.arc(ST,c+s*.62,ys,[[.5,0],[.5,.08],[.7,.12],[.7,0]].reverse(),0,Math.PI,18);bands(K1,c+s*1.55-(s>0?.3:0),c+s*1.55+(s>0?0:.3),y0,ys,0,{flat:1});K1.box(ST,c+s*1.18-.08,c+s*1.18+.08,y0,ys,0,.08)}K1.box(ST,c-.1,c+.1,y0,ys,0,.1)}}
function mansard(k,x0,x1,z0,z1,y,run,rise,o={}){const rg=[];for(let i=0;i<=9;i++){const t=i/9*Math.PI/2;rg.push([run*(1-Math.cos(t)),rise*Math.sin(t)])}const P=d=>[[x0+d,z0+d],[x1-d,z0+d],[x1-d,z1-d],[x0+d,z1-d]];
  for(let i=0;i<9;i++){const a=P(rg[i][0]),b=P(rg[i+1][0]);for(let s=0;s<4;s++){const t=(s+1)%4;k.quad('solzi',[a[t][0],y+rg[i][1],a[t][1]],[a[s][0],y+rg[i][1],a[s][1]],[b[s][0],y+rg[i+1][1],b[s][1]],[b[t][0],y+rg[i+1][1],b[t][1]])}}
  const e=P(run+.02);for(const [a,b] of [[e[3],e[2]],[e[2],e[1]],[e[1],e[0]],[e[0],e[3]]]){const f=k.face(a[0],a[1],b[0],b[1]);f.prof('zinc',[[.02,-.12],[.1,-.1],[.1,.08],[.18,.16],[.26,.22],[.26,.3],[0,.3]],-.18,f.L+.18,0,y+rise)}k.quad('tabla',[e[0][0],y+rise+.29,e[0][1]],[e[3][0],y+rise+.29,e[3][1]],[e[2][0],y+rise+.29,e[2][1]],[e[1][0],y+rise+.29,e[1][1]])
  for(let i=0;i<4;i++){const p=[];for(const r of rg){const q=P(r[0])[i];p.push([q[0],y+r[1],q[1]])}k.tube('zinc',p,.05,12,5)}}
function oculus(k,x,y,z,s=1){k.inst('ocu',q=>{q.arc('zinc',0,0,[[.27,-.9],[.27,.1],[.31,.16],[.36,.12],[.42,.12],[.47,.05],[.47,-.95]].reverse(),0,Math.PI*2,28);q.lathe('geamOp',[[.28,0],[0,0]],0,0,0,4);q.tris('geamOp',Array.from({length:24},(_,i)=>{const a=i*Math.PI/12,b=a+Math.PI/12;return[0,0,.03,Math.cos(a)*.28,Math.sin(a)*.28,.03,Math.cos(b)*.28,Math.sin(b)*.28,.03]}).flat());for(const a of [0,Math.PI])q.vous('zinc',0,0,.44,.6,a-.25,a+.25,-.4,.12,2);q.poly('zinc',[[-.1,.36],[.1,.36],[.15,.66],[-.15,.66]],-.4,.2);q.arc('zinc',0,.0,[[.52,-.5],[.52,.2],[.6,.24],[.62,-.5]].reverse(),.45,Math.PI-.45,14);q.box('zinc',-.46,.46,-.62,-.5,-.5,.2);q.box('zinc',-.32,.32,-.74,-.62,-.4,.14)},x,y,z,s,s,1)}
// aripile joase
function lowWing(k,L,wins,pil,o={}){basement(k,0,L,wins,'');const ops=wins.map(c=>({c,w:1.22,y0:3.55,ys:5.35,arch:1}));k.wall(ST,0,L,H.A,6.55,0,ops,.34);
  for(const c of wins){winI(k,c,1.22,3.55,5.35,-.17,{arch:1,g:'neo',cur:(Math.round(c*3)%3)});k.arc(ST,c,5.35,[[.61,-.2],[.61,.03],[.68,.05],[.68,0]].reverse(),0,Math.PI,18);
    for(const s of [-1,1]){k.box(ST,c+s*.89-.04,c+s*.89+.04,H.A,5.35,0,.12);k.box(ST,c+s*.66-.03,c+s*.66+.03,H.A,5.35,0,.08);for(let y=H.A+.08;y<5.3;y+=.155)O(k,'roz',ROZ,c+s*.775,y,.0,.36,.36,.6);k.poly(ST,s>0?[[c+.35,6.42],[c+.95,6.42],[c+.95,5.75]]:[[c-.95,6.42],[c-.35,6.42],[c-.95,5.75]],0,.05)}
    k.arc(ST,c,5.35,[[.63,0],[.63,.08],[.69,.08],[.69,.0]].reverse(),0,Math.PI,22);k.arc(ST,c,5.35,[[.85,0],[.85,.12],[.93,.12],[.93,0]].reverse(),0,Math.PI,24);for(let i=0;i<=16;i++){const a=i*Math.PI/16;O(k,'roz',ROZ,c+Math.cos(a)*.775,5.35+Math.sin(a)*.775,0,.36,.36,.6)}
    panel(k,c-.55,c+.55,H.A+.2,3.42,0);k.box(ST,c-.64,c+.64,3.45,3.55,-.2,.08)}
  for(const [a,b] of gaps(0,L,wins.map(c=>({c,w:1.92}))))bands(k,a,b,H.A,6.45,0,{flat:1});
  for(const p of pil){k.prof(ST,[[0,0],[.26,0],[.26,.12],[.18,.2],[.2,.26],[.14,.32],[0,.32]],p-.24,p+.24,0,H.A);k.box(ST,p-.19,p+.19,H.A+.3,6.1,0,.13);O(k,'capi',CAPI,p,5.98,.02,.52,.92,.7);k.box(ST,p-.3,p+.3,6.5,6.58,0,.27)}
  k.box(ST,-.05,L+.05,6.55,6.78,-.3,.15);rep(0,L,.5,(x,s)=>O(k,'tors',TORS,x,6.84,.13,s,1,1));k.box(ST,0,L,6.78,7.2,-.3,.13);const xs=[0,...pil,L].sort((a,b)=>a-b);for(let i=0;i<xs.length-1;i++)if(xs[i+1]-xs[i]>1)panel(k,xs[i]+.22,xs[i+1]-.22,6.94,7.16,.12);for(const p of pil)O(k,'roz',ROZ,p,7.05,.12,.6);
  k.prof(ST,[[.13,0],[.2,.02],[.24,.08],[.42,.12],[.46,.14],[.46,.24],[.52,.3],[.55,.4],[.55,.44],[0,.52]],0,L,0,7.2)}
function centralPav(k,L){const c=L/2,Q=.72,cw=4.65; // pavilionul intrării (detaliu c)
  k.prof('soclu',[[.2,0],[.2,.32],[.14,.37],[0,.37]],0,L);const op=[{c,w:cw,y0:.05,ys:5.45,sag:.5}];k.wall(ST,0,L,0,H.GT+.1,0,op,.5);
  for(const s of [-1,1]){const a=s<0?.02:L-Q-.02,b=a+Q;frameBox(k,ST,a+.1,b-.1,.7,1.5,.0,.08,.06);diamond(k,a+.16,b-.16,.76,1.44,.03);k.prof(ST,[[0,0],[.12,.02],[.3,.1],[.34,.12],[.34,.2],[.26,.24],[.2,.3],[.18,.36],[.14,.39],[0,.39]],s<0?-.14:b-.62,s<0?.62:L+.14,0,H.B);k.prof(ST,[[.13,0],[.13,.12],[.08,.24],[.06,.35],[0,.35]],s<0?-.05:b-.7,s<0?.7:L+.05,0,H.S);bands(k,a,b,H.A,H.GT-.35,.02,{});O(k,'impo',IMPO,(a+b)/2,H.GT-.18,.05,1.2,.9,1)}
  // ancadrament de cărămidă și arc cu inscripție
  const h=cw/2,sg=.5,Rr=(h*h+sg*sg)/(2*sg),cy=5.45+sg-Rr,A=Math.asin(h/Rr);for(const s of [-1,1]){k.box('caramida',c+s*(h-.12)-.12,c+s*(h-.12)+.12,.4,5.45,-.35,.06);for(let y=2.65;y<5.4;y+=.24)k.box(ST,c+s*(h+.08)-.08,c+s*(h+.08)+.08,y,y+.2,-.02,.1)}
  k.arc('caramida',c,cy,[[Rr-.2,-.35],[Rr-.2,.07],[Rr+.02,.07]].reverse(),Math.PI/2-A,Math.PI/2+A,24);k.arc(ST,c,cy,[[Rr,0],[Rr,.13],[Rr+.07,.16],[Rr+.13,.1],[Rr+.62,.1],[Rr+.66,.2],[Rr+.78,.24],[Rr+.78,0]].reverse(),Math.PI/2-A*1.0,Math.PI/2+A*1.0,28);
  {const n=26,pos=[],uv=[],idx=[],r0=Rr+.15,r1=Rr+.6,a1=A*.9;for(let i=0;i<=n;i++){const t=i/n,a=Math.PI/2+a1-2*a1*t;for(const [r,v] of [[r0,0],[r1,1]]){pos.push(...k.map(c+Math.cos(a)*r,cy+Math.sin(a)*r,.112));uv.push(t,v)}}for(let i=0;i<n;i++){const a=2*i;idx.push(a,a+2,a+1,a+1,a+2,a+3)}signs.push({id:'inscriptie',era:k.e,cert:'releveu',pos,uv,idx,ratio:2*a1*Rr/.45})}
  for(let i=0;i<40;i++){const a=Math.PI/2-A+(i+.5)*2*A/40;O(k,'roz',ROZ,c+Math.cos(a)*(Rr+.71),cy+Math.sin(a)*(Rr+.71),.2,.28,.28,.4)}
  // vitrajul intrării
  const W=cw-.45,z=-.25;k.box(LE,c-W/2,c+W/2,2.1,2.35,z-.08,z+.08);k.box(LE,c-W/2,c+W/2,3.05,3.18,z-.06,z+.08);k.box(LE,c-W/2,c+W/2,4.78,4.92,z-.06,z+.08);k.box(LE,c-W/2,c+W/2,2.35,3.05,z-.03,z+.01);for(const x of [-W/2+.06,-1.28,-.42,.42,1.28,W/2-.06])k.box(LE,c+x-.07,c+x+.07,2.3,segY({c,w:cw,ys:5.45,sag:.5},c+x)-.18,z-.06,z+.08);panel(k,c-1.15,c+1.15,2.44,2.98,z,LE);for(const s of [-1,1])panel(k,c+s*1.75-.33,c+s*1.75+.33,2.44,2.98,z,LE);
  k.wall('geam',c-W/2,c+W/2,3.1,5.2,z);k.box(LE,c-W/2,c+W/2,5.2,5.45,z-.04,z+.02);k.quad('camera',[c-W/2,2,z-1.8],[c+W/2,2,z-1.8],[c+W/2,6,z-1.8],[c-W/2,6,z-1.8]);k.box(ST,c-W/2,c+W/2,.35,2.1,z-.1,z);for(const x of [-.72,0,.72])for(let i=0;i<6;i++)k.box('fier',c+x-(x?.2:.32),c+x+(x?.2:.32),.6+i*.2,.68+i*.2,z,z+.05);k.box('soclu',c-W/2,c+W/2,.05,.42,z-.1,.1);
  k.e===k.e;cornice1(k,0,L);const U=k.as(null,k.e);
  U.box(ST,-.1,L+.1,H.C1-.02,7.95,-.3,.12);U.box(ST,-.03,Q+.03,7.95,8.25,0,.1);U.box(ST,L-Q-.03,L+.03,7.95,8.25,0,.1);const w4=[-1.82,-.607,.607,1.82].map(x=>c+x),op4=w4.map(x=>({c:x,w:.84,y0:8.6,ys:10.0,arch:1}));U.wall(ST,0,L,7.9,11.05,0,op4,.32);bands(U,0,Q,8.25,10.85,0);bands(U,L-Q,L,8.25,10.85,0);for(const x of [Q/2,L-Q/2])O(U,'impo',IMPO,x,10.98,.05,1.3,.8,1);
  for(const x of w4){winI(U,x,.84,8.6,10.0,-.15,{arch:1,g:'neo'});panel(U,x-.42,x+.42,8.0,8.42,0);U.arc(ST,x,10.0,[[.42,-.2],[.42,.05],[.47,.07],[.47,0]].reverse(),0,Math.PI,16);for(let i=0;i<9;i++)U.vous(ST,x,10,.46,.605,i*Math.PI/9+.02,(i+1)*Math.PI/9-.02,0,.09,2)}
  for(let i=0;i<5;i++){const x=c+(-2+i)*1.214;U.lathe(ST,[[.13,0],[.13,.06],[.1,.1],[.12,.14],[.09,.18],[.085,1.15]],x,8.6,.08,12);U.lathe(OR,[[.12,0],[.12,.05],[.1,.1]],x,8.72,.08,10);O(U,'capi',CAPI,x,9.72,.04,.26,.42,.55);U.box(ST,x-.17,x+.17,9.97,10.03,0,.24);O(U,'roz',ROZ,x,10.78,.0,.55)}
  U.prof(ST,[[.05,0],[.12,.05],[.12,.14],[.16,.2],[0,.22]],-.06,L+.06,0,11.05);U.box(ST,-.1,L+.1,11.25,11.75,-.1,.12);rep(0,L,.38,(x,s)=>O(U,'cofr',COFR,x,11.48,.12,s*.9,.78,.9));U.prof(ST,[[.24,0],[.34,.04],[.36,.12],[.55,.2],[.6,.24],[.6,.34],[.7,.45],[.74,.55],[.74,.62],[0,.68]],-.12,L+.12,0,11.73)}
const PX=[[14.1,27.5],[27.5,33.7],[33.7,47.2]];
function pavilion(F){const up='sus';const S=(x,z)=>{const k=F.sub(x,0,z);return k};
  const st=[[0,14.1,0],[58,69.9,1.6]];
  let k=F.face(0,0,14.1,0);twoStorey(k,14.1,[2.23,5.42,8.6,11.8],'a',{up});
  k=F.face(47.2,0,58,0);twoStorey(k,10.8,[2.2,5.35,8.5],'a',{up});k=F.face(58,1.6,69.9,1.6);twoStorey(k,11.9,[2.29,4.73,7.17,9.61],'d',{up,q:.95});k=F.face(69.9,0,80.4,0);twoStorey(k,10.5,[2.0,5.15,8.3],'a',{up});
  const w1=[1.78,5.08,8.34,11.62];k=F.face(14.1,-1.75,27.5,-1.75);lowWing(k,13.4,w1,[.25,3.43,6.7,9.98,13.15]);k=F.face(33.7,-1.75,47.2,-1.75);lowWing(k,13.5,w1.map(x=>x+.05),[.25,3.43,6.75,10.05,13.25]);
  k=F.as(null,up).face(27.5,-.35,33.7,-.35);k.e='ext';centralPav(k,6.2);
  // laterale, detaliu fațadă laterală: scara exterioară spre curtea spitalului
  k=F.face(0,-13.1,0,0);twoStorey(k,13.1,[3.35,6.55,9.75],'a',{up,blind:true});
  const L0=k.as();{const m=6.55;L0.box('lemnInchis',m-.62,m+.62,2.65,5.2,-.05,.02);L0.poly(ST,[[m-3.4,0],[m-3.25,0],[m-3.25,.9],[m-1.15,2.45],[m+1.15,2.45],[m+3.25,.9],[m+3.25,0],[m+3.4,0],[m+3.4,1.05],[m+1.2,2.6],[m-1.2,2.6],[m-3.4,1.05]],.2,2.0);
    for(const s of [-1,1]){for(let i=0;i<14;i++)L0.box(ST,s>0?m+1.15+i*.155:m-1.15-(i+1)*.155,s>0?m+1.15+(i+1)*.155:m-1.15-i*.155,0,2.45-i*.17,.3,1.95);L0.poly(ST,s>0?[[m+1.15,2.6],[m+3.3,1.0],[m+3.3,1.95],[m+1.15,3.5]]:[[m-1.15,3.5],[m-3.3,1.95],[m-3.3,1.0],[m-1.15,2.6]],1.9,2.1);L0.box(ST,m+s*3.45-.17,m+s*3.45+.17,0,2.1,1.82,2.18);L0.blob(OR,m+s*3.45,2.25,2.0,.2,.18,.2,0,2);L0.box(ST,m+s*1.2-.15,m+s*1.2+.15,2.4,3.6,1.84,2.16);L0.blob(OR,m+s*1.2,3.74,2.0,.19,.17,.19,0,2)}L0.box(ST,m-1.2,m+1.2,2.5,3.45,1.9,2.1);panel(L0,m-1.0,m+1.0,2.7,3.3,2.1)}
  k=F.face(80.4,0,80.4,-13.1);plainSide(k,13.1,{up,pair:[6.55]});
  // întoarcerile rezalitelor și capetele spre aripile joase
  for(const [a,b,c,d] of [[14.1,0,14.1,-1.75],[47.2,-1.75,47.2,0],[58,0,58,1.6],[69.9,1.6,69.9,0],[14.1,-11.9,14.1,-13.1].slice(0,4)]){const q=F.face(a,b,c,d);plainSide(q,q.L,{up})}
  for(const [a,b,c,d] of [[27.5,-1.75,27.5,-.35],[33.7,-.35,33.7,-1.75]]){const q=F.face(a,b,c,d);q.wall(ST,0,q.L,0,H.GT+.1,0);bands(q,0,q.L,H.A,H.GT,0);courses(q,0,q.L);cornice1(q,0,q.L)}
  for(const [a,b,c,d] of [[27.5,-11.9,27.5,-.35],[33.7,-.35,33.7,-11.9],[33.7,-12.2,27.5,-12.2]]){const q=F.face(a,b,c,d);q.wall(ST,0,q.L,7.7,11.1,0);bands(q,0,q.L,8.25,10.85,0,{flat:1});q.prof(ST,[[.05,0],[.12,.05],[.12,.14],[.16,.2],[0,.22]],-.06,q.L+.06,0,11.05);q.box(ST,-.1,q.L+.1,11.25,11.75,-.1,.12);rep(0,q.L,.38,(x,s)=>O(q,'cofr',COFR,x,11.48,.12,s*.9,.78,.9));q.prof(ST,[[.24,0],[.34,.04],[.36,.12],[.55,.2],[.6,.24],[.6,.34],[.7,.45],[.74,.55],[.74,.62],[0,.68]],-.12,q.L+.12,0,11.73)}
  const Uu=F.as('releveu',up);for(const [a,b,c,d] of [[14.1,-1.75,14.1,-13.1],[47.2,-13.1,47.2,-1.75]]){const q=Uu.face(a,b,c,d);q.wall(ST,0,q.L,7.5,H.UT+.05,0);bands(q,0,q.L,8.4,H.UT,0,{flat:1});cornice2(q,0,q.L,'cof')}
  // spatele, spre curte: ritmul din plan, decorul presupus identic cu fața
  const Fb=F.as('deductie');k=Fb.face(14.1,-13.1,0,-13.1);twoStorey(k,14.1,[2.3,5.5,8.6,11.8],'a',{up});k=Fb.face(80.4,-13.1,47.2,-13.1);twoStorey(k,33.2,[2.2,5.35,8.5,12.4,16.6,20.8,24.6,27.8,31],'a',{up});
  k=Fb.face(27.5,-11.9,14.1,-11.9);lowWing(k,13.4,w1,[.25,3.43,6.7,9.98,13.15]);k=Fb.face(47.2,-11.9,33.7,-11.9);lowWing(k,13.5,w1,[.25,3.43,6.75,10.05,13.25]);k=Fb.face(33.7,-12.2,27.5,-12.2);{const op=[{c:3.1,w:2.4,y0:2.3,ys:5.2,arch:1}];k.wall(ST,0,6.2,0,H.GT+.1,0,op,.4);bands(k,0,1.5,H.A,H.GT,0);bands(k,4.7,6.2,H.A,H.GT,0);winI(k,3.1,2.4,2.3,5.2,-.2,{arch:1});cornice1(k,0,6.2);for(let i=0;i<12;i++)k.box('soclu',1.2-i*.05,5-0+i*.05,0,2.3-i*.19,.0,.3+i*.28)}
  // acoperișuri
  const A=F.as('releveu',up);mansard(A,-.75,14.85,-13.85,.75,H.C2-.02,1.75,2.1);mansard(A,46.45,81.15,-13.85,.75,H.C2-.02,1.75,2.1);mansard(A,57.25,70.65,-14.3,2.35,H.C2-.02,1.75,2.3);
  // numărul ochiurilor urmează fotografiile (cărțile poștale și vederea târzie a fațadei); releveul din 1961 desenează câteva în plus
  for(const x of [3.8,10.2])oculus(A,x,15.5,.66,1.4);for(const x of [52.6,75.15])oculus(A,x,15.5,.66,1.4);for(const x of [61.5,66.4])oculus(A,x,15.55,2.26,1.4);oculus(A.face(80.4,0,80.4,-13.1),6.55,15.5,.66,1.4);{const q=A.face(0,-13.1,0,0);for(const x of [3.6,9.5])oculus(q,x,15.5,.66,1.4)}
  const C=F.as('releveu','sus1');mansard(C,26.85,34.35,-12.85,.3,12.4,1.45,1.75);oculus(C,30.6,13.25,.22,1.25);C.lathe('zinc',[[.12,0],[.05,.25],[.04,.7],[.13,.78],[.04,.9],[.02,1.5],[0,2.1]],30.6,14.4,-1.3,10);
  for(const [a,b] of [[14.1,27.5],[33.7,47.2]]){const q=F.as('releveu','sus1');const y=7.7,r=9.9;q.quad('tabla',[a,y,-1.2],[b,y,-1.2],[b,r,-6.8],[a,r,-6.8]);q.quad('tabla',[b,y,-12.45],[a,y,-12.45],[a,r,-6.8],[b,r,-6.8])}
  for(const [x,z] of [[4,-5],[10,-8],[52,-5],[56,-9],[73,-5],[77,-9],[63,-5]])chimney(A.as('foto'),x,17.4,z,1.1);
  pavInterior(F)}
// compartimentarea după planul din 1961
function pavInterior(F){const k=F.as('releveu','plan'),Y0=2.35,HT=4.3,m='zugraveala';const W=(x0,z0,x1,z1,doors=[],t=.14,h=HT)=>{const L=Math.hypot(x1-x0,z1-z0),f=k.face(x0,z0,x1,z1);for(const o of [1,-1]){const g=o>0?f.sub(0,Y0,t):k.face(x1,z1,x0,z0).sub(0,Y0,t);g.wall(m,0,L,0,h,0,doors.map(d=>({c:o>0?d:L-d,w:1.15,y0:0,ys:2.6})),t)}f.box('zidTaiat',0,L,Y0+h,Y0+h+.02,-t,t);for(const d of doors){const q=f.sub(d,Y0,0);q.box('lemnAlb',-.66,-.56,0,2.7,-t-.03,t+.03);q.box('lemnAlb',.56,.66,0,2.7,-t-.03,t+.03);q.box('lemnAlb',-.66,.66,2.6,2.72,-t-.03,t+.03)}};
  const floor=(x0,x1,z0,z1,mt)=>k.quad(mt,[x0,Y0,z0],[x0,Y0,z1],[x1,Y0,z1],[x1,Y0,z0]);floor(.3,13.8,-12.8,-.3,'parchet');floor(14.1,47.2,-11.6,-2,'parchet');floor(14.1,47.2,-11.6,-8.7,'mozaic');floor(27.8,33.4,-11.8,-.7,'mozaic');floor(47.5,80.1,-12.8,-.3,'parchet');floor(47.5,80.1,-8.2,-5.9,'mozaic');floor(58.3,69.6,-.4,1.3,'parchet');
  W(3.2,-12.8,3.2,-8.9);W(5.2,-12.8,5.2,-8.9,[2]);W(10,-12.8,10,-8.9,[2.5]);W(.3,-8.9,13.8,-8.9,[1.5,7.5,11.7]);W(.3,-6.2,10,-6.2,[2,6.4]);W(3.2,-6.2,3.2,-.3);W(10,-6.2,10,-.3,[1]);
  W(14.1,-8.6,27.5,-8.6,[1.9,4.9,8.6]);W(17.3,-8.6,17.3,-2);W(20.5,-8.6,20.5,-2,[1.2]);W(27.6,-11.6,27.6,-.6,[1.4],.3);W(33.6,-.6,33.6,-11.6,[9.4],.3);W(27.8,-6.6,33.4,-6.6,[2.8]);W(33.7,-8.6,47.2,-8.6,[1.3,6.3,11.2]);W(36.4,-8.6,36.4,-2);W(42.2,-8.6,42.2,-2,[5]);
  W(47.5,-8.2,80.1,-8.2,[1.5,4.8,9.2,18.6,22.5,26,29.6]);W(47.5,-5.8,80.1,-5.8,[1.8,5.2,9.2,14.6,20.1,24.6,29.4]);W(51.2,-5.8,51.2,-.3,[1]);W(54.6,-5.8,54.6,-.3);W(58.1,-5.8,58.1,1.3,[],.3);W(63.9,-5.8,63.9,1.3,[1.2]);W(69.8,1.3,69.8,-5.8,[],.3);W(76.2,-5.8,76.2,-.3);for(const x of [51.4,54,56,58.3,61.7,65.8,69.6,74,76.4])W(x,-12.8,x,-8.2);
  // scările
  const st=(x0,z0,n,dx,w,rise)=>{for(let i=0;i<n;i++)k.box('marmura',x0,x0+w,Y0,Y0+(i+1)*rise,z0+i*dx-(dx<0?-dx:0),z0+i*dx+(dx<0?0:dx))};st(10.3,-1.6,14,-.3,1.6,.165);st(62,-9,12,-.3,1.6,.17);
  // mobilier sumar: paturi, mese, dulapuri
  for(const [x,z,r] of [[4.2,-2.2],[6.3,-2.2],[8.4,-2.2],[59.8,-1],[62,-1],[65.6,-1],[67.8,-1],[71.6,-2],[73.6,-2],[77.8,-2]])pat(k.sub(x,Y0,z));for(const [x,z] of [[15.6,-3.6],[19,-3.6],[23,-4],[35,-3.6],[39,-4],[44.5,-4],[49.3,-2.6],[52.9,-2.6]])birou(k.sub(x,Y0,z))}
function pat(k){k.inst('pat',q=>{for(const z of [-.98,.98]){q.tube('fierAlb',[[-.42,0,z],[-.42,z<0?1.05:.75,z],[-.3,z<0?1.2:.88,z],[.3,z<0?1.2:.88,z],[.42,z<0?1.05:.75,z],[.42,0,z]],.018,26,6);for(const x of [-.2,0,.2])q.cyl('fierAlb',x,.72,z,.009,z<0?.95:.32)}for(const x of [-.42,.42])q.box('fierAlb',x-.015,x+.015,.42,.47,-.98,.98);q.box('panza',-.41,.41,.45,.62,-.95,.95);q.box('panza',-.36,.36,.6,.74,-.92,-.52);q.box('patura',-.44,.44,.5,.655,-.35,.97)},0,0,0)}
function birou(k){k.inst('birou',q=>{q.box('lemnInchis',-.75,.75,.74,.79,-.4,.4);for(const s of [-1,1])q.box('lemnInchis',s*.5-.2,s*.5+.2,.05,.74,-.36,.36);q.box('hartie',-.2,.15,.79,.8,-.15,.1);for(const s of [-.2,.2]){q.box('lemnInchis',s-.02,s+.02,0,.45,.6,.64);q.box('lemnInchis',s-.02,s+.02,0,1.0,1.0,1.04)}q.box('lemnInchis',-.23,.23,.44,.48,.58,1.04);q.box('lemnInchis',-.23,.23,.7,.98,1.0,1.03)},0,0,0)}
