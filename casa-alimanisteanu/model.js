/* Casa Alimănișteanu: geometrie procedurală, în metri.
   Origine = intersecția celor două fațade; X = est, Y = sus, Z = sud.
   Coordonate locale de fațadă: x = de-a lungul fațadei (spre dreapta), y = sus, z = spre stradă. */
function buildCasa(THREE,QS=1){
const parts={}, signs=[];
const S=.095, AX=1014, AY=480, mp=(px,py)=>[(px-AX)*S,(py-AY)*S];   // plan cadastral 1911 -> metri
let seed=7; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

class K{
  constructor(map,curved,cert){this.map=map;this.curved=curved;this.c=cert||'sigur';this.e='ambele'}
  put(mat,g){
    const p=g.attributes.position,n=p.count,uv=new Float32Array(n*2);
    for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=this.map(x,y,z);uv[2*i]=x+z*.8;uv[2*i+1]=y+z*.6;p.setXYZ(i,q[0],q[1],q[2])}
    g.computeVertexNormals();
    const key=mat+'|'+this.c+'|'+this.e;(parts[key]=parts[key]||[]).push({p:p.array,n:g.attributes.normal.array,uv,i:g.index?g.index.array:null});
  }
  tris(mat,pos,idx){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pos),3));if(idx)g.setIndex(idx);this.put(mat,g)}
  seg(l,s=.16){return this.curved?Math.max(1,Math.ceil(Math.abs(l)/s)):1}
  box(mat,x0,x1,y0,y1,z0,z1){const g=new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0,this.seg(x1-x0),1,1);g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);this.put(mat,g)}
  // profil [z,y] extrudat pe x, cu capete închise
  prof(mat,pts,x0,x1,dz=0,dy=0){
    const n=this.seg(x1-x0),pos=[],idx=[];
    for(let j=0;j<pts.length-1;j++)for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;pos.push(x,pts[j][1]+dy,pts[j][0]+dz,x,pts[j+1][1]+dy,pts[j+1][0]+dz)}
    for(let j=0;j<pts.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)*2+i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}
    this.tris(mat,pos,idx);
    const poly=pts.map(p=>new THREE.Vector2(p[0],p[1]));poly.push(new THREE.Vector2(-.05,pts[pts.length-1][1]),new THREE.Vector2(-.05,pts[0][1]));
    const f=THREE.ShapeUtils.triangulateShape(poly,[]);
    for(const [x,s] of [[x0,1],[x1,0]]){const ps=[],ix=[];poly.forEach(v=>ps.push(x,v.y+dy,v.x+dz));
      f.forEach(t=>{const A=poly[t[0]],B=poly[t[1]],C=poly[t[2]],ar=(B.x-A.x)*(C.y-A.y)-(C.x-A.x)*(B.y-A.y);const w=(ar>0)===(s===1);w?ix.push(t[0],t[1],t[2]):ix.push(t[0],t[2],t[1])});
      this.tris(mat,ps,ix)}
  }
  // zid cu goluri {c,w,y0,ys,arch}
  wall(mat,x0,x1,y0,y1,z,ops=[],depth=.38){
    const xs=new Set([x0,x1]);const n=Math.ceil((x1-x0)/(this.curved?.16:4));for(let i=1;i<n;i++)xs.add(x0+(x1-x0)*i/n);
    ops.forEach(o=>{const m=o.arch?18:(this.curved?8:1);for(let i=0;i<=m;i++)xs.add(o.c-(o.arch?Math.cos(Math.PI*i/m)*o.w/2:o.w/2-o.w*i/m))});
    const X=[...xs].sort((a,b)=>a-b).filter((v,i,a)=>!i||v-a[i-1]>1e-5),pos=[],q=(a,b,c,d)=>pos.push(...a,...b,...c,...a,...c,...d);
    const top=(o,x)=>o.arch?o.ys+Math.sqrt(Math.max(0,o.w*o.w/4-(x-o.c)**2)):o.ys;
    for(let i=0;i<X.length-1;i++){const a=X[i],b=X[i+1],m=(a+b)/2,h=ops.filter(o=>Math.abs(m-o.c)<o.w/2).sort((p,r)=>p.y0-r.y0);
      let ya=y0,yb=y0;for(const o of h){if(o.y0>ya+1e-4)q([a,ya,z],[b,yb,z],[b,o.y0,z],[a,o.y0,z]);
        const ta=top(o,a),tb=top(o,b);q([a,ta,z],[b,tb,z],[b,tb,z-depth],[a,ta,z-depth]);if(o.y0>y0)q([a,o.y0,z-depth],[b,o.y0,z-depth],[b,o.y0,z],[a,o.y0,z]);ya=ta;yb=tb}
      q([a,ya,z],[b,yb,z],[b,y1,z],[a,y1,z])}
    ops.forEach(o=>{const l=o.c-o.w/2,r=o.c+o.w/2;q([l,o.y0,z],[l,o.y0,z-depth],[l,o.ys,z-depth],[l,o.ys,z]);q([r,o.y0,z-depth],[r,o.y0,z],[r,o.ys,z],[r,o.ys,z-depth])});
    this.tris(mat,pos);
  }
  // mulură măturată pe arc: profil [r,z]
  arc(mat,cx,cy,prof,a0=0,a1=Math.PI,n=22,sx=1){
    const pos=[],idx=[];prof.forEach((p,j)=>{if(j===prof.length-1)return;const b=pos.length/3;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;for(const r of [p,prof[j+1]])pos.push(cx+Math.cos(a)*r[0]*sx,cy+Math.sin(a)*r[0],r[1])}
      for(let i=0;i<n;i++){const k=b+i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}});this.tris(mat,pos,idx)}
  lathe(mat,pts,x,y,z,seg=10,sy=1){const g=new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1]*sy)),seg);g.translate(x,y,z);this.put(mat,g)}
  blob(mat,x,y,z,rx,ry,rz,rot=0,d=1){let g=d>1?new THREE.SphereGeometry(1,12,8):new THREE.SphereGeometry(1,7,5);g.scale(rx,ry,rz);if(rot)g.rotateZ(rot);g.translate(x,y,z);this.put(mat,g)}
  tube(mat,pts,r,n,s=5,closed=false){const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)),closed);this.put(mat,new THREE.TubeGeometry(c,n||pts.length*3,r,s,closed))}
  cyl(mat,x,y,z,r,l,axis='z',seg=12){const g=new THREE.CylinderGeometry(r,r,l,seg);if(axis==='z')g.rotateX(Math.PI/2);if(axis==='x')g.rotateZ(Math.PI/2);g.translate(x,y,z);this.put(mat,g)}
  poly(mat,pts,z0,z1){ // poligon [x,y] extrudat pe z
    const sh=new THREE.Shape(pts.map(p=>new THREE.Vector2(...p))),g=new THREE.ExtrudeGeometry(sh,{depth:z1-z0,bevelEnabled:false});g.translate(0,0,z0);this.put(mat,g)}
  sign(id,era,x0,x1,y0,y1,z,tilt=0){ // panou cu textură proprie
    const n=this.seg(x1-x0),pos=[],uv=[],idx=[];for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;pos.push(...this.map(x,y0,z),...this.map(x,y1,z+tilt));uv.push(i/n,0,i/n,1)}
    for(let i=0;i<n;i++){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}signs.push({id,era,pos,uv,idx,cert:this.c,ratio:(x1-x0)/(y1-y0)})}
  at(e,c,f){const E=this.e,C=this.c;if(e)this.e=e;if(c)this.c=c;f();this.e=E;this.c=C}
}

