/* ---------- sculptură: volume SDF topite între ele, transformate în plasă (surface nets) ---------- */
const SC={};
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
const cp=(ax,ay,az,bx,by,bz,ra,rb=ra)=>{const dx=bx-ax,dy=by-ay,dz=bz-az,L=dx*dx+dy*dy+dz*dz||1e-9;return(x,y,z)=>{const t=Math.min(1,Math.max(0,((x-ax)*dx+(y-ay)*dy+(z-az)*dz)/L));return Math.hypot(x-ax-t*dx,y-ay-t*dy,z-az-t*dz)-(ra+(rb-ra)*t)}};
const el=(cx,cy,cz,rx,ry,rz,rot=0)=>{const c=Math.cos(rot),s=Math.sin(rot);return(x,y,z)=>{const X=x-cx,Y=y-cy,u=(X*c+Y*s)/rx,v=(-X*s+Y*c)/ry,w=(z-cz)/rz,a=Math.hypot(u,v,w),b=Math.hypot(u/rx,v/ry,w/rz)||1e-9;return a*(a-1)/b}};
const chain=(pts,r)=>pts.slice(1).map((p,i)=>cp(...pts[i],...p,typeof r==='function'?r(i/(pts.length-1)):r,typeof r==='function'?r((i+1)/(pts.length-1)):r));
const spiral=(cx,cy,cz,R,dir,turns=1.6,r=.02,a0=0,n=16)=>chain(Array.from({length:n+1},(_,i)=>{const t=i/n,a=a0+dir*t*turns*Math.PI*2,q=R*(1-.86*t);return[cx+Math.cos(a)*q,cy+Math.sin(a)*q,cz+.02*t]}),t=>r*(1-.35*t));
// frunză de acant: nervură + lobi
const acant=(x,y,z,w,h,d,rot=0)=>{const o=[],c=Math.cos(rot),s=Math.sin(rot),P=(u,v,q)=>[x+u*c-v*s,y+u*s+v*c,z+q];o.push(cp(...P(0,0,0),...P(0,h*.75,d*.55),w*.17,w*.13),cp(...P(0,h*.75,d*.55),...P(0,h*.92,d),w*.13,w*.1));for(let i=0;i<4;i++){const v=h*(.12+.2*i),l=w*(.44-.06*i);for(const e of [-1,1])o.push(cp(...P(0,v,d*.12*i),...P(e*l,v+h*.15,d*.16*i+.004),w*.09,w*.055))}return o};
function sculpt(name,box,res,k,prims,post){if(SC[name])return SC[name];const [x0,y0,z0,x1,y1,z1]=box,nx=Math.ceil((x1-x0)/res)+1,ny=Math.ceil((y1-y0)/res)+1,nz=Math.ceil((z1-z0)/res)+1,F=new Float32Array(nx*ny*nz),id=(i,j,l)=>i+nx*(j+ny*l);
  for(let l=0;l<nz;l++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=x0+i*res,y=y0+j*res,z=z0+l*res;let d=1e3;for(const f of prims){const q=f(x,y,z);if(q<d+k)d=smin(d,q,k)}if(post)d=post(d,x,y,z);if(i===0||j===0||i===nx-1||j===ny-1||l===nz-1)d=Math.max(d,res*.5);F[id(i,j,l)]=d}
  const V=new Int32Array(nx*ny*nz).fill(-1),pos=[],idx=[];const E=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],co=[0,1,2,3,4,5,6,7].map(a=>[a&1,a>>1&1,a>>2&1]);
  for(let l=0;l<nz-1;l++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const v=co.map(c=>F[id(i+c[0],j+c[1],l+c[2])]);let m=0;for(let a=0;a<8;a++)if(v[a]<0)m|=1<<a;if(m===0||m===255)continue;let sx=0,sy=0,sz=0,n=0;for(const [a,b] of E)if((v[a]<0)!==(v[b]<0)){const t=v[a]/(v[a]-v[b]);sx+=co[a][0]+t*(co[b][0]-co[a][0]);sy+=co[a][1]+t*(co[b][1]-co[a][1]);sz+=co[a][2]+t*(co[b][2]-co[a][2]);n++}V[id(i,j,l)]=pos.length/3;pos.push(x0+(i+sx/n)*res,y0+(j+sy/n)*res,z0+(l+sz/n)*res)}
  const Q=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return;f?idx.push(a,b,c,a,c,d):idx.push(a,c,b,a,d,c)};
  for(let l=1;l<nz-1;l++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const s=F[id(i,j,l)]<0;
    if(s!==(F[id(i+1,j,l)]<0))Q(V[id(i,j-1,l-1)],V[id(i,j,l-1)],V[id(i,j,l)],V[id(i,j-1,l)],s);
    if(s!==(F[id(i,j+1,l)]<0))Q(V[id(i-1,j,l-1)],V[id(i-1,j,l)],V[id(i,j,l)],V[id(i,j,l-1)],s);
    if(s!==(F[id(i,j,l+1)]<0))Q(V[id(i-1,j-1,l)],V[id(i,j-1,l)],V[id(i,j,l)],V[id(i-1,j,l)],s)}
  return SC[name]={pos,idx}}