const ST='piatra',OR='ornament';
/* ---------- sculptură: volume SDF topite între ele, transformate în plasă (surface nets) ---------- */
const SC={};
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
const cp=(ax,ay,az,bx,by,bz,ra,rb=ra)=>{const dx=bx-ax,dy=by-ay,dz=bz-az,L=dx*dx+dy*dy+dz*dz||1e-9;return(x,y,z)=>{const t=Math.min(1,Math.max(0,((x-ax)*dx+(y-ay)*dy+(z-az)*dz)/L));return Math.hypot(x-ax-t*dx,y-ay-t*dy,z-az-t*dz)-(ra+(rb-ra)*t)}};
const el=(cx,cy,cz,rx,ry,rz,rot=0)=>{const c=Math.cos(rot),s=Math.sin(rot);return(x,y,z)=>{const X=x-cx,Y=y-cy,u=(X*c+Y*s)/rx,v=(-X*s+Y*c)/ry,w=(z-cz)/rz,a=Math.hypot(u,v,w),b=Math.hypot(u/rx,v/ry,w/rz)||1e-9;return a*(a-1)/b}};
const chain=(pts,r)=>pts.slice(1).map((p,i)=>cp(...pts[i],...p,typeof r==='function'?r(i/(pts.length-1)):r,typeof r==='function'?r((i+1)/(pts.length-1)):r));
const spiral=(cx,cy,cz,R,dir,turns=1.6,r=.02,a0=0,n=16)=>chain(Array.from({length:n+1},(_,i)=>{const t=i/n,a=a0+dir*t*turns*Math.PI*2,q=R*(1-.86*t);return[cx+Math.cos(a)*q,cy+Math.sin(a)*q,cz+.02*t]}),t=>r*(1-.35*t));
// frunză de acant: nervură + lobi
const acant=(x,y,z,w,h,d,rot=0)=>{const o=[],c=Math.cos(rot),s=Math.sin(rot),P=(u,v,q)=>[x+u*c-v*s,y+u*s+v*c,z+q];o.push(cp(...P(0,0,0),...P(0,h*.75,d*.55),w*.17,w*.13),cp(...P(0,h*.75,d*.55),...P(0,h*.92,d),w*.13,w*.1));for(let i=0;i<4;i++){const v=h*(.12+.2*i),l=w*(.44-.06*i);for(const e of [-1,1])o.push(cp(...P(0,v,d*.12*i),...P(e*l,v+h*.15,d*.16*i+.004),w*.13,w*.08))}return o};
function sculpt(name,box,res,k,prims,post){if(SC[name])return SC[name];res*=QS;const [x0,y0,z0,x1,y1,z1]=box,nx=Math.ceil((x1-x0)/res)+1,ny=Math.ceil((y1-y0)/res)+1,nz=Math.ceil((z1-z0)/res)+1,F=new Float32Array(nx*ny*nz),id=(i,j,l)=>i+nx*(j+ny*l);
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

const FIG=()=>sculpt('fig',[.1,-1.1,-.02,1.34,.03,.36],.0125,.03,[ // figură alegorică culcată pe arhivoltă
  el(.905,-.29,.15,.085,.12,.08,-.45),el(.82,-.4,.14,.095,.085,.082,.2),cp(.875,-.26,.215,.85,-.275,.21,.036),cp(.935,-.3,.215,.925,-.305,.21,.036),cp(.86,-.2,.14,.99,-.24,.14,.042),
  cp(.94,-.21,.15,.965,-.15,.165,.034),el(.98,-.088,.18,.056,.068,.06,.15),el(1.0,-.06,.155,.074,.066,.074),...[0,1,2,3,4].map(i=>el(.95+.028*i,-.028-.006*Math.abs(i-1),.195-.012*i,.024,.022,.026)),el(1.05,-.075,.14,.036,.04,.038),cp(.95,-.088,.24,.952,-.105,.246,.012),el(.957,-.128,.225,.02,.007,.012),
  cp(.77,-.42,.16,.52,-.21,.22,.075,.05),cp(.52,-.21,.22,.31,-.24,.13,.046,.03),cp(.31,-.24,.13,.2,-.2,.13,.026,.018),
  cp(.75,-.45,.13,.47,-.34,.15,.07,.046),cp(.47,-.34,.15,.25,-.27,.1,.043,.027),cp(.25,-.27,.1,.17,-.25,.1,.024,.018),
  cp(.86,-.21,.17,.75,-.27,.26,.034,.029),cp(.75,-.27,.26,.62,-.19,.27,.027,.021),el(.6,-.18,.27,.028,.02,.018),
  cp(1.0,-.24,.15,1.1,-.36,.18,.034,.028),cp(1.1,-.36,.18,1.13,-.5,.15,.026,.021),
  // aripă: pene suprapuse
  ...[0,1,2,3,4].map(i=>el(1.12+.012*i,-.1-.062*i,.045+.008*i,.135-.012*i,.034,.03,.42-.17*i)),
  // văl căzut peste arc
  el(.72,-.52,.08,.2,.07,.055,-.55),el(.86,-.66,.07,.13,.05,.045,-.95),cp(.62,-.42,.1,.94,-.74,.06,.04,.03),
  // ghirlandă căzătoare
  ...[0,1,2,3,4,5,6].flatMap(i=>[el(1.13+(i%2?.028:-.022),-.55-.072*i,.07,.045-.003*i,.04,.042),el(1.13+(i%2?-.025:.03),-.57-.072*i,.055,.034-.002*i,.034,.034)])],(d,x,y,z)=>cap01(d-.0025*Math.sin(x*70+y*55)*(y<-.38&&x<1.02?1:0),z,-.015));
const CARI=()=>sculpt('cari',[-.24,-.02,-.06,.24,1.26,.34],.0125,.05,[ // cariatidă drapată
  el(0,1.1,.13,.066,.085,.075),el(0,1.14,.11,.082,.07,.08),cp(-.075,1.12,.1,-.07,1.0,.1,.024,.018),cp(.075,1.12,.1,.07,1.0,.1,.024,.018),cp(0,1.105,.2,0,1.085,.212,.013),el(0,1.055,.185,.022,.008,.012),
  cp(0,1.02,.12,0,.95,.11,.038),cp(-.115,.91,.11,.115,.91,.11,.05),el(0,.84,.12,.115,.12,.088),el(-.05,.835,.19,.043,.043,.036),el(.05,.835,.19,.043,.043,.036),el(0,.7,.12,.09,.09,.076),
  el(0,.56,.125,.125,.13,.098),cp(0,.55,.12,0,.08,.115,.118,.095),cp(.04,.52,.16,.055,.28,.185,.075,.05),cp(.055,.28,.185,.05,.05,.14,.05,.045),
  cp(-.15,.91,.11,-.18,.73,.14,.038,.031),cp(-.18,.73,.14,-.05,.65,.215,.03,.024),cp(.15,.91,.11,.18,.73,.14,.038,.031),cp(.18,.73,.14,.05,.66,.22,.03,.024),
  cp(-.13,.62,.15,.1,.5,.2,.035,.03),cp(.1,.5,.2,.15,.2,.13,.03,.022),el(-.045,.02,.19,.032,.02,.05),el(.05,.02,.2,.032,.02,.05)],
  (d,x,y,z)=>{const t=Math.min(1,Math.max(0,(.6-y)/.12))*Math.min(1,Math.max(0,(y-.02)/.05));return cap01(d+t*.011*Math.sin(x*78+Math.sin(y*7)*1.2)+(y>.7&&y<.88?.003*Math.sin(x*60+y*40):0),z,-.05)});
const HEAD=()=>sculpt('head',[-.2,-.27,-.03,.2,.27,.27],.0085,.016,[el(0,-.12,.06,.1,.09,.06), // cap pe cheia de boltă, cu volută dedesubt
  el(0,.03,.1,.085,.11,.1),el(0,-.045,.125,.062,.06,.062),cp(0,.055,.193,0,.005,.214,.012,.019),el(0,-.037,.192,.027,.008,.011),el(0,-.054,.188,.022,.0085,.012),el(0,-.088,.172,.024,.02,.024),
  el(-.043,-.012,.158,.034,.034,.03),el(.043,-.012,.158,.034,.034,.03),el(0,.06,.16,.062,.04,.035),cp(-.062,.062,.175,-.014,.066,.19,.0095),cp(.062,.062,.175,.014,.066,.19,.0095),
  ...Array.from({length:11},(_,i)=>{const a=-.25+i*.365;return el(Math.cos(a)*.108,.045+Math.sin(a)*.125,.09,.04,.034,.045,a)}),...Array.from({length:7},(_,i)=>el(-.075+i*.025,.128-.012*Math.abs(i-3)*.8,.152,.019,.024,.022)),
  cp(-.105,0,.08,-.09,-.12,.07,.03,.018),cp(.105,0,.08,.09,-.12,.07,.03,.018),cp(-.06,-.15,.08,.06,-.15,.08,.035),...acant(0,-.255,.04,.15,.13,.04)],
  (d,x,y,z)=>{const e=s=>Math.hypot((x-s*.036)/1.5,y-.04,(z-.196))-.0125;return cap01(Math.max(d,-e(1),-e(-1)),z,-.02)});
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
const SCON=()=>sculpt('scon',[-.27,-1.05,-.04,.27,.06,1.06],.0165,.024,[ // consola mare în S, cu acant
  ...[-.1,-.035,.035,.1].flatMap(x=>chain([[x,-.95,.05],[x,-.78,.14],[x,-.6,.16],[x,-.44,.24],[x,-.32,.42],[x,-.22,.62],[x,-.12,.78]],t=>.06+.045*t)),
  ...[-1,1].flatMap(s=>[...Array.from({length:15},(_,i)=>{const a=-1.2+i*.62,b=a+.62,q=.17*(1-i/18),w=.17*(1-(i+1)/18);return cp(s*.185,-.17+Math.sin(a)*q,.76+Math.cos(a)*q,s*.185,-.17+Math.sin(b)*w,.76+Math.cos(b)*w,.036)}),...Array.from({length:12},(_,i)=>{const a=2.2-i*.62,b=a-.62,q=.12*(1-i/15),w=.12*(1-(i+1)/15);return cp(s*.17,-.85+Math.sin(a)*q,.12+Math.cos(a)*q,s*.17,-.85+Math.sin(b)*w,.12+Math.cos(b)*w,.024)})]),
  ...[0,1,2,3,4].flatMap(i=>{const t=i/4,y=-.66+.42*t,z=.27+.46*t*t+.02;return[-1,1].flatMap(e=>[cp(e*.03,y,z+.03,e*(.17-.05*t),y+.1,z+.02+.06*t,.045,.036),cp(e*.02,y+.05,z+.05,e*.09,y+.13,z+.09,.034,.028)])}),cp(0,-.7,.24,0,-.3,.68,.05,.05),el(0,-.17,.93,.09,.09,.06),
  (x,y,z)=>{const q=[Math.abs(x)-.2,Math.abs(y-.0)-.05,Math.abs(z-.42)-.44];return Math.hypot(...q.map(a=>Math.max(a,0)))+Math.min(0,Math.max(...q))}],(d,x,y,z)=>cap01(d,z,-.03));

/* ---------- vocabular ornamental ---------- */
function leaf(k,x,y,z,w,h,curl){const pos=[],idx=[],n=6,m=4;for(let i=0;i<=n;i++){const t=i/n,ww=w*(.55+.5*Math.sin(t*2.4))*(t>.85?.6:1),yy=y+h*Math.sin(Math.min(1,t*1.12)*Math.PI/2)*(t>.9?.95:1),zz=z+curl*t*t*t;
  for(let j=0;j<=m;j++){const s=j/m-.5;pos.push(x+s*ww,yy,zz+.03*Math.cos(s*Math.PI*2.4))}}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j;idx.push(a,a+1,a+m+1,a+1,a+m+2,a+m+1)}k.tris(OR,pos,idx)}
function capital(k,x,y,w,h,z,d){k.box(ST,x-w*.46,x+w*.46,y,y+h*.9,z,z+d);k.box(ST,x-w*.53,x+w*.53,y-.05,y,z,z+d+.04);stamp(k,CAPI(),x,y,z+d-.11,w*1.02,h/.6*.96,Math.min(1,.55+w*.5));k.box(ST,x-w*.6,x+w*.6,y+h*.9,y+h,z,z+d+.15)}
function pilaster(k,x,w,y0,y1,z,d=.16,capH=.62){
  k.prof(ST,[[0,0],[d+.09,0],[d+.09,.1],[d+.03,.15],[d+.06,.21],[d,.27],[0,.27]],x-w/2-.05,x+w/2+.05,z,y0);
  k.box(ST,x-w/2,x+w/2,y0+.25,y1-capH,z,z+d);
  const m=y0+(y1-y0)*.31;k.prof(ST,[[0,0],[d+.03,0],[d+.07,.05],[d+.07,.1],[d+.03,.14],[0,.14]],x-w/2-.03,x+w/2+.03,z,m);
  k.box(ST,x-w*.3,x+w*.3,y0+.42,m-.12,z,z+d+.025);
  capital(k,x,y1-capH,w,capH,z,d)}
function mask(k,x,y,z,s=1){stamp(k,HEAD(),x,y,z,s*.95)}
function keystone(k,x,y,z,h=.42,face){k.poly(ST,[[x-.1,y-h/2],[x+.1,y-h/2],[x+.16,y+h/2],[x-.16,y+h/2]],z,z+.1);face?stamp(k,HEAD(),x,y+.02,z+.07,h/.5):stamp(k,CKEY(),x,y-.01,z+.02,h/.68,h/.68,.62)}
function swag(k,x0,x1,y,z,sag=.2,r=.05){const n=Math.max(5,Math.round((x1-x0)/(r*1.35)));for(let i=0;i<=n;i++){const t=i/n,s=Math.sin(t*Math.PI);k.blob(OR,x0+(x1-x0)*t,y-sag*s,z+r*.5+(i%2)*.012,r*(.75+.5*s),r*(.75+.5*s),r*.8)}
  for(const x of [x0,x1]){k.blob(OR,x,y+.03,z+.04,.05,.05,.05);k.blob(OR,x,y-.09,z+.02,.035,.09,.03)}}
function scrollRelief(k,x,y,z,s,dir,r=.024){const p=[];for(let i=0;i<=16;i++){const a=i*.55,q=s*.32*(1-i/19);p.push([x+dir*(s*.35-Math.cos(a)*q),y+Math.sin(a)*q,z+.02])}k.tube(OR,p,r,30,5);k.tube(OR,[[x+dir*s*.03,y,z+.02],[x-dir*s*.25,y-s*.22,z+.02],[x-dir*s*.62,y-s*.2,z+.015]],r*.9,8,5);
  k.blob(OR,x+dir*s*.35,y,z+.02,.035*s*2,.035*s*2,.03);for(let i=0;i<3;i++)k.blob(OR,x-dir*s*(.1+.18*i),y-s*(.1+.03*i)+.05*s,z+.015,.09*s,.04*s,.025,dir*(.7-.2*i))}
const BAL=[[.0,0],[.075,0],[.075,.05],[.045,.08],[.055,.12],[.085,.24],[.07,.36],[.04,.5],[.038,.6],[.06,.64],[.06,.68],[.075,.7],[.075,.75],[0,.75]];
function balustrade(k,x0,x1,y,z,h=.75,step=.23){k.box(ST,x0,x1,y-.14,y,z-.16,z+.13);k.prof(ST,[[-.17,0],[.14,0],[.18,.05],[.18,.11],[.13,.16],[-.17,.16]],x0,x1,z,y+h);k.box(ST,x0,x1,y+h,y+h+.16,z-.17,z);const n=Math.max(1,Math.floor((x1-x0-.06)/step));for(let i=0;i<n;i++)k.lathe(ST,BAL,x0+(i+.5)*(x1-x0)/n,y,z-.01,8,h/.75)}
function pedestal(k,x,w,y,h,z,d=.42){k.box(ST,x-w/2,x+w/2,y,y+h,z-d,z+.06);k.prof(ST,[[0,0],[.06,0],[.13,.06],[.13,.14],[.06,.18],[0,.18]],x-w/2-.05,x+w/2+.05,z,y+h);k.box(ST,x-w/2-.05,x+w/2+.05,y+h,y+h+.18,z-d-.06,z+.02);k.box(ST,x-w*.28,x+w*.28,y+h*.2,y+h*.8,z,z+.085);k.box(ST,x-w/2-.05,x+w/2+.05,y,y+.1,z-d-.04,z+.12)}
function urn(k,x,y,z,s=1){k.lathe(OR,[[0,0],[.16,0],[.16,.06],[.07,.12],[.06,.2],[.17,.32],[.22,.46],[.2,.56],[.13,.62],[.15,.66],[.09,.72],[.05,.84],[.07,.9],[.02,1.02],[0,1.04]].map(p=>[p[0]*s,p[1]*s]),x,y,z,12)}
function obelisk(k,x,y,z,s=1){const g=new THREE.CylinderGeometry(.07*s,.19*s,1.0*s,4,1);g.rotateY(Math.PI/4);g.translate(x,y+.62*s,z);k.put(ST,g);k.box(ST,x-.19*s,x+.19*s,y,y+.13*s,z-.19*s,z+.19*s);k.blob(OR,x,y+1.2*s,z,.085*s,.1*s,.085*s,0,2);k.lathe(OR,[[.03,0],[.015,.12],[0,.2]].map(p=>[p[0]*s,p[1]*s]),x,y+1.27*s,z,6)}
function pediment(k,x,w,y,h,z,d=.22,orn=true){ // fronton triunghiular cu palmetă
  k.poly(ST,[[x-w/2+.08,y],[x+w/2-.08,y],[x,y+h-.06]],z,z+d*.3);k.prof(ST,[[0,-.12],[d*.6,-.12],[d,-.05],[d,0],[0,.02]],x-w/2,x+w/2,z,y);
  const L=Math.hypot(w/2,h);for(const s of [-1,1])for(const [t0,t1,dd] of [[0,.055,d+.05],[.055,.12,d]]){const T=t=>t*L/(w/2),q=[[x+s*(w/2+.04),y-T(t0)+.03],[x,y+h+.03-T(t0)+T(0)],[x,y+h+.03-T(t1)],[x+s*(w/2+.04-(t1-0)*L/h*.6),y+.03]];if(t0===0)q[3]=[x+s*(w/2+.04),y+.03-.001];if(s>0)q.reverse();k.poly(ST,q,z,z+dd)}
  if(orn){const m=Math.min(w/1.35,h/.36);stamp(k,TYMP(),x,y+.02,z+d*.3-.005,m*.8,m*.8,.95);stamp(k,PALM(),x,y+h+.0,z+d*.55,w>2.5?.95:.95)}}
function console_(k,x,y,z,w,h,d,big){stamp(k,SCON(),x,y,z,w/.44,h/1.0,d/.93)}
function ironPanel(k,x0,x1,y,z,h=.85){const F='fier';k.box(F,x0,x1,y+h-.04,y+h,z-.035,z+.035);k.box(F,x0,x1,y+.03,y+.06,z-.018,z+.018);k.box(F,x0,x1,y+h-.15,y+h-.13,z-.012,z+.012);
  const n=Math.max(1,Math.round((x1-x0)/.46)),w=(x1-x0)/n,sp=(cx,cy,R,d,a0,t=1.5)=>{const p=[];for(let j=0;j<=14;j++){const u=j/14,a=a0+d*u*t*Math.PI*2,q=R*(1-.82*u);p.push([cx+Math.cos(a)*q,cy+Math.sin(a)*q,z+.02*u])}k.tube(F,p,.0125,22,4)};
  for(let i=0;i<=n;i++)k.box(F,x0+i*w-.013,x0+i*w+.013,y,y+h,z-.013,z+.013);
  for(let i=0;i<n;i++){const c=x0+(i+.5)*w,m=y+.38;for(const s of [-1,1]){sp(c+s*w*.24,m+.16,w*.2,s,s>0?Math.PI:0);sp(c+s*w*.24,m-.17,w*.2,-s,s>0?Math.PI:0);k.tube(F,[[c+s*w*.04,m+.16,z],[c+s*w*.13,m,z+.03],[c+s*w*.04,m-.17,z]],.0125,8,4);for(const v of [-1,1])k.blob(F,c+s*w*.24,m+v*.165,z+.03,.026,.026,.022);k.blob(F,c+s*w*.36,m,z+.01,.03,.05,.02,s*.6)}
    for(let q=0;q<6;q++){const a=q*Math.PI/3;k.blob(F,c+Math.cos(a)*.045,m+Math.sin(a)*.045,z+.035,.032,.02,.018,a)}k.blob(F,c,m,z+.055,.025,.025,.02);for(let j=0;j<4;j++)k.arc(F,x0+i*w+(j+.5)*w/4,y+h-.085,[[.03,z-.01],[.03,z+.01],[.018,z+.01],[.018,z-.01]],0,Math.PI*2,8)}}
function win(k,c,w,y0,ys,arch,z,o={}){ // tâmplărie de lemn cu geam, perdele și fundal de cameră
  const T=o.mat||'lemn',f=.075,l=c-w/2,r=c+w/2,h=ys-y0;k.box(T,l,l+f,y0,ys,z-.05,z+.05);k.box(T,r-f,r,y0,ys,z-.05,z+.05);k.box(T,l,r,y0,y0+.1,z-.05,z+.06);k.box(T,c-.05,c+.05,y0,ys,z-.04,z+.06);
  const tr=o.tr||(arch?ys-.02:y0+h*.68);k.box(T,l,r,tr-.05,tr+.06,z-.05,z+.075);
  const R=w/2;if(arch){k.arc(T,c,ys,[[R-f,z-.05],[R-f,z+.05],[R,z+.05]],0,Math.PI,18);k.box(T,c-.028,c+.028,ys,ys+R-f,z-.03,z+.045)}else k.box(T,l,r,ys-f,ys,z-.05,z+.05);
  if(!o.door)for(const s of [-1,1]){const m=c+s*w/4;k.box(T,m-w/4+.05,m+w/4-.05,y0+(tr-y0)*.5-.015,y0+(tr-y0)*.5+.015,z-.02,z+.03)}
  const pane=(mat,zz,g=0)=>{const n=16,pos=[],idx=[];if(arch){pos.push(c,ys,zz);for(let i=0;i<=n;i++){const a=Math.PI*i/n;pos.push(c+Math.cos(a)*(R+g),ys+Math.sin(a)*(R+g),zz)}for(let i=1;i<=n;i++)idx.push(0,i,i+1)}const b=pos.length/3,m=k.seg(w);for(let i=0;i<=m;i++){const x=l-g+(w+2*g)*i/m;pos.push(x,y0-g,zz,x,ys,zz)}for(let i=0;i<m;i++){const a=b+2*i;idx.push(a,a+2,a+1,a+1,a+2,a+3)}k.tris(mat,pos,idx)};
  pane('geam',z);pane('camera',z-.75,.6);
  if(!o.noCurt){for(const s of [-1,1]){const pos=[],idx=[],n=14,cw=w*(.2+rnd()*.12);for(let i=0;i<=n;i++){const x=c+s*(w/2-cw*i/n),zz=z-.16+Math.sin(i*2.1)*.03;pos.push(x,y0,zz,x-s*.05*(i/n),arch?tr:ys,zz)}for(let i=0;i<n;i++){const a=2*i;s>0?idx.push(a+2,a,a+1,a+2,a+1,a+3):idx.push(a,a+2,a+1,a+1,a+2,a+3)}k.tris('perdea',pos,idx)}}}
function surround(k,c,w,y0,ys,z,f=.17){k.box(ST,c-w/2-f,c-w/2,y0,ys+f,z,z+.09);k.box(ST,c+w/2,c+w/2+f,y0,ys+f,z,z+.09);k.box(ST,c-w/2-f,c+w/2+f,ys,ys+f,z,z+.09);k.box(ST,c-w/2-f-.03,c-w/2-f+.03,y0,ys+f+.03,z,z+.13);k.box(ST,c+w/2+f-.03,c+w/2+f+.03,y0,ys+f+.03,z,z+.13);k.box(ST,c-w/2-f,c+w/2+f,ys+f-.03,ys+f+.03,z,z+.13)}
const ARCHI=(R,z)=>[[R,z-.02],[R,z+.1],[R+.09,z+.1],[R+.09,z+.14],[R+.18,z+.14],[R+.2,z+.19],[R+.27,z+.19],[R+.27,z-.02]].reverse();
function archOrn(k,c,w,ys,z,o={}){const R=w/2,st=o.st||0;if(st)for(const s of [-1,1])for(const [a,b,t] of [[0,.09,.1],[.09,.19,.14],[.19,.27,.19]])k.box(ST,Math.min(c+s*(R+a),c+s*(R+b)),Math.max(c+s*(R+a),c+s*(R+b)),ys-st,ys,z-.02,z+t);k.arc(ST,c,ys,ARCHI(R,z),0,Math.PI,24);keystone(k,c,ys+R+.17,z+.08,.46,o.face);if(o.fig)for(const s of [-1,1])stamp(k,FIG(),c,Y.ent-.0,z-.01,s*(o.fx||1),1,.95);else if(!o.plain)for(const s of [-1,1])scrollRelief(k,c+s*(R+.2),ys+R*.98,z+.0,.3,s,.02);
  for(const s of [-1,1])if(o.cons!==false){const x=c+s*(R+.14);k.prof(ST,[[0,0],[.2,0],[.26,.06],[.26,.12],[0,.14]],x-.21,x+.21,z,ys-st-.14);stamp(k,CONS(),x,ys-st-.17,z+.02,1.12)}}
function colonnette(k,x,y0,y1,z,r=.115){k.lathe(ST,[[r*1.5,0],[r*1.5,.06],[r*1.15,.1],[r*1.3,.14],[r,.18],[r*.88,y1-y0-.32]],x,y0,z,14);k.box(ST,x-r*1.55,x+r*1.55,y1-.07,y1,z-r*1.55,z+r*1.55);k.lathe(OR,[[r*.9,0],[r*1.05,.03],[r*.92,.06],[r*1.45,.25]],x,y1-.33,z,12);for(const i of [-1,0,1])leaf(k,x+i*r*.85,y1-.3,z+r*.8,r*.95,.16,.05)}

/* ---------- registre orizontale ---------- */
const Y={gf:4.95,dado:5.4,sill:6.25,ent:10.62,cor:12.0};
const CORN=[[.0,11.27],[.09,11.31],[.09,11.38],[.17,11.44],[.17,11.58],[.6,11.62],[.6,11.74],[.68,11.8],[.76,11.94],[.76,12.0],[.7,12.03],[-.5,12.1]];
function entablature(k,x0,x1,z,endL=0,endR=0){
  k.prof(ST,[[.05,0],[.05,.13],[.09,.14],[.09,.26],[.15,.3],[.15,.35],[.04,.37]],x0,x1,z,Y.ent);k.box(ST,x0,x1,Y.ent,11.3,z-.3,z+.04);
  k.prof(ST,CORN,x0-endL,x1+endR,z);
  const L=x1-x0,n=Math.round(L/.54);for(let i=0;i<n;i++){const x=x0+(i+.5)*L/n;k.box(ST,x-.1,x+.1,11.46,11.62,z+.15,z+.55);k.box(ST,x-.085,x+.085,11.39,11.47,z+.14,z+.36);k.cyl(ST,x,11.45,z+.5,.05,.19,'x',8)}
  const m=0;for(let i=0;i<m;i++){const x=x0+(i+.5)*L/m;k.box(ST,x-.05,x+.05,11.3,11.38,z+.05,z+.135)}
  k.box('zinc',x0-endL,x1+endR,12.0,12.045,z+.62,z+.8)}
function band(k,x0,x1,z){ // cornișa parterului, soclul etajului, solbancul
  k.box(ST,x0,x1,4.45,Y.gf,z-.3,z);k.prof(ST,[[.02,0],[.05,0],[.05,.08],[.08,.09],[.08,.18],[.14,.23],[.14,.27],[.02,.29]],x0,x1,z,4.32);k.prof(ST,[[.02,0],[.07,.02],[.07,.12],[.26,.2],[.26,.32],[.34,.38],[.34,.43],[-.02,.47]],x0,x1,z,Y.gf);
  k.prof(ST,[[.02,0],[.12,.02],[.12,.1],[.03,.15]],x0,x1,z,Y.dado);k.prof(ST,[[.02,0],[.08,.03],[.17,.09],[.17,.17],[.03,.21]],x0,x1,z,Y.sill-.21)}
function rust(k,x0,x1,z,y0=.0,y1=4.45,flat){k.box(ST,x0+.02,x1-.02,y0,y1,z-.45,z-.045);k.box('soclu',x0-.05,x1+.05,y0,.72,z-.45,z+.07);k.prof(ST,[[0,0],[.07,0],[.03,.07],[0,.08]],x0-.03,x1+.03,z,.72);const n=9,h=(y1-.8)/n;for(let i=0;i<n;i++){const a=.8+i*h;k.box(ST,x0,x1,a+.018,a+h-.018,z-.45,z)}
  const w=x1-x0;if(w>.45&&!flat){console_(k,(x0+x1)/2,Y.gf,z+.02,Math.min(.4,w*.55),.66,.3)}k.prof(ST,[[0,0],[.05,.02],[.07,.08],[0,.12]],x0-.03,x1+.03,z,4.18);}