function stamp(k,s,x,y,z,sx=1,sy=sx<0?-sx:sx,sz=Math.abs(sx),rot=0){const c=Math.cos(rot),n=Math.sin(rot),p=new Array(s.pos.length);for(let i=0;i<p.length;i+=3){const a=s.pos[i]*sx,b=s.pos[i+1]*sy;p[i]=x+a*c-b*n;p[i+1]=y+a*n+b*c;p[i+2]=z+s.pos[i+2]*sz}const ix=s.idx.slice();if(sx*sy<0)for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+1];ix[i+1]=t}k.tris(OR,p,ix)}
const cap01=(d,z,m=-.01)=>Math.max(d,m-z);

const FIG=()=>sculpt('fig',[.12,-1.02,-.02,1.32,.02,.34],.0135,.045,[ // figură alegorică culcată pe arhivoltă
  cp(.9,-.28,.15,.8,-.4,.14,.088,.078),cp(.8,-.4,.14,.73,-.41,.13,.092,.085),el(.93,-.22,.15,.1,.062,.075,-.35),
  cp(.94,-.2,.16,.965,-.13,.17,.036),el(.975,-.075,.18,.052,.064,.058,.2),el(.99,-.05,.155,.066,.055,.062),el(1.035,-.07,.14,.03,.034,.034),cp(.945,-.08,.235,.95,-.092,.243,.011),
  cp(.74,-.4,.15,.5,-.21,.21,.07,.05),cp(.5,-.21,.21,.3,-.225,.12,.047,.03),cp(.3,-.225,.12,.2,-.2,.12,.026,.018),
  cp(.72,-.44,.13,.47,-.33,.15,.066,.046),cp(.47,-.33,.15,.25,-.27,.1,.043,.027),cp(.25,-.27,.1,.17,-.25,.1,.024,.017),
  cp(.865,-.215,.2,.735,-.24,.26,.034,.028),cp(.735,-.24,.26,.61,-.17,.25,.027,.02),
  cp(1.0,-.24,.15,1.1,-.36,.17,.034,.028),cp(1.1,-.36,.17,1.13,-.52,.15,.026,.02),
  // aripă și falduri
  ...[0,1,2,3].map(i=>cp(1.0,-.2-.03*i,.07,1.22-.03*i,-.05-.1*i,.05,.034,.02)),
  ...[0,1,2,3].map(i=>cp(.68+.05*i,-.44,.1,.84+.07*i,-.62-.055*i,.07,.04,.026)),cp(.5,-.37,.08,.86,-.56,.07,.05,.045),
  // ghirlanda căzătoare
  ...[0,1,2,3,4,5].map(i=>el(1.14+.012*i,-.56-.07*i,.075+(i%2)*.012,.052-.005*i,.044,.045))],(d,x,y,z)=>cap01(d,z,-.015));
const CARI=()=>sculpt('cari',[-.24,-.02,-.06,.24,1.26,.34],.0125,.05,[ // cariatidă drapată
  el(0,1.1,.13,.066,.085,.075),el(0,1.14,.11,.082,.07,.08),cp(-.075,1.12,.1,-.07,1.0,.1,.024,.018),cp(.075,1.12,.1,.07,1.0,.1,.024,.018),cp(0,1.105,.2,0,1.085,.212,.013),el(0,1.055,.185,.022,.008,.012),
  cp(0,1.02,.12,0,.95,.11,.038),cp(-.115,.91,.11,.115,.91,.11,.05),el(0,.84,.12,.115,.12,.088),el(-.05,.835,.19,.043,.043,.036),el(.05,.835,.19,.043,.043,.036),el(0,.7,.12,.09,.09,.076),
  el(0,.56,.125,.125,.13,.098),cp(0,.55,.12,0,.08,.115,.118,.095),cp(.04,.52,.16,.055,.28,.185,.075,.05),cp(.055,.28,.185,.05,.05,.14,.05,.045),
  cp(-.15,.91,.11,-.18,.73,.14,.038,.031),cp(-.18,.73,.14,-.05,.65,.215,.03,.024),cp(.15,.91,.11,.18,.73,.14,.038,.031),cp(.18,.73,.14,.05,.66,.22,.03,.024),
  cp(-.13,.62,.15,.1,.5,.2,.035,.03),cp(.1,.5,.2,.15,.2,.13,.03,.022),el(-.045,.02,.19,.032,.02,.05),el(.05,.02,.2,.032,.02,.05)],
  (d,x,y,z)=>{const t=Math.min(1,Math.max(0,(.6-y)/.12))*Math.min(1,Math.max(0,(y-.02)/.05));return cap01(d+t*.011*Math.sin(x*78+Math.sin(y*7)*1.2)+(y>.7&&y<.88?.003*Math.sin(x*60+y*40):0),z,-.05)});
const HEAD=()=>sculpt('head',[-.2,-.27,-.03,.2,.27,.27],.0095,.03,[ // cap pe cheia de boltă, cu volută dedesubt
  el(0,.03,.1,.085,.11,.1),el(0,-.045,.13,.05,.05,.055),cp(0,.055,.193,0,.005,.214,.012,.019),el(0,-.035,.196,.03,.0095,.013),el(0,-.052,.19,.026,.01,.013),el(0,-.088,.172,.024,.02,.024),
  el(-.045,.0,.165,.03,.03,.028),el(.045,.0,.165,.03,.03,.028),cp(-.062,.062,.175,-.014,.066,.19,.0095),cp(.062,.062,.175,.014,.066,.19,.0095),
  ...Array.from({length:11},(_,i)=>{const a=-.25+i*.365;return el(Math.cos(a)*.108,.045+Math.sin(a)*.125,.09,.04,.034,.045,a)}),...Array.from({length:7},(_,i)=>el(-.075+i*.025,.128-.012*Math.abs(i-3)*.8,.152,.019,.024,.022)),
  cp(-.105,0,.08,-.09,-.12,.07,.03,.018),cp(.105,0,.08,.09,-.12,.07,.03,.018),cp(-.06,-.15,.08,.06,-.15,.08,.035),...acant(0,-.255,.04,.15,.13,.04)],
  (d,x,y,z)=>{const e=s=>Math.hypot((x-s*.036)/1.5,y-.04,(z-.198))-.0115;return cap01(Math.max(d,-e(1),-e(-1)),z,-.02)});
const CAPI=()=>sculpt('capi',[-.7,-.06,-.03,.7,.64,.4],.0155,.028,[ // capitel compozit, lățime 1, înălțime .6
  (x,y,z)=>{const q=[Math.abs(x)-(.44+.05*Math.max(0,y)),Math.abs(y-.24)-.27,Math.abs(z-.05)-.09];return Math.hypot(...q.map(a=>Math.max(a,0)))+Math.min(0,Math.max(...q))-.012},
  ...[-.36,-.12,.12,.36].flatMap(x=>acant(x,0,.14,.25,.27,.1)),...[-.24,0,.24].flatMap(x=>acant(x,.14,.13,.25,.29,.12)),
  ...[-1,1].flatMap(s=>[...spiral(s*.47,.43,.2,.125,s,1.7,.034,s>0?Math.PI*.8:Math.PI*.2),...chain([[s*.18,.3,.16],[s*.28,.42,.18],[s*.4,.545,.2]],.026)]),
  ...Array.from({length:7},(_,i)=>el(-.27+i*.09,.475,.165,.034,.04,.035)),el(0,.55,.19,.075,.07,.06)],(d,x,y,z)=>cap01(d,z,-.02));