/* ---------- vitrine ---------- */
function shop(k,x0,x1,z,o={}){const T=o.mat||'vopsea',w=x1-x0,zz=z-.22;
  const n=Math.max(2,Math.round(w/1.15)),dw=w/n,d=o.door??Math.floor(n/2);
  k.box(T,x0,x1,3.55,4.46,zz-.12,zz+.1);k.box(T,x0,x1,3.42,3.55,zz-.12,zz+.17);
  for(let i=0;i<=n;i++){const x=x0+i*dw;k.box(T,Math.max(x0,x-.055),Math.min(x1,x+.055),0.02,3.5,zz-.08,zz+.08)}
  for(let i=0;i<n;i++){const a=x0+i*dw+.055,b=a+dw-.11,isD=i===d;
    k.box(T,a,b,2.72,2.82,zz-.05,zz+.05);k.tris('geam',quad(k,a,b,2.82,3.42,zz).p,quad(k,a,b,2.82,3.42,zz).i);
    if(isD){const zd=zz-.45;k.box(T,a,b,.05,.62,zd-.03,zd+.03);k.box(T,a+.1,b-.1,.14,.52,zd+.03,zd+.05);k.box(T,a,a+.1,.05,2.72,zd-.03,zd+.03);k.box(T,b-.1,b,.05,2.72,zd-.03,zd+.03);k.box(T,a,b,2.6,2.72,zd-.03,zd+.03);k.box(T,a,b,2.72,2.76,zd,zz);const q=quad(k,a+.1,b-.1,.62,2.6,zd);k.tris('geam',q.p,q.i);k.box(T,a-.03,a,.05,2.72,zd,zz);k.box(T,b,b+.03,.05,2.72,zd,zz);k.blob('alama',b-.05,1.15,zd+.06,.03,.03,.03);k.box('soclu',a,b,0,.12,zz-.5,zz+.25)}
    else{k.box(T,a-.02,b+.02,0,.66,zz-.06,zz+.06);k.box(T,a+.1,b-.1,.12,.54,zz+.06,zz+.085);k.box(T,a-.02,b+.02,.66,.72,zz-.06,zz+.11);const q=quad(k,a,b,.72,2.72,zz);k.tris('geam',q.p,q.i);
      k.box('raft',a,b,.7,.74,zz-1.0,zz-.08);const it=5+Math.floor(rnd()*4);for(let j=0;j<it;j++){const gx=a+.12+rnd()*(b-a-.24),gz=zz-.2-rnd()*.6,gs=.06+rnd()*.09,m='marfa'+(1+Math.floor(rnd()*3));if(o.clocks&&j%2===0){k.cyl('email',gx,1.0+rnd()*1.3,gz,.11+rnd()*.06,.04,'z',16);k.arc('alama',gx,0,[[0,0]],0,0,1)}else if(rnd()<.5)k.box(m,gx-gs,gx+gs,.74,.74+gs*(2+rnd()*4),gz-gs,gz+gs);else k.lathe(m,[[0,0],[gs*.8,0],[gs,.12],[gs*.5,.26],[gs*.55,.32],[0,.33]],gx,.74,gz,10)}
      for(const yy of [1.5,2.15])k.box('raft',a,b,yy,yy+.025,zz-.95,zz-.72);for(let j=0;j<6;j++){const gx=a+.1+rnd()*(b-a-.2),yy=[1.525,2.175][j%2],gs=.05+rnd()*.05;k.box('marfa'+(1+j%3),gx-gs,gx+gs,yy,yy+.14+rnd()*.24,zz-.92,zz-.76)}}}
  k.box('interior',x0-.2,x1+.2,0,4.4,zz-2.6,zz-2.5);k.box('interior',x0-.3,x0-.2,0,4.4,zz-2.6,zz-.5);k.box('interior',x1+.2,x1+.3,0,4.4,zz-2.6,zz-.5);k.box('tavan',x0-.3,x1+.3,3.62,3.7,zz-2.6,zz-.12);k.box('raft',x0,x1,0,.03,zz-2.6,zz-.05)}
function quad(k,x0,x1,y0,y1,z){const n=k.seg(x1-x0),p=[],i=[];for(let j=0;j<=n;j++){const x=x0+(x1-x0)*j/n;p.push(x,y0,z,x,y1,z)}for(let j=0;j<n;j++){const a=2*j;i.push(a,a+2,a+1,a+1,a+2,a+3)}return{p,i}}
function awning(k,x0,x1,y,z,drop=1.0,out=1.5,mats=['dunga1','dunga2']){const n=Math.round((x1-x0)/.22);for(let i=0;i<n;i++){const a=x0+(x1-x0)*i/n,b=x0+(x1-x0)*(i+1)/n,p=[],ix=[];for(let j=0;j<=6;j++){const t=j/6,yy=y-drop*(t*.75+.25*t*t),zz=z+out*t;p.push(a,yy,zz,b,yy,zz)}for(let j=0;j<6;j++){const q=2*j;ix.push(q,q+2,q+1,q+1,q+2,q+3)}p.push(a,y-drop,z+out,b,y-drop,z+out,b,y-drop-.22,z+out,a,y-drop-.22,z+out,(a+b)/2,y-drop-.29,z+out);const s=14;ix.push(s+3,s+2,s+1,s+3,s+1,s,s+3,s+4,s+2);k.tris(mats[i%2],p,ix)}for(const x of [x0+.04,x1-.04])k.tube('fier',[[x,2.4,z],[x,y-drop,z+out-.03]],.015,2,5)}

/* ---------- travee de etaj ---------- */
function serliana(k,c,z,o={}){ // fereastră tripartită cu arc central și balcon
  const w=1.76,sw=.46,g=.36,ys=9.27,st=.27;return{ops:[{c,w,y0:Y.sill,ys,arch:true},{c:c-w/2-g-sw/2,w:sw,y0:Y.sill,ys:8.6},{c:c+w/2+g+sw/2,w:sw,y0:Y.sill,ys:8.6}],
   draw(){win(k,c,w,Y.sill,ys,true,z-.26,{tr:ys-st});for(const s of [-1,1]){win(k,c+s*(w/2+g+sw/2),sw,Y.sill,8.6,false,z-.26,{noCurt:true});colonnette(k,c+s*(w/2+g/2),Y.sill,8.66,z+.08,.135);k.box(ST,c+s*(w/2+g+sw+.14)-.13,c+s*(w/2+g+sw+.14)+.13,Y.sill,8.66,z,z+.12);
      const a=c+s*(w/2),b=c+s*(w/2+g+sw+.32);k.prof(ST,[[.1,0],[.14,.1],[.14,.18],[.26,.26],[.26,.32],[0,.35]],Math.min(a,b),Math.max(a,b),z,8.66)}
     archOrn(k,c,w,ys+.0,z+.03,{cons:false,face:o.face,st});if(o.balcon!==false)balcony(k,c,4.1,z)}}}
function balcony(k,c,w,z,d=1.0,posts=[0]){const y=Y.dado-.02;k.prof(ST,[[0,-.22],[d-.12,-.22],[d-.06,-.12],[d,-.1],[d+.05,-.02],[d+.05,.03],[0,.05]],c-w/2,c+w/2,z,y);const yy=y+.05;let a=c-w/2+.05;
  for(const p of [...posts,null]){const b=p===null?c+w/2-.05:c+p-.26;ironPanel(k,a,b,yy,z+d-.1);if(p!==null){const x=c+p;k.box(ST,x-.22,x+.22,yy,yy+.92,z+d-.36,z+d);k.prof(ST,[[0,0],[.05,0],[.05,.1],[.0,.16]],x-.27,x+.27,z+d,yy);k.prof(ST,[[0,0],[.05,.02],[.1,.08],[.1,.13],[0,.15]],x-.29,x+.29,z+d,yy+.84);k.box(ST,x-.29,x+.29,yy+.84,yy+.99,z+d-.43,z+d);k.box(ST,x-.13,x+.13,yy+.24,yy+.74,z+d,z+d+.04);a=x+.26}}
  for(const s of [-1,1]){const x=c+s*(w/2-.06);k.box('fier',x-.014,x+.014,yy+.81,yy+.85,z,z+d-.1);for(let i=0;i<8;i++)k.box('fier',x-.01,x+.01,yy,yy+.82,z+.06+i*.11,z+.08+i*.11);console_(k,c+s*(w/2-.5),y-.2,z,.38,.84,d*.86)}}
function pedWin(k,c,z,o={}){const w=o.w||1.4,ys=9.05;return{ops:[{c,w,y0:Y.sill,ys}],draw(){win(k,c,w,Y.sill,ys,false,z-.26);surround(k,c,w,Y.sill,ys,z,.1);
   k.box(ST,c-w/2-.22,c+w/2+.22,ys+.12,ys+.18,z,z+.12);k.box(ST,c-w/2-.16,c+w/2+.16,ys+.18,ys+.5,z,z+.06);stamp(k,GARL(),c,ys+.36,z+.055,(w+.18)/1.14,.95,1);
   for(const s of [-1,1]){const x=c+s*(w/2+.22);k.prof(OR,[[0,0],[.08,.03],[.09,.14],[.15,.26],[.21,.36],[0,.36]],x-.065,x+.065,z,ys+.16);k.cyl(OR,x,ys+.44,z+.14,.055,.15,'x',10);k.blob(OR,x-.0,ys+.02,z+.04,.045,.055,.04,0,2);k.blob(OR,x-.0,ys-.1,z+.035,.032,.045,.032,0,2);k.blob(OR,x,ys-.36,z+.03,.035,.04,.03,0,2)}
   pediment(k,c,w+.58,ys+.62,.47,z,.27)}}}
function strip(k,x,z,w=.56){k.box(ST,x-w/2,x+w/2,Y.sill,Y.ent-.5,z,z+.09);k.prof(ST,[[0,0],[.13,0],[.13,.07],[.1,.14],[0,.16]],x-w/2-.03,x+w/2+.03,z,Y.sill);k.box(ST,x-w/2-.02,x+w/2+.02,6.4,7.5,z,z+.115);k.prof(ST,[[0,0],[.12,0],[.16,.05],[.16,.1],[.1,.13],[0,.13]],x-w/2-.03,x+w/2+.03,z,7.5);capital(k,x,Y.ent-.52,w,.52,z,.09);k.box(ST,x-w/2-.05,x+w/2+.05,Y.dado+.13,Y.sill-.2,z,z+.1)}
function joints(k,x0,x1,z){} // rosturile zidăriei sunt în textură

function hood(k,c,zb,y,o={}){ // lucarnă cu ochi și învelitoare semicilindrică de tablă
  const R=.4;k.wall(ST,c-R-.12,c+R+.12,y,y+.62,zb,[],.1);k.arc(ST,c,y+.62,[[R+.12,zb-.05],[R+.12,zb+.02],[.3,zb+.02]].reverse(),0,Math.PI,18);
  const n=20,p=[c,y+.62,zb-.02],ix=[];for(let i=0;i<=n;i++){const a=Math.PI*i/n;p.push(c+Math.cos(a)*(R+.12),y+.62+Math.sin(a)*(R+.12),zb-.02)}for(let i=1;i<=n;i++)ix.push(0,i,i+1);k.tris(ST,p,ix);
  k.arc(ST,c,y+.6,[[.36,zb],[.36,zb+.09],[.27,zb+.09],[.25,zb]],0,Math.PI*2,26);const q=[c,y+.6,zb+.03],iq=[];for(let i=0;i<=n;i++){const a=2*Math.PI*i/n;q.push(c+Math.cos(a)*.27,y+.6+Math.sin(a)*.27,zb+.03)}for(let i=1;i<=n;i++)iq.push(0,i,i+1);k.tris('geamOp',q,iq);
  k.arc('zinc',c,y+.62,[[R+.1,zb+.24],[R+.17,zb+.24],[R+.17,zb-2.6]],-.25,Math.PI+.25,20);k.arc('zinc',c,y+.62,[[R+.1,zb-2.6],[R+.1,zb+.24]],-.25,Math.PI+.25,20);
  for(const s of [-1,1])k.box('zinc',c+s*(R+.06)-.05,c+s*(R+.06)+.05,y,y+.62,zb-2.4,zb);k.lathe('zinc',[[.05,0],[.07,.06],[.025,.14],[.045,.2],[0,.55]],c,y+.62+R+.16,zb+.12,8)}