const PALM=()=>sculpt('palm',[-.3,-.05,-.08,.3,.36,.16],.0125,.022,[ // acroteră-palmetă
  ...Array.from({length:7},(_,i)=>{const a=Math.PI*(.12+.76*i/6),L=.2+.09*Math.sin(Math.PI*i/6);return cp(Math.cos(a)*.05,.04+Math.sin(a)*.05,.02,Math.cos(a)*L,.03+Math.sin(a)*L,.045,.02,.036)}),el(0,.045,.05,.055,.05,.05),...[-1,1].flatMap(s=>spiral(s*.19,.02,.03,.065,-s,1.4,.021,s>0?Math.PI*.6:Math.PI*.4,12))]);
const TYMP=()=>sculpt('tymp',[-.62,-.05,-.03,.62,.36,.14],.0135,.026,[el(0,.13,.05,.085,.095,.07),el(0,.13,.11,.035,.04,.03),
  ...Array.from({length:7},(_,i)=>{const a=Math.PI*(i/6);return cp(Math.cos(a)*.09,.11+Math.sin(a)*.09,.03,Math.cos(a)*.17,.1+Math.sin(a)*.18,.035,.022,.03)}),...[-1,1].flatMap(s=>[...chain([[s*.14,.05,.02],[s*.3,.075,.03],[s*.44,.03,.02],[s*.56,.03,.01]],t=>.034-.016*t),...[.24,.34,.44].flatMap((x,i)=>[cp(s*x,.05,.02,s*(x-.035),.15-.035*i,.03,.02,.024)])])],(d,x,y,z)=>cap01(d,z));
const GARL=()=>sculpt('garl',[-.6,-.2,-.03,.6,.16,.14],.0125,.024,[ // ghirlandă peste fereastră, cu motiv central
  ...[-1,1].flatMap(s=>Array.from({length:8},(_,i)=>{const t=i/7;return el(s*(.09+.43*t),-.05*Math.sin(t*Math.PI)+.015,.035+(i%2)*.012,.042-.013*t,.036-.008*t,.036,s*.5)})),...[-1,1].map(s=>cp(s*.52,.03,.03,s*.56,-.05,.02,.022,.012)),
  ...acant(0,-.02,.05,.15,.14,.05),...[-1,1].flatMap(s=>acant(0,.01,.04,.1,.16,.02,s*1.15)),el(0,0,.075,.042,.042,.042),cp(0,-.03,.05,0,-.15,.03,.032,.013)],(d,x,y,z)=>cap01(d,z));
const PEND=()=>sculpt('pend',[-.15,-.92,-.03,.15,.06,.16],.0125,.022,[ // pandantiv: fundă, frunze, fructe, ciucure
  el(0,0,.05,.04,.04,.04),...[-1,1].flatMap(s=>[...spiral(s*.07,.0,.03,.045,s,1.2,.015,s>0?Math.PI:0,10)]),cp(0,-.03,.03,0,-.12,.03,.013),...acant(0,-.36,.03,.2,.24,.05),...[0,1,2].flatMap(i=>[el(-.03+.03*i,-.4-.03*(i%2),.06,.036,.036,.036)]),...[-1,1].flatMap(s=>acant(0,-.42,.03,.11,.15,.02,Math.PI-s*.55)),
  ...[0,1,2,3].map(i=>el(0,-.58-.07*i,.04,.036-.005*i,.034-.003*i,.034-.004*i)),cp(0,-.83,.03,0,-.89,.025,.02,.008)],(d,x,y,z)=>cap01(d,z));
const CART=()=>sculpt('cart',[-1.12,-.33,-.03,1.12,.36,.2],.0165,.034,[ // cartușul aticului: scut cu vrejuri de acant
  el(0,.0,.05,.17,.22,.075),...[-1,1].flatMap(s=>[...spiral(s*.17,.2,.07,.075,-s,1.4,.028,Math.PI/2,12),...spiral(s*.14,-.2,.06,.06,s,1.3,.024,-Math.PI/2,12),
   ...chain([[s*.16,.03,.05],[s*.36,.13,.06],[s*.56,.03,.05],[s*.75,-.07,.045],[s*.93,.0,.035]],t=>.042-.02*t),...spiral(s*.93,.075,.03,.075,s,1.3,.022,-Math.PI/2,12),...spiral(s*.5,-.13,.04,.085,-s,1.4,.024,Math.PI/2,12),
   ...acant(s*.34,.08,.05,.15,.22,.05,-s*.6),...acant(s*.56,.0,.04,.14,.2,.05,-s*1.0),...acant(s*.7,-.08,.035,.12,.17,.03,-s*2.2)]),...acant(0,.2,.07,.17,.15,.05),cp(-.1,-.25,.05,.1,-.25,.05,.024)],
  (d,x,y,z)=>{const r=Math.hypot(x/.115,y/.16);return cap01(Math.max(d,r<1?z-.095+.02*Math.sqrt(1-r):-9),z)});