function chimney(k,x,y,z,h=1.6,w=1.25){k.box('tencuiala',x-w/2,x+w/2,y,y+h,z-.34,z+.34);k.box('tencuiala',x-w/2-.07,x+w/2+.07,y+h-.34,y+h-.24,z-.4,z+.4);k.box('tencuiala',x-w/2-.12,x+w/2+.12,y+h,y+h+.14,z-.46,z+.46);k.box('tencuiala',x-w/2+.08,x+w/2-.08,y+h+.14,y+h+.3,z-.26,z+.26);k.box('negru',x-w/2+.16,x+w/2-.16,y+h+.29,y+h+.305,z-.16,z+.16)}
/* ---------- corpuri ---------- */
const Zp=.2; // rezalit
function ressaut(k,x,w,z,d){k.prof(ST,[[.05,0],[.05,.13],[.09,.14],[.09,.26],[.15,.3],[.15,.35],[.04,.37]],x-w/2-.08,x+w/2+.08,z+d-.04,Y.ent);k.box(ST,x-w/2-.06,x+w/2+.06,Y.ent,11.28,z,z+d+.02);k.box(ST,x-w/2-.12,x+w/2+.12,11.62,12.0,z,z+d+.62)}
function pavilion(k,x0,x1,o={}){const c=(x0+x1)/2,z=Zp,L=x1-x0,sg=o.corner||0,ser=serliana(k,c,z,{face:true});
  k.wall(ST,x0,x1,Y.gf,Y.ent,z,ser.ops);ser.draw();band(k,x0,x1,z);
  for(const s of [-1,1]){const pw=s===sg?.98:.74,x=c+s*(L/2-pw/2-.04),d=s===sg?.24:.17;pilaster(k,x,pw,Y.sill,Y.ent,z,d);ressaut(k,x,pw,z,d);
    k.box(ST,x-pw/2-.08,x+pw/2+.08,Y.dado+.12,Y.sill-.2,z,z+d+.05);k.prof(ST,[[0,0],[d+.12,0],[d+.12,.06],[d+.06,.12],[0,.14]],x-pw/2-.1,x+pw/2+.1,z,Y.dado+.12);k.prof(ST,[[0,0],[d+.07,0],[d+.14,.07],[d+.14,.15],[0,.18]],x-pw/2-.1,x+pw/2+.1,z,Y.sill-.18);k.prof(ST,[[0,0],[d+.26,.06],[d+.34,.18],[d+.34,.24],[0,.3]],x-pw/2-.12,x+pw/2+.12,z,5.1);
    // pandantivele dintre arc și pilastru
    const xi=c+s*1.72;stamp(k,PEND(),xi,Y.ent-.17,z+.01,1.6,1.12,1.4);k.box(ST,xi-.2,xi+.2,Y.ent-.09,Y.ent-.02,z,z+.07);
    if(s===sg)stamp(k,ROZ(),x+(-s)*.28,4.77,z+.0,.62)}
  entablature(k,x0,x1,z,.1,.1);
  const y=12.06,h=.95,zz=z-.02;for(const s of [-1,1]){const pw=s===sg?.86:.6,e=L/2-pw/2-.06;pedestal(k,c+s*e,pw,y,h+.1,zz+(s===sg?.12:0));obelisk(k,c+s*e,y+h+.28,zz-.18,.78);pedestal(k,c+s*1.42,.34,y,h,zz);balustrade(k,Math.min(c+s*1.59,c+s*(e-pw/2)),Math.max(c+s*1.59,c+s*(e-pw/2)),y+.14,zz-.06,.66)}
  k.box(ST,c-1.25,c+1.25,y,y+h+.1,zz-.35,zz);k.box(ST,c-1.12,c+1.12,y+.1,y+.16,zz,zz+.05);k.box(ST,c-1.12,c+1.12,y+h-.06,y+h,zz,zz+.05);stamp(k,CART(),c,y+.54,zz,.98,1.0,1.1);
  k.box(ST,c-1.5,c+1.5,y+h+.02,y+h+.12,zz-.35,zz+.12);pediment(k,c,3.1,y+h+.14,.72,zz-.3,.42);k.box('zinc',c-.9,c+.9,y+h+.1,y+h+.2,zz-1.2,zz-.3);
  rust(k,x0,x0+.95,z,0,4.4,sg===-1);rust(k,x1-.95,x1,z,0,4.4,sg===1)}
function winRow(k,x0,x1,n,dorm=true){const w=(x1-x0)/n,ws=[];for(let i=0;i<n;i++)ws.push(pedWin(k,x0+(i+.5)*w,0));k.wall(ST,x0,x1,Y.gf,Y.ent,0,ws.flatMap(a=>a.ops));ws.forEach(a=>a.draw());for(let i=0;i<=n;i++)strip(k,x0+i*w+(i===0?.15:i===n?-.15:0),0,i&&i<n?.56:.28);band(k,x0,x1,0);entablature(k,x0,x1,0);if(dorm)for(let i=0;i<n;i++)hood(k,x0+(i+.5)*w,-.95,12.3)}

function central(k,x0,x1){ // rezalitul central de pe Str. Doamnei, cu gangul de acces
  const c=(x0+x1)/2,z=.12,b=4.55,ser=serliana(k,c,z,{face:true}),w=1.72,ys=9.27,st=.27,ops=[...ser.ops];for(const s of [-1,1])ops.push({c:c+s*(b+.55),w,y0:Y.sill,ys,arch:true});
  k.wall(ST,x0,x1,Y.gf,Y.ent,z,ops);ser.draw();for(const s of [-1,1]){win(k,c+s*(b+.55),w,Y.sill,ys,true,z-.26,{tr:ys-st});archOrn(k,c+s*(b+.55),w,ys,z+.02,{face:true,st})}band(k,x0,x1,z);
  for(const s of [-1,1]){pilaster(k,c+s*2.52,1.0,Y.sill,Y.ent,z,.17);ressaut(k,c+s*2.52,1.0,z,.13);k.box(ST,c+s*2.52-.56,c+s*2.52+.56,Y.dado+.12,Y.sill-.2,z,z+.18);stamp(k,ROZ(),c+s*2.52,8.15,z+.16,1.25);stamp(k,ROZ(),c+s*2.52,7.72,z+.16,1.0);
    const xe=(x1-x0)/2-.55;pilaster(k,c+s*xe,.95,Y.sill,Y.ent,z,.17);ressaut(k,c+s*xe,.95,z,.13);k.box(ST,c+s*xe-.53,c+s*xe+.53,Y.dado+.12,Y.sill-.2,z,z+.18);for(const q of [1.62,3.5,6.45])stamp(k,PEND(),c+s*q,Y.ent-.14,z+.01,1.45,1.0,1.3)}
  entablature(k,x0,x1,z,.08,.08);const y=12.06,zz=z;
  for(const s of [-1,1]){pedestal(k,c+s*((x1-x0)/2-.35),.58,y,1.05,zz);obelisk(k,c+s*((x1-x0)/2-.35),y+1.23,zz-.18,1);pedestal(k,c+s*2.55,.5,y,1.05,zz);urn(k,c+s*2.55,y+1.23,zz-.18,.8);pedestal(k,c+s*5.55,.5,y,1.05,zz);urn(k,c+s*5.55,y+1.23,zz-.18,.8);
    for(const [p,q] of [[1.4,2.3],[2.8,5.3],[5.8,(x1-x0)/2-.64]])balustrade(k,Math.min(c+s*p,c+s*q),Math.max(c+s*p,c+s*q),y+.14,zz-.06,.68)}
  // edicula cu fereastră arcuită
  const ew=1.95,eh=2.35,ey=y;k.wall(ST,c-ew/2,c+ew/2,ey,ey+eh,zz+.05,[{c,w:.82,y0:ey+.62,ys:ey+1.72,arch:true}],.3);win(k,c,.82,ey+.62,ey+1.72,true,zz-.15,{noCurt:true});k.arc(ST,c,ey+1.72,ARCHI(.41,zz+.05).map(p=>[.41+(p[0]-.41)*.6,p[1]]),0,Math.PI,18);
  for(const s of [-1,1]){k.box(ST,c+s*(ew/2-.17)-.17,c+s*(ew/2-.17)+.17,ey+.5,ey+eh,zz+.05,zz+.17);k.box(ST,c+s*ew/2-.04,c+s*ew/2+.04,ey,ey+eh,zz-2.4,zz+.05);scrollRelief(k,c+s*(ew/2+.26),ey+.55,zz-.05,.6,s,.05)}
  k.prof(ST,[[0,0],[.16,.02],[.24,.12],[.24,.18],[0,.2]],c-ew/2-.12,c+ew/2+.12,zz+.05,ey+eh-.05);pediment(k,c,ew+.55,ey+eh+.17,.62,zz+.02,.3);
  {const y0=ey+eh+.17,q=[],r=ew/2+.2;q.push(c-r,y0,zz+.05,c,y0+.68,zz+.05,c,y0+.68,zz-3,c-r,y0,zz-3, c+r,y0,zz+.05,c,y0+.68,zz+.05,c,y0+.68,zz-3,c+r,y0,zz-3);k.tris('zinc',q,[0,1,2,0,2,3,4,6,5,4,7,6])}
  k.lathe(OR,[[.05,0],[.09,.1],[.03,.2],[.07,.32],[0,.55]],c,ey+eh+.82,zz+.05,8);
  // parter: gang carosabil central, două prăvălii laterale
  for(const [a,d] of [[x0,x0+.62],[x1-.62,x1],[c-2.55,c-1.75],[c+1.75,c+2.55],[c-5.4,c-4.9],[c+4.9,c+5.4]])rust(k,a,d,z);
  const gw=3.5,D=16.9;k.at(null,'presupus',()=>{k.box('interior',c-gw/2-.06,c-gw/2,0,4.6,-D,z-.3);k.box('interior',c+gw/2,c+gw/2+.06,0,4.6,-D,z-.3);k.box('tavan',c-gw/2,c+gw/2,4.35,4.45,-D,z-.1);k.box('trotuar',c-gw/2,c+gw/2,.0,.06,-D,z+.1);for(let i=1;i<5;i++)k.box(ST,c-gw/2,c+gw/2,4.1,4.36,-i*3.3-.2,-i*3.3);
    // porți de fier deschise
    for(const s of [-1,1])for(let i=0;i<13;i++)k.box('fier',c+s*(gw/2-.06)-.015,c+s*(gw/2-.06)+.015,.1,3.1+.25*Math.sin(i/12*Math.PI/2),-.35-i*.13,-.32-i*.13);for(const s of [-1,1])for(const yy of [.15,1.2,2.9])k.box('fier',c+s*(gw/2-.06)-.02,c+s*(gw/2-.06)+.02,yy,yy+.05,-1.95,-.3)});
  k.tube('fier',[[c,4.35,-1],[c,3.6,-1]],.012,2,4);k.lathe('felinar',[[.05,0],[.13,.08],[.17,.36],[.06,.46]],c,3.1,-1,6)}

function middle(k,x0,x1){ // corpul median de pe Str. Colței: 2 + fereastră triplă + 2
  const w=2.6,tw=(x1-x0)-4*w,c=(x0+x1)/2,a=[x0+w/2,x0+1.5*w,x1-1.5*w,x1-w/2],ws=a.map(x=>pedWin(k,x,0)),big=pedWin(k,c,0,{w:1.5}),sd=[c-1.72,c+1.72].map(x=>({c:x,w:.78,y0:Y.sill,ys:9.05}));
  k.wall(ST,x0,x1,Y.gf,Y.ent,0,[...ws.flatMap(o=>o.ops),...big.ops,...sd]);ws.forEach(o=>o.draw());big.draw();sd.forEach(o=>{win(k,o.c,o.w,o.y0,o.ys,false,-.26,{noCurt:true});surround(k,o.c,o.w,o.y0,o.ys,0,.12);k.prof(ST,[[0,0],[.1,.05],[.2,.14],[.2,.2],[0,.22]],o.c-.52,o.c+.52,0,9.2);stamp(k,GARL(),o.c,9.72,.01,.62,.8,.8)});
  for(const [x,q] of [[x0+.15,.28],[x0+w,.56],[x0+2*w,.5],[x1-2*w,.5],[x1-w,.56],[x1-.15,.28]])strip(k,x,0,q);band(k,x0,x1,0);balcony(k,c,5.0,0,1.05,[-.95,.95]);for(const s of [-1,1])console_(k,c+s*.85,Y.dado-.24,0,.34,.8,.86);
  entablature(k,x0,x1,0);const y=12.06,zz=0;
  for(const s of [-1,1]){pedestal(k,c+s*2.35,.5,y,1.05,zz);obelisk(k,c+s*2.35,y+1.23,zz-.18,.9);balustrade(k,Math.min(c+s*1.4,c+s*2.1),Math.max(c+s*1.4,c+s*2.1),y+.14,zz-.06,.66)}
  k.box(ST,c-1.4,c+1.4,y,y+1.05,zz-.35,zz);stamp(k,CART(),c,y+.54,zz,1.05,1.0,1.1);pediment(k,c,3.3,y+1.09,.75,zz-.3,.42);
  for(const x of [x0+w*.55,x0+w*1.55,x1-w*1.55,x1-w*.55])hood(k,x,-.95,12.3)}

/* ---------- cadre ---------- */
const u1=[-.8705,.4922],n1=[.4922,.8705],u2=[-.1515,-.9885],n2=[.9885,-.1515],bi=[.8996,.4368],dT=3.72,R=4,TC=[-bi[0]*dT,-bi[1]*dT],tt=[bi[1],-bi[0]];
const W1=new K((x,y,z)=>[-u1[0]*x+n1[0]*z,y,-u1[1]*x+n1[1]*z],false);
const W2=new K((x,y,z)=>[u2[0]*x+n2[0]*z,y,u2[1]*x+n2[1]*z],false);
const cyl=r0=>(x,y,z)=>{const a=x/r0,r=r0+z,c=Math.cos(a),s=Math.sin(a);return[TC[0]+(bi[0]*c+tt[0]*s)*r,y,TC[1]+(bi[1]*c+tt[1]*s)*r]};
const T=new K(cyl(R),true),A=d=>d*Math.PI/180*R;

/* Str. Doamnei (stânga) */
const D=[-55,-48.4,-38.3,-21.8,-11.4,-4.72];
pavilion(W1,D[4],D[5],{corner:1});winRow(W1,D[3],D[4],4);central(W1,D[2],D[3]);
W1.c='simetrie';winRow(W1,D[1],D[2],4);pavilion(W1,D[0],D[1],{corner:-1});W1.c='sigur';
/* Str. Colței (dreapta) */
const C=[4.72,12.3,28.8,36.9];pavilion(W2,C[0],C[1],{corner:-1});middle(W2,C[1],C[2]);pavilion(W2,C[2],C[3],{corner:1});

/* Parter Doamnei */
{const k=W1;shop(k,D[4]+.95,D[5]-.95,Zp,{mat:'lemnInchis',door:2});
 const w=(D[4]-D[3])/4;for(let i=1;i<4;i++)rust(k,D[3]+i*w-.27,D[3]+i*w+.27,0);rust(k,D[3],D[3]+.3,0);rust(k,D[4]-.3,D[4],0);
 for(let i=0;i<4;i++)shop(k,D[3]+i*w+(i?.27:.3),D[3]+(i+1)*w-(i<3?.27:.3),0,{mat:i>1?'verde':'visiniu',door:i%2,clocks:i===3});
 const c=(D[2]+D[3])/2;shop(k,c+2.55,c+4.9,.12,{mat:'lemnInchis',door:1});shop(k,c+5.4,D[3]-.62,.12,{mat:'negru',door:0});k.at(null,'simetrie',()=>{shop(k,c-4.9,c-2.55,.12,{mat:'verde',door:0});shop(k,D[2]+.62,c-5.4,.12,{mat:'lemnInchis',door:1});
 shop(k,D[0]+.95,D[1]-.95,Zp,{mat:'verde',door:1});for(let i=1;i<4;i++)rust(k,D[1]+i*w-.27,D[1]+i*w+.27,0);rust(k,D[1],D[1]+.3,0);rust(k,D[2]-.3,D[2],0);for(let i=0;i<4;i++)shop(k,D[1]+i*w+(i?.27:.3),D[1]+(i+1)*w-(i<3?.27:.3),0,{mat:i%2?'lemnInchis':'visiniu',door:(i+1)%2})});
 k.at('1907',null,()=>{awning(k,D[4]+.6,D[5]-.45,4.75,.35,.95,1.35,['dunga1','dunga3']);awning(k,D[3]+w+.3,D[3]+2*w-.3,3.6,.08,1.1,1.5,['dunga2','dunga2'])});
 const pan=(id,e,a,b,z,m='verde',y0=3.72,y1=4.62,t=.18)=>{k.at(e,null,()=>k.prof(m,[[-.1,y0-.05],[0,y0-.05],[t,y1+.05],[-.1,y1+.05]],a-.05,b+.05,z-.01));k.sign(id,e,a,b,y0,y1,z+.01,t)};
 pan('cometa','1907',D[3]+2*w+.15,D[4]-.1,.12,'verde');pan('rosu','1907',D[3]+.15,D[3]+2*w-.1,.12,'visiniu');pan('croitoria','1907',c+5.3,D[3]-.1,.26,'negru',3.55,4.7);
 pan('marinescu','1936',D[3]+.1,D[4]-.1,.12,'lemnInchis',3.62,4.68);pan('katz','1936',D[4]+1.7,D[5]-1.7,.45,'alb',2.95,3.65,.05);}
/* Parter Colței */
{const k=W2;shop(k,C[0]+.95,C[1]-.95,Zp,{mat:'verde',door:3,clocks:true});const w=2.6,x0=C[1],x1=C[2],c=(x0+x1)/2;
 for(const x of [x0+w,x1-w])rust(k,x-.25,x+.25,0);rust(k,x0,x0+.28,0);rust(k,x1-.28,x1,0);for(const s of [-1,1]){rust(k,c+s*2.62-.27,c+s*2.62+.27,0)}
 shop(k,x0+.28,x0+w-.25,0,{mat:'lemnInchis',door:0});shop(k,x0+w+.25,c-2.89,0,{mat:'verde',door:1});shop(k,c-2.35,c+2.35,0,{mat:'lemnInchis',door:2});shop(k,c+2.89,x1-w-.25,0,{mat:'visiniu',door:0});shop(k,x1-w+.25,x1-.28,0,{mat:'verde',door:1});shop(k,C[2]+.95,C[3]-.95,Zp,{mat:'lemnInchis',door:1});
 k.at('1907',null,()=>{k.prof('alb',[[0,3.58],[.3,3.58],[.5,4.5],[0,4.5]],C[0]+1.0,C[1]-1.0,Zp);awning(k,x0+.35,x0+2*w-.6,4.55,.1,.85,1.0,['dunga1','dunga1']);awning(k,C[2]+1,C[3]-1,4.3,.25,1.0,1.5,['dunga2','dunga1'])});
 k.sign('coltei','1907',C[0]+1.0,C[1]-1.0,3.58,4.5,Zp+.31,.2);k.sign('afis','1907',C[0]+.08,C[0]+.87,1.0,4.3,Zp+.02);k.sign('ceas','1907',C[0]+1.0,C[0]+1.5,1.4,3.3,Zp-.08);
 k.at('1936',null,()=>{k.box('alb',C[0]+1.7,C[0]+3.3,3.0,3.62,Zp+.02,Zp+.05)});k.sign('mutam','1936',C[0]+1.7,C[0]+3.3,3.0,3.62,Zp+.06)}