const CKEY=()=>sculpt('ckey',[-.22,-.36,-.03,.22,.34,.3],.0125,.03,[ // cheie-cartuș la parter
  cp(-.12,.24,.14,.12,.24,.14,.066),...[-1,1].flatMap(s=>spiral(s*.135,.24,.15,.06,s,1.2,.022,0,10)),el(0,.03,.1,.125,.18,.085),...[-1,1].flatMap(s=>[...chain([[s*.12,.18,.1],[s*.145,.02,.1],[s*.1,-.16,.09]],.026),...spiral(s*.09,-.2,.09,.05,-s,1.2,.019,0,10)]),...acant(0,-.34,.05,.16,.17,.05),el(0,.33,.1,.05,.03,.04)],
  (d,x,y,z)=>{const r=Math.hypot(x/.075,(y-.02)/.12);return cap01(Math.max(d,r<1?z-.155+.02*r:-9),z)});
const CONS=()=>sculpt('cons',[-.17,-.44,-.03,.17,.06,.26],.0115,.022,[ // consolă mică sub impostă, cu ciucuri
  cp(-.1,-.02,.1,.1,-.02,.1,.058),...[-1,1].flatMap(s=>spiral(s*.115,-.02,.12,.05,s,1.2,.019,0,10)),...acant(0,-.24,.05,.19,.2,.08),...[-1,1].flatMap(s=>[el(s*.075,-.13,.05,.026,.034,.03),el(s*.085,-.2,.04,.022,.03,.026),el(s*.09,-.27,.035,.018,.03,.02)]),el(0,-.29,.05,.033,.045,.035),el(0,-.37,.04,.02,.035,.022)],(d,x,y,z)=>cap01(d,z));
const ROZ=()=>sculpt('roz',[-.2,-.2,-.03,.2,.2,.12],.0125,.02,[el(0,0,.05,.045,.045,.045),...Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return el(Math.cos(a)*.1,Math.sin(a)*.1,.03,.062,.036,.034,a)})],(d,x,y,z)=>cap01(d,z));
const SCON=()=>sculpt('scon',[-.26,-1.05,-.04,.26,.06,1.0],.02,.045,[ // consola mare în S, cu acant
  ...[-.13,-.045,.045,.13].flatMap(x=>chain([[x,-.95,.05],[x,-.78,.14],[x,-.6,.16],[x,-.44,.24],[x,-.32,.42],[x,-.22,.62],[x,-.12,.78]],t=>.085+.07*t)),
  ...[-1,1].flatMap(s=>[...Array.from({length:15},(_,i)=>{const a=-1.2+i*.62,b=a+.62,q=.17*(1-i/18),w=.17*(1-(i+1)/18);return cp(s*.19,-.17+Math.sin(a)*q,.76+Math.cos(a)*q,s*.19,-.17+Math.sin(b)*w,.76+Math.cos(b)*w,.03)}),...Array.from({length:12},(_,i)=>{const a=2.2-i*.62,b=a-.62,q=.12*(1-i/15),w=.12*(1-(i+1)/15);return cp(s*.17,-.85+Math.sin(a)*q,.12+Math.cos(a)*q,s*.17,-.85+Math.sin(b)*w,.12+Math.cos(b)*w,.024)})]),
  ...[-1,0,1].flatMap(j=>[0,1,2,3].map(i=>cp(j*.045,-.62+.1*i,.25+.055*i*i*.6+.02,j*.12*(1-.12*i),-.55+.1*i,.29+.05*i*i*.62,.036,.03))),cp(0,-.66,.2,0,-.3,.6,.05,.055),
  (x,y,z)=>{const q=[Math.abs(x)-.2,Math.abs(y-.0)-.05,Math.abs(z-.42)-.44];return Math.hypot(...q.map(a=>Math.max(a,0)))+Math.min(0,Math.max(...q))}],(d,x,y,z)=>cap01(d,z,-.03));