/* ---------- rotonda de colț ---------- */
{const k=T,e=A(74.5),aw=[A(-42),0,A(42)],W=[1.54,1.72,1.54],pil=[-23.6,23.6,-65.5,65.5].map(A);
 // etaj
 const ops=aw.map((c,i)=>({c,w:W[i],y0:Y.sill,ys:i===1?9.24:9.32,arch:true}));k.wall(ST,-e,e,Y.gf,Y.ent,0,ops);ops.forEach((o,i)=>{win(k,o.c,o.w,o.y0,o.ys,true,-.26,{door:true,tr:8.98});archOrn(k,o.c,o.w,o.ys,.02,{fig:true,face:true,st:o.ys-9.0});for(const s of [-1,1]){const x=o.c+s*(o.w/2+.14);k.box(ST,x-.13,x+.13,Y.sill,8.86,0,.055)}});
 band(k,-e,e,0);pil.forEach(x=>{pilaster(k,x,.46,Y.sill,Y.ent,0,.17);k.box(ST,x-.29,x+.29,Y.dado+.12,Y.sill-.2,0,.14)});
 
 entablature(k,-e,e,0);
 // balconul mare
 {const w=5.1,z=0,d=1.05,y=Y.dado-.02,yy=y+.05;k.prof(ST,[[0,-.24],[d-.14,-.24],[d-.06,-.13],[d,-.1],[d+.06,-.02],[d+.06,.03],[0,.05]],-w/2,w/2,z,y);for(const s of [-1,1]){const x=s*(w/2-.22);k.box(ST,x-.2,x+.2,yy,yy+.95,d-.4,d+.02);k.prof(ST,[[0,0],[.06,.02],[.1,.08],[0,.12]],x-.25,x+.25,d,yy+.9);k.box(ST,x-.25,x+.25,yy+.9,yy+1.02,d-.45,d+.02);k.box(ST,x-.11,x+.11,yy+.2,yy+.72,d,d+.05);k.box(ST,x-.18,x+.18,yy,yy+.8,.0,d-.4);console_(k,s*(w/2-1.15),y-.22,0,.5,1.0,d*.9,true)}
  ironPanel(k,-w/2+.42,w/2-.42,yy,d-.12,.92);k.box('fier',-w/2+.42,w/2-.42,yy+.9,yy+.94,d-.16,d-.06)}
 // parter rotondă
 for(const [a,b] of [[-74.5,-62],[62,74.5]])rust(k,A(a),A(b),0);
 for(const s of [-1,1]){const x=A(s*20);k.box('soclu',x-.42,x+.42,0,1.05,-.4,.1);k.prof(ST,[[0,0],[.1,0],[.13,.05],[.02,.12]],x-.45,x+.45,0,1.05);k.box(ST,x-.36,x+.36,1.1,4.46,-.4,.0);k.prof(ST,[[0,0],[.06,.02],[.1,.1],[0,.14]],x-.42,x+.42,0,4.05);k.box(ST,x-.4,x+.4,4.18,4.5,-.3,.16)}
 shop(k,A(-62),A(-20)-.36,0,{mat:'lemnInchis',door:0});shop(k,A(20)+.36,A(62),0,{mat:'lemnInchis',door:9});shop(k,A(-20)+.36,A(20)-.36,0,{mat:'lemnInchis',door:1});
 for(const a of [-43,0,43])stamp(k,CKEY(),A(a),4.6,.08,1.0);
 for(let i=0;i<26;i++){const x=-e+.95+i*(2*e-1.9)/26;k.box(ST,x+.008,x+(2*e-1.9)/26-.008,3.98,4.33,-.38,.035)}
 for(const [i,a,b] of [['sal1',-61,-26.5],['sal',-14,14],['sal2',26.5,61]])k.sign(i,'1907',A(a),A(b),3.42,3.96,.02);
 for(const s of [-1,1])k.sign('panou','1907',A(s*20)-.3,A(s*20)+.3,1.5,3.95,.03);
 k.at('1936',null,()=>{for(const s of [-1,1])k.prof('lemnInchis',[[-.05,3.62],[.1,3.62],[.42,4.68],[-.05,4.7]],Math.min(A(s*12),A(s*66)),Math.max(A(s*12),A(s*66)),0)});
 k.sign('fier','1936',A(-66),A(-12),3.62,4.68,.11,.33);k.sign('fier','1936',A(12),A(66),3.62,4.68,.11,.33);for(const s of [-1,1])k.sign('cartus','1936',A(s*20)-.34,A(s*20)+.34,1.2,3.6,.03);
 k.at('1907',null,()=>{const x=A(20);k.tube('fier',[[x,3.9,0],[x,4.0,.4],[x,3.85,.75]],.02,10,5);k.lathe('felinar',[[.05,0],[.1,.05],[.17,.48],[.12,.54]],x,3.1,.75,6);k.lathe('fier',[[.2,0],[.2,.03],[.09,.17],[.03,.24],[0,.32]],x,3.63,.75,6);k.lathe('fier',[[0,0],[.06,.03],[.06,.09]],x,3.03,.75,6)});

 // etajul-tambur
 const R2=3.62,kp=new K(cyl(R2),true),k2=new K((x,y,z)=>cyl(R2)(x,y<12.05?y:y<14.7?12.05+(y-12.05)*.81:y-.5,z),true),B=d=>d*Math.PI/180*R2,full=Math.PI*R2;
 k2.prof(ST,[[.06,0],[.2,.02],[.2,.22],[.06,.32]],-full,full,0,12.0);
 const o2=[-46,0,46].map((a,i)=>({c:B(a),w:i===1?1.36:1.18,y0:12.36,ys:14.42}));k2.wall(ST,-full,full,12,14.7,0,o2);
 o2.forEach(o=>{win(k2,o.c,o.w,o.y0,o.ys,false,-.22);surround(k2,o.c,o.w,o.y0,o.ys,0,.16);for(const s of [-1,1])stamp(k2,CONS(),o.c+s*(o.w/2+.3),14.5,.02,.72,.85,.8);k2.prof(ST,[[0,0],[.12,.02],[.18,.08],[0,.12]],o.c-o.w/2-.24,o.c+o.w/2+.24,0,12.25)});
 const ps=[-69,-23,23,69,115,-115,161,-161];
 ps.forEach((a,i)=>{const x=B(a),v=i<4,g=()=>{k2.box(ST,x-.3,x+.3,12.3,14.7,0,.13);if(v){const q=.13;kp.box(ST,x-.2,x+.2,12.33,12.5,q,q+.34);kp.prof(ST,[[0,0],[.35,0],[.38,.04],[.33,.08],[0,.09]],x-.23,x+.23,q,12.42);stamp(kp,CARI(),x,12.5,q+.02,1.0,.98,1.0);
     kp.box(ST,x-.23,x+.23,13.72,13.77,q,q+.3);stamp(kp,CAPI(),x,13.76,q+.1,.46,.68,.72);kp.box(ST,x-.2,x+.2,13.76,14.14,q,q+.16);kp.box(ST,x-.3,x+.3,14.13,14.22,q,q+.36)}};
   i>3?k2.at(null,'presupus',g):g();
   k2.prof(ST,[[0,0],[.3,0],[.33,.1],[.33,.2],[.42,.27],[.42,.36],[.55,.44],[.55,.52],[.6,.6],[.6,.66],[0,.7]],x-.38,x+.38,0,14.7)});
 k2.prof(ST,[[0,0],[.08,0],[.11,.1],[.11,.2],[.19,.27],[.19,.36],[.4,.44],[.4,.52],[.48,.6],[.48,.66],[-.6,.7]],-full,full,0,14.7);
 for(let i=0;i<110;i++){const x=-full+(i+.5)*2*full/110;k2.box(ST,x-.045,x+.045,14.99,15.07,.1,.24)}
 kp.box(ST,-full,full,15.38,15.66,-.17,.1);kp.prof(ST,[[-.6,14.85],[.12,14.85],[.12,14.95],[.04,15],[.04,15.36],[.1,15.42],[-.6,15.45]],-full,full,0);const nn=ps.slice().sort((a,b)=>a-b);nn.forEach((a,i)=>{const x=B(a),b=B(i<7?nn[i+1]:nn[0]+360);kp.box(ST,x-.4,x+.4,14.88,15.42,-.2,.31);pedestal(kp,x,.62,15.4,1.0,.18,.44);obelisk(kp,x,16.55,0,.88);
   const m=(x+b)/2;for(const s of [-1,1])kp.box(ST,m+s*((b-x)/2-.31)-(s>0?.32:0),m+s*((b-x)/2-.31)+(s>0?0:.32),15.4,16.25,-.2,.1);balustrade(kp,x+.63,b-.63,15.76,.02,.46,.19);kp.prof(ST,[[-.1,0],[.16,0],[.2,.06],[.2,.12],[-.1,.16]],x+.31,b-.31,0,16.22);});
 // cupola
 const c0=(m,p,s=72)=>{const g=new THREE.LatheGeometry(p.map(q=>new THREE.Vector2(...q)),s);const K0=new K((x,y,z)=>[TC[0]+x,y,TC[1]+z]);K0.put(m,g)};
 
 c0(ST,[[3.3,15.4],[3.3,16.3],[3.38,16.36],[3.38,16.5],[3.2,16.58]]);
 const dome=[];for(let i=0;i<=22;i++){const t=i/22*Math.PI/2*.8;dome.push([3.26*Math.cos(t)**.92,16.55+2.62*Math.sin(t)])}c0('cupola',dome,96);
 // nervurile discrete ale învelitorii
 for(let j=0;j<8;j++){const a=(j*45+22.5)*Math.PI/180*R2;}
 const top=dome[dome.length-1];c0('zincI',[[top[0]+.05,top[1]-.08],[top[0]+.3,top[1]-.02],[top[0]+.34,top[1]+.08],[top[0]+.16,top[1]+.16],[top[0]+.2,top[1]+.26],[1.0,top[1]+.34],[.92,top[1]+.42]]);
 const y0=top[1]+.4;c0('lanterna',[[.86,y0],[.86,y0+.82]],48);
 for(let j=0;j<10;j++){const a=j*Math.PI/5,K0=new K((x,y,z)=>{const r=.86+z,b=a+x/.86;return[TC[0]+Math.sin(b)*r,y,TC[1]+Math.cos(b)*r]},true);K0.box('lanterna',-.075,.075,y0,y0+.82,0,.07);K0.tris('geamOp',[-.16,y0+.14,.012,.0,y0+.14,.012,.0,y0+.7,.012,-.16,y0+.7,.012].map((v,i)=>i%3===0?v+.27+.08*(v>-.1):v),[0,1,2,0,2,3])}
 c0('zincI',[[.86,y0+.76],[.98,y0+.8],[1.0,y0+.88],[1.2,y0+.96],[1.24,y0+1.04],[1.18,y0+1.1],[.98,y0+1.24],[.66,y0+1.4],[.34,y0+1.52],[.16,y0+1.64],[.12,y0+1.76],[.2,y0+1.84],[.22,y0+1.92],[.1,y0+2.02],[.07,y0+2.12],[.13,y0+2.2],[.12,y0+2.28],[.045,y0+2.38],[.03,y0+2.7],[0,y0+3.25]],48);
 // lucarnele ovale ale cupolei
 for(const a of [-46,0,46,180])k2.at(null,a===180?'presupus':null,()=>{const K0=new K((x,y,z)=>{const t=a*Math.PI/180,c=Math.cos(t),s=Math.sin(t),dx=bi[0]*c+tt[0]*s,dz=bi[1]*c+tt[1]*s,ex=-bi[0]*s+tt[0]*c,ez=-bi[1]*s+tt[1]*c;const X=x*.82,Y1=17.1+(y-17.2)*.82;return[TC[0]+dx*z+ex*X,Y1,TC[1]+dz*z+ez*X]},false,k2.c),z=3.17,y=17.2;
   K0.box(ST,-.72,.72,y-.68,y-.5,z-.7,z+.14);K0.arc(ST,0,y,[[.6,z-.9],[.6,z],[.38,z]].reverse(),0,Math.PI*2,30);K0.arc(ST,0,y,[[.5,z],[.5,z+.13],[.4,z+.13],[.36,z]],0,Math.PI*2,30);
   const n=24,q=[0,y,z-.02],ix=[];for(let i=0;i<=n;i++){const b=2*Math.PI*i/n;q.push(Math.cos(b)*.39,y+Math.sin(b)*.39,z-.02)}for(let i=1;i<=n;i++)ix.push(0,i,i+1);K0.tris('geamOp',q,ix);K0.box('lemn',-.02,.02,y-.38,y+.38,z-.02,z+.02);K0.box('lemn',-.38,.38,y-.02,y+.02,z-.02,z+.02);
   K0.arc('zincI',0,y+.06,[[.58,z+.26],[.68,z+.26],[.7,z-1.6]],.15,Math.PI-.15,18);K0.arc('zincI',0,y+.06,[[.6,z-1.6],[.58,z+.26]],.15,Math.PI-.15,18);
   for(const s of [-1,1]){K0.box(ST,s*.62-.09,s*.62+.09,y-.5,y+.08,z-.6,z+.1);scrollRelief(K0,s*.68,y-.28,z+.08,.34,s,.035);K0.box(ST,s*.64-.13,s*.64+.13,y+.06,y+.16,z-.5,z+.24)}
   keystone(K0,0,y+.62,z+.06,.3);K0.lathe(OR,[[.08,0],[.12,.08],[.04,.16],[.08,.25],[0,.42]],0,y+.76,z+.08,8);swag(K0,-.34,.34,y-.4,z+.12,.1,.035)});
 // burlane la joncțiuni
 for(const s of [-1,1]){const p=s<0?W1.map(D[5]+.06,0,.18):W2.map(C[0]-.06,0,.18);const g=new THREE.CylinderGeometry(.065,.065,11.4,10);g.translate(p[0],5.75,p[2]);new K((x,y,z)=>[x,y,z]).put('zinc',g)}
}

/* ---------- corpurile din curte (forma: planul din 1911; elevația: ipotetică) ---------- */
const G=new K((x,y,z)=>[x,y,z],false,'presupus');
const main=[[510,765],[398,652],[455,612],[530,535],[570,535],[700,450],[705,412],[775,362],[805,325],[800,285],[770,268],[720,285],[612,322],[480,392],[455,308],[590,232],[555,155],[820,108],[955,95],[1014,480]].map(p=>mp(...p));
const rear=[[[455,612],[385,530],[305,572],[252,532],[418,440],[470,440],[530,535]],[[480,392],[415,400],[385,352],[330,345],[318,390],[245,425],[212,375],[410,260],[455,308]],[[470,440],[418,440],[415,400],[480,392]]].map(a=>a.map(p=>mp(...p)));
function area(p){let s=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]});return s/2}
function inset(p,d){const n=p.length,s=area(p)>0?1:-1;return p.map((b,i)=>{const a=p[(i+n-1)%n],c=p[(i+1)%n],e1=[b[0]-a[0],b[1]-a[1]],e2=[c[0]-b[0],c[1]-b[1]],l1=Math.hypot(...e1),l2=Math.hypot(...e2),m1=[-e1[1]/l1*s,e1[0]/l1*s],m2=[-e2[1]/l2*s,e2[0]/l2*s],h=[m1[0]+m2[0],m1[1]+m2[1]],q=Math.max(.35,(h[0]*h[0]+h[1]*h[1])/2);return[b[0]+h[0]*d/q,b[1]+h[1]*d/q]})}
function ring(mat,p,q,y0,y1){const s=area(p)>0;p.forEach((a,i)=>{const j=(i+1)%p.length,b=p[j],c=q[j],d=q[i];const v=[a[0],y0,a[1],b[0],y0,b[1],c[0],y1,c[1],d[0],y1,d[1]];G.tris(mat,v,s?[0,2,1,0,3,2]:[0,1,2,0,2,3])})}
function cap(mat,p,y){const v=p.map(a=>new THREE.Vector2(a[0],a[1])),f=THREE.ShapeUtils.triangulateShape(v,[]),pos=[];p.forEach(a=>pos.push(a[0],y,a[1]));const ix=[];f.forEach(t=>{const A=v[t[0]],B=v[t[1]],C0=v[t[2]],r=(B.x-A.x)*(C0.y-A.y)-(C0.x-A.x)*(B.y-A.y);r>0?ix.push(t[0],t[2],t[1]):ix.push(t[0],t[1],t[2])});G.tris(mat,pos,ix)}
{const a=inset(main,.3),b=inset(main,2.3),c=inset(main,3.5);G.c='simetrie';ring('tabla',inset(main,-.27),a,12.02,12.07);ring('ardezie',a,b,12.05,14.05);ring('tabla',b,c,14.05,14.5);cap('tabla',c,14.5);G.c='presupus'}
function yardWall(q,p,h,blank,gate){const L=Math.hypot(q[0]-p[0],q[1]-p[1]),d=[(q[0]-p[0])/L,(q[1]-p[1])/L],k=new K((x,y,z)=>[p[0]+d[0]*x-d[1]*z,y,p[1]+d[1]*x+d[0]*z],false,'presupus');
  const ops=[],draw=[];if(!blank){const n=Math.floor(L/2.5);for(let i=0;i<n;i++){const c=(i+.5)*L/n;if(gate!=null&&Math.abs(c-gate)<2.4){if(h>8)ops.push({c,w:1.1,y0:6.2,ys:8.4});continue}ops.push({c,w:1.1,y0:1.2,ys:3.4});if(h>8)ops.push({c,w:1.1,y0:6.2,ys:8.5})}if(gate!=null)ops.push({c:gate,w:3.4,y0:0,ys:4.2})}
  k.wall('tencuiala',0,L,0,h,0,ops,.3);ops.forEach(o=>{if(o.w<2){win(k,o.c,o.w,o.y0,o.ys,false,-.2,{noCurt:true});k.box(ST,o.c-.7,o.c+.7,o.y0-.12,o.y0,0,.1);k.box(ST,o.c-.68,o.c+.68,o.ys,o.ys+.16,0,.06)}});k.prof('tencuiala',[[0,0],[.1,.05],[.28,.2],[.3,.32],[0,.36]],0,L,0,h-.34);if(!blank&&h>8)k.prof('tencuiala',[[0,0],[.08,.04],[.08,.16],[0,.2]],0,L,0,5.0)}
const gc=(D[2]+D[3])/2,gp=W1.map(gc,0,-16.8);
main.forEach((p,i)=>{const q=main[(i+1)%main.length];if(i===main.length-1||i===main.length-2)return;const blank=[0,14,15,16,17].includes(i);let g=null;if(i===4){const L=Math.hypot(q[0]-p[0],q[1]-p[1]);g=((gp[0]-q[0])*(p[0]-q[0])+(gp[2]-q[1])*(p[1]-q[1]))/L}yardWall(p,q,12.05,blank,g)});
rear.forEach((r,j)=>{const h=j===2?5.4:6.6;r.forEach((p,i)=>{const q=r[(i+1)%r.length];yardWall(p,q,h,Math.hypot(p[0]-q[0],p[1]-q[1])<3||(j===1&&i===6)||(j===0&&i===3))});const a=r,b=inset(r,j===2?.8:.9);ring('tabla',inset(r,-.25),a,h+.01,h+.02);ring('ardezie',a,b,h,h+1.2);cap('tabla',b,h+1.2)});
{const c=mp(590,428);const K0=new K((x,y,z)=>[c[0]+x,y,c[1]+z],false,'presupus');K0.lathe(ST,[[1.5,0],[1.5,.42],[1.6,.48],[1.6,.56],[1.35,.56],[1.35,.3],[0,.3]],0,0,0,32);K0.lathe(ST,[[.35,.3],[.2,.5],[.14,1.2],[.6,1.45],[.62,1.5],[.12,1.42],[.08,1.9],[0,2.0]],0,0,0,20);K0.lathe('geamOp',[[1.35,.45],[0,.45]],0,0,0,32)}
W1.at(null,'simetrie',()=>{for(const x of [-13.5,-17.5,-20.6,-40,-44.5,-50])chimney(W1,x,13.8,-4.4)});W2.at(null,'simetrie',()=>{for(const x of [13.5,18,23,29.5])chimney(W2,x,13.8,-4.4)});

/* ---------- cadrul urban ---------- */
G.c='context';
const E=new K((x,y,z)=>[x,y,z],false,'context');
{const off=(u,n,a,o)=>[u[0]*a+n[0]*o,u[1]*a+n[1]*o],o1=3.6,o2=4.6,pts=[off(u1,n1,75,-1),off(u1,n1,75,o1)];const s1=off(u1,n1,3.2,o1),s2=off(u2,n2,2.6,o2),ctrl=[s1[0]+(-u1[0])*4.6,s1[1]+(-u1[1])*4.6];for(let i=0;i<=16;i++){const t=i/16;pts.push([(1-t)**2*s1[0]+2*t*(1-t)*ctrl[0]+t*t*s2[0],(1-t)**2*s1[1]+2*t*(1-t)*ctrl[1]+t*t*s2[1]])}pts.push(off(u2,n2,65,o2),off(u2,n2,65,-1));
 const slab=(mat,p,h)=>{const sh=new THREE.Shape(p.map(q=>new THREE.Vector2(q[0],-q[1]))),g=new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);g.translate(0,-h+.001,0);const uv=g.attributes.position;E.put(mat,g)};
 slab('trotuar',[...pts,off(u2,n2,65,-40),off(u1,n1,75,-40)],.16);
 // bordura
 for(let i=1;i<pts.length-2;i++){const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],k=new K((x,y,z)=>[a[0]+d[0]*x-d[1]*z,y,a[1]+d[1]*x+d[0]*z],false,'context'),n=Math.max(1,Math.round(L/1.4));for(let j=0;j<n;j++)k.box('bordura',j*L/n+.006,(j+1)*L/n-.006,-.16,.012,-.3,.02)}
 // colțul de peste drum
 const far=[off(u1,n1,75,17),off(u1,n1,-1,17)];const f2=[off(u1,n1,9,17)];}
{const n=60,r=230,g=new THREE.CircleGeometry(r,n);g.rotateX(-Math.PI/2);g.translate(0,-.155,0);const p=g.attributes.position,uv=[];for(let i=0;i<p.count;i++)uv.push(p.getX(i),p.getZ(i));parts['pavaj|context|ambele']=[{p:p.array,n:g.attributes.normal.array,uv:new Float32Array(uv),i:g.index.array}]}
for(const o of [9.2,10.64,13.0,14.44]){const k=new K((x,y,z)=>[u2[0]*x+n2[0]*z,y,u2[1]*x+n2[1]*z],false,'context');k.box('sina',-55,70,-.17,-.145,o-.03,o+.03);k.box('fier',-55,70,-.17,-.151,o+.03,o+.075)}
function block(ps,h,mat='context'){const w=ps.map(p=>mp(...p)),sh=new THREE.Shape(w.map(q=>new THREE.Vector2(q[0],-q[1]))),g=new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false});g.rotateX(-Math.PI/2);E.put(mat,g);
  const s=area(w)>0?1:-1;w.forEach((p,i)=>{const q=w[(i+1)%w.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L<4)return;const d=[(q[0]-p[0])/L,(q[1]-p[1])/L],k=new K((x,y,z)=>[p[0]+d[0]*x+s*d[1]*z,y,p[1]+d[1]*x-s*d[0]*z],false,'context');k.box(mat,0,L,h-.5,h-.1,-.1,.35);const n=Math.floor(L/2.6);for(let f=0;f<Math.floor(h/4.2);f++)for(let j=0;j<n;j++){const c=(j+.5)*L/n;k.box('contextGol',c-.55,c+.55,1.2+f*4.2,3.4+f*4.2,-.05,.02)}})}
block([[958,88],[822,102],[815,30],[830,-70],[985,-95]],9.4);block([[980,-100],[835,-78],[830,-190],[965,-215]],8.4);
block([[505,770],[393,655],[230,540],[120,640],[420,835]],8.6);block([[415,840],[118,645],[-60,780],[120,940],[240,955]],9.4);
{// Biserica Rusă, siluetă de fundal
 const c=mp(-199,446),K0=new K((x,y,z)=>[c[0]+x,y,c[1]+z],false,'context');K0.box('context',-7,9,0,12,-6,6);K0.lathe('context',[[3.2,0],[3.2,6]],2,12,0,24);const on=(x,z,s,y)=>{K0.lathe('context',[[1.6*s,0],[1.6*s,2.6*s]],x,y,z,16);K0.lathe('contextGol',[[1.7*s,0],[2.3*s,.9*s],[2.35*s,1.7*s],[1.7*s,2.8*s],[.7*s,3.8*s],[.12*s,4.8*s],[0,5*s]],x,y+2.4*s,z,20);K0.box('contextGol',x-.05,x+.05,y+7.2*s,y+9*s,z-.05,z+.05);K0.box('contextGol',x-.4*s,x+.4*s,y+8.2*s,y+8.35*s,z-.05,z+.05)};on(2,0,1.3,18);for(const [x,z] of [[-4,-4],[-4,4],[7,-4],[7,4]])on(x,z,.7,12)}
// felinare stradale
const lamps=[];function lamp(px,pz){lamps.push([px,3.7,pz]);const k=new K((x,y,z)=>[px+x,y,pz+z],false,'context');k.lathe('fier',[[.24,0],[.24,.5],[.17,.6],[.2,.7],[.11,.85],[.075,1.4],[.1,1.5],[.06,1.6],[.05,3.2],[.09,3.25],[.09,3.32],[.04,3.38]],0,0,0,12);k.box('fier',-.34,.34,3.05,3.09,-.02,.02);k.lathe('felinar',[[.09,0],[.21,.52]],0,3.42,0,6);k.lathe('fier',[[.25,0],[.25,.04],[.12,.2],[.04,.26],[.06,.32],[0,.42]],0,3.94,0,6)}
for(const s of [9,24,39]){const p=[u1[0]*s+n1[0]*3.1,u1[1]*s+n1[1]*3.1];lamp(...p)}for(const s of [8,23,38]){const p=[u2[0]*s+n2[0]*4.1,u2[1]*s+n2[1]*4.1];lamp(...p)}
// siluete la scară, 1,70 m
function person(x,z,kind,col,y=0){const k=new K((a,b,c)=>[x+a,y+b,z+c],false,'context');k.e='1907';if(kind==='f'){k.lathe(col,[[.33,.02],[.3,.25],[.22,.7],[.13,1.02]],0,0,0,16);k.lathe('panza',[[.13,1.0],[.19,1.25],[.18,1.38],[.06,1.46]],0,0,0,14);for(const s of [-1,1])k.tube('panza',[[s*.18,1.36,0],[s*.25,1.15,.02],[s*.15,.98,.12]],.05,8,7);k.blob('piele',0,1.57,0,.085,.115,.095,0,2);k.blob(col,0,1.63,-.03,.11,.09,.11,0,2);k.lathe(col,[[.24,1.67],[.24,1.69],[.12,1.7],[.11,1.79],[0,1.8]],0,0,0,16)}
 else{for(const s of [-1,1]){k.tube(col,[[s*.1,.05,0],[s*.09,.5,.01],[s*.08,.88,0]],.075,6,8);k.blob('negru',s*.1,.05,.06,.055,.05,.13);k.tube(col,[[s*.2,1.4,0],[s*.27,1.12,-.02],[s*.23,.86,.07]],.055,8,7);k.blob('piele',s*.23,.82,.08,.04,.06,.04)}k.lathe(col,[[.2,.78],[.17,1.05],[.21,1.32],[.19,1.42],[.07,1.48]],0,0,0,14);k.blob('panza',0,1.36,.13,.05,.1,.04);k.blob('piele',0,1.59,0,.085,.115,.095,0,2);k.lathe('negru',[[.16,1.66],[.165,1.68],[.1,1.69],[.1,1.8],[.06,1.83],[0,1.83]],0,0,0,16)}}
const P=(t,o)=>[bi[0]*o+tt[0]*t,bi[1]*o+tt[1]*t];
person(...P(-1.0,2.6),'m','haina1');person(...P(.3,2.9),'f','haina2');person(...P(5.2,1.2),'m','haina3');person(...P(-6.5,-1.4),'m','haina3');{const q=W1.map(-22,0,2);person(q[0],q[2],'f','haina1')}{const q=W2.map(15,0,2.6);person(q[0],q[2],'m','haina1')}{const q=W2.map(16,0,2.3);person(q[0],q[2],'f','haina3')}
person(...P(-9,10),'m','haina1',-.155);

/* ---------- asamblare ---------- */
const out=[];for(const key in parts){const L=parts[key];let nv=0,ni=0;L.forEach(a=>{nv+=a.p.length/3;ni+=a.i?a.i.length:a.p.length/3});const p=new Float32Array(nv*3),n=new Float32Array(nv*3),uv=new Float32Array(nv*2),ix=new Uint32Array(ni);let v=0,t=0;
  for(const a of L){p.set(a.p,v*3);n.set(a.n,v*3);uv.set(a.uv,v*2);const c=a.p.length/3;if(a.i)for(let j=0;j<a.i.length;j++)ix[t++]=a.i[j]+v;else for(let j=0;j<c;j++)ix[t++]=j+v;v+=c}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(n,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(new THREE.BufferAttribute(ix,1));const [mat,cert,era]=key.split('|');out.push({mat,cert,era,g})}
const sg=signs.map(s=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(s.pos),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(s.uv),2));g.setIndex(s.idx);g.computeVertexNormals();return{id:s.id,era:s.era,g,ratio:s.ratio}});
return{parts:out,signs:sg,lamps,TC,bi,tt,u1,n1,u2,n2,shops:[W1.map(-7.7,2.6,1),W1.map(-14,2.6,1),W1.map(-19.5,2.6,1),W2.map(8.5,2.6,1),W2.map(15,2.6,1),W2.map(20.5,2.6,1),T.map(0,2.6,1)]}
}
if(typeof module!=='undefined')module.exports=buildCasa;
