/* Așezămintele Brâncovenești: geometrie procedurală, în metri. X = est, Y = sus, Z = sud. */
function buildSpital(THREE,QS=1){
const parts={},insts={},signs=[],prefab={};let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const ST='piatra',OR='ornament',V3=THREE.Vector3;
const CEL=170;let ERA='ext',ZONE=0;
const ICUT=new Uint16Array(36);for(let f=0;f<6;f++)[0,1,2,1,3,2].forEach((v,k)=>ICUT[f*6+k]=f*4+v);
// normalele vârfurilor, calculate direct pe vectori (același rezultat ca în three.js)
function normale(P,I){const N=new Float32Array(P.length),m=I?I.length:P.length/3;
  for(let t=0;t<m;t+=3){const a=3*(I?I[t]:t),b=3*(I?I[t+1]:t+1),c=3*(I?I[t+2]:t+2),bx=P[b],by=P[b+1],bz=P[b+2],ux=P[c]-bx,uy=P[c+1]-by,uz=P[c+2]-bz,vx=P[a]-bx,vy=P[a+1]-by,vz=P[a+2]-bz,x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;
    if(I){const ax=N[a]+x,ay=N[a+1]+y,az=N[a+2]+z,ex=N[b]+x,ey=N[b+1]+y,ez=N[b+2]+z,cx=N[c]+x,cy=N[c+1]+y,cz=N[c+2]+z;N[a]=ax;N[a+1]=ay;N[a+2]=az;N[b]=ex;N[b+1]=ey;N[b+2]=ez;N[c]=cx;N[c+1]=cy;N[c+2]=cz}else{N[a]=N[b]=N[c]=x;N[a+1]=N[b+1]=N[c+1]=y;N[a+2]=N[b+2]=N[c+2]=z}}
  for(let i=0;i<N.length;i+=3){const x=N[i],y=N[i+1],z=N[i+2],l=1/(Math.sqrt(x*x+y*y+z*z)||1);N[i]=x*l;N[i+1]=y*l;N[i+2]=z*l}return N}
class K{
  constructor(map,cert='foto',era=ERA,curved=false){this.map=map;this.c=cert;this.e=era;this.curved=curved}
  put(mat,g){ // dreptunghiurile: 4 vârfuri în loc de 6
    if(!g.index&&g.attributes.position.count%6===0){const A=g.attributes.position.array,N=A.length/18;let ok=true;const e=(i,j)=>A[i]===A[j]&&A[i+1]===A[j+1]&&A[i+2]===A[j+2],m=new Uint8Array(N);for(let k=0;k<N&&ok;k++){const o=k*18;if(e(o,o+9)&&e(o+6,o+12))m[k]=1;else if(e(o+3,o+9)&&e(o+6,o+15))m[k]=2;else ok=false}
      if(ok){const q=new Float32Array(N*12),ix=[];for(let k=0;k<N;k++){const o=k*18,w=k*12,b=k*4;for(let c=0;c<9;c++)q[w+c]=A[o+c];const d=o+(m[k]===1?15:12);q[w+9]=A[d];q[w+10]=A[d+1];q[w+11]=A[d+2];m[k]===1?ix.push(b,b+1,b+2,b,b+2,b+3):ix.push(b,b+1,b+2,b+1,b+3,b+2)}g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(q,3));g.setIndex(ix)}}
    this.pune(mat,g.attributes.position.array,g.index?g.index.array:null)}
  // P: vârfuri (Float32Array, modificat pe loc), I: indici sau null, B: fețe de cutie, cu normale cunoscute
  pune(mat,P,I,B){const n=P.length/3,uv=new Float32Array(n*2),N=B?null:normale(P,I),map=this.map;
    for(let i=0;i<n;i++){const a=3*i,x=P[a],y=P[a+1],z=P[a+2];let sus,lat;if(B){const f=i>>2;sus=f===2||f===3;lat=f<2}else{const ax=Math.abs(N[a]),az=Math.abs(N[a+2]);sus=Math.abs(N[a+1])>.75;lat=ax>az}
      uv[2*i]=sus?x:lat?z:x;uv[2*i+1]=sus?z:y;const q=map(x,y,z);P[a]=q[0];P[a+1]=q[1];P[a+2]=q[2]}
    const key=mat+'|'+this.c+'|'+this.e+(ZONE?'|'+Math.floor(P[0]/CEL)+'_'+Math.floor(P[2]/CEL):'');(parts[key]=parts[key]||[]).push({p:P,n:normale(P,I),uv,i:I})}
  tris(mat,pos,idx){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pos),3));if(idx)g.setIndex(idx);this.put(mat,g)}
  seg(l,s=.3){return this.curved?Math.max(1,Math.ceil(Math.abs(l)/s)):1}
  sub(x,y,z){const m=this.map;return new K((a,b,c)=>m(a+x,b+y,c+z),this.c,this.e,this.curved)}
  face(x0,z0,x1,z1,y=0){const L=Math.hypot(x1-x0,z1-z0),dx=(x1-x0)/L,dz=(z1-z0)/L,m=this.map,k=new K((a,b,c)=>m(x0+dx*a-dz*c,b+y,z0+dz*a+dx*c),this.c,this.e);k.L=L;return k}
  as(c,e){const k=new K(this.map,c||this.c,e||this.e,this.curved);k.L=this.L;return k}
  mat4(x,y,z,sx=1,sy=1,sz=1,rot=0){const m=this.map,o=m(x,y,z),p=m(x+.02,y,z),q=m(x-.02,y,z);let a=p[0]-q[0],b=p[1]-q[1],c=p[2]-q[2];const l=1/(Math.sqrt(a*a+b*b+c*c)||1);a*=l;b*=l;c*=l;const C=Math.cos(rot),S=Math.sin(rot),M=new THREE.Matrix4();M.elements=[(a*C+0*S)*sx,(b*C+1*S)*sx,(c*C+0*S)*sx,0,(0*C+a*-S)*sy,(1*C+b*-S)*sy,(0*C+c*-S)*sy,0,(b*0-c*1)*sz,(c*0-a*0)*sz,(a*1-b*0)*sz,0,o[0],o[1],o[2],1];return M}
  // obiect repetat: geometria se construiește o singură dată
  inst(name,fn,x,y,z,sx=1,sy=sx,sz=sx,rot=0){if(!prefab[name]){const z0=ZONE;ZONE=0;const t={};const keep={};for(const k in parts){keep[k]=parts[k];delete parts[k]}fn(new K((a,b,c)=>[a,b,c],'x','x'));for(const k in parts){t[k.split('|')[0]]=merge(parts[k]);delete parts[k]}Object.assign(parts,keep);prefab[name]=t;ZONE=z0}
    const M=this.mat4(x,y,z,sx,sy,sz,rot);for(const m in prefab[name]){const key=[name,m,this.c,this.e].join('|');(insts[key]=insts[key]||[]).push(M)}}
  box(mat,x0,x1,y0,y1,z0,z1){
    if(!this.curved){const fr=Math.fround,w=x1-x0,h=y1-y0,d=z1-z0,cx=(x0+x1)/2,cy=(y0+y1)/2,cz=(z0+z1)/2,X0=fr(fr(-w/2)+cx),X1=fr(fr(w/2)+cx),Y0=fr(fr(-h/2)+cy),Y1=fr(fr(h/2)+cy),Z0=fr(fr(-d/2)+cz),Z1=fr(fr(d/2)+cz);
      if(X0<X1&&Y0<Y1&&Z0<Z1)return this.pune(mat,new Float32Array([X1,Y1,Z1,X1,Y0,Z1,X1,Y1,Z0,X1,Y0,Z0,X0,Y1,Z0,X0,Y0,Z0,X0,Y1,Z1,X0,Y0,Z1,X0,Y1,Z0,X0,Y1,Z1,X1,Y1,Z0,X1,Y1,Z1,X0,Y0,Z1,X0,Y0,Z0,X1,Y0,Z1,X1,Y0,Z0,X0,Y1,Z1,X0,Y0,Z1,X1,Y1,Z1,X1,Y0,Z1,X1,Y1,Z0,X1,Y0,Z0,X0,Y1,Z0,X0,Y0,Z0]),ICUT,true)}
    const g=new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0,this.seg(x1-x0),1,1);g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);this.put(mat,g.toNonIndexed())}
  prof(mat,pts,x0,x1,dz=0,dy=0){const n=this.seg(x1-x0),pos=[],idx=[];
    for(let j=0;j<pts.length-1;j++)for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;pos.push(x,pts[j][1]+dy,pts[j][0]+dz,x,pts[j+1][1]+dy,pts[j+1][0]+dz)}
    for(let j=0;j<pts.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)*2+i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}this.tris(mat,pos,idx);if(this.curved==='full')return;
    const poly=pts.map(p=>new THREE.Vector2(p[0],p[1]));poly.push(new THREE.Vector2(-.05,pts[pts.length-1][1]),new THREE.Vector2(-.05,pts[0][1]));const f=THREE.ShapeUtils.triangulateShape(poly,[]);
    for(const [x,s] of [[x0,1],[x1,0]]){const ps=[],ix=[];poly.forEach(v=>ps.push(x,v.y+dy,v.x+dz));f.forEach(t=>{const A=poly[t[0]],B=poly[t[1]],C=poly[t[2]],ar=(B.x-A.x)*(C.y-A.y)-(C.x-A.x)*(B.y-A.y);((ar>0)===(s===1))?ix.push(t[0],t[1],t[2]):ix.push(t[0],t[2],t[1])});this.tris(mat,ps,ix)}}
  // zid cu goluri {c,w,y0,ys,arch,sag}; sag = arc turtit
  wall(mat,x0,x1,y0,y1,z,ops=[],depth=.38){const xs=new Set([x0,x1]);if(this.curved){const n=this.seg(x1-x0);for(let i=1;i<n;i++)xs.add(x0+(x1-x0)*i/n)}
    ops.forEach(o=>{const m=o.arch||o.sag?16:this.curved?6:1;for(let i=0;i<=m;i++)xs.add(o.c-(o.arch?Math.cos(Math.PI*i/m)*o.w/2:o.w/2-o.w*i/m))});
    const X=[...xs].filter(v=>v>=x0-1e-6&&v<=x1+1e-6).sort((a,b)=>a-b).filter((v,i,a)=>!i||v-a[i-1]>1e-5),pos=[],q=(a,b,c,d)=>pos.push(...a,...b,...c,...a,...c,...d);
    const top=(o,x)=>o.arch?o.ys+Math.sqrt(Math.max(0,o.w*o.w/4-(x-o.c)**2)):o.sag?segY(o,x):o.ys;
    for(let i=0;i<X.length-1;i++){const a=X[i],b=X[i+1],m=(a+b)/2,h=ops.filter(o=>Math.abs(m-o.c)<o.w/2).sort((p,r)=>p.y0-r.y0);let ya=y0,yb=y0;
      for(const o of h){if(o.y0>ya+1e-4)q([a,ya,z],[b,yb,z],[b,o.y0,z],[a,o.y0,z]);const ta=top(o,a),tb=top(o,b);q([a,ta,z],[b,tb,z],[b,tb,z-depth],[a,ta,z-depth]);if(o.y0>y0)q([a,o.y0,z-depth],[b,o.y0,z-depth],[b,o.y0,z],[a,o.y0,z]);ya=ta;yb=tb}q([a,ya,z],[b,yb,z],[b,y1,z],[a,y1,z])}
    ops.forEach(o=>{const l=o.c-o.w/2,r=o.c+o.w/2;q([l,o.y0,z],[l,o.y0,z-depth],[l,o.ys,z-depth],[l,o.ys,z]);q([r,o.y0,z-depth],[r,o.y0,z],[r,o.ys,z],[r,o.ys,z-depth])});this.tris(mat,pos)}
  arc(mat,cx,cy,prof,a0=0,a1=Math.PI,n=22){const pos=[],idx=[];prof.forEach((p,j)=>{if(j===prof.length-1)return;const b=pos.length/3;for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;for(const r of [p,prof[j+1]])pos.push(cx+Math.cos(a)*r[0],cy+Math.sin(a)*r[0],r[1])}
      for(let i=0;i<n;i++){const k=b+i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}});this.tris(mat,pos,idx)}
  // bloc de arc (bolțar) plin
  vous(mat,cx,cy,r0,r1,a0,a1,z0,z1,n=3){const s=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;s.push([cx+Math.cos(a)*r1,cy+Math.sin(a)*r1])}for(let i=n;i>=0;i--){const a=a0+(a1-a0)*i/n;s.push([cx+Math.cos(a)*r0,cy+Math.sin(a)*r0])}this.poly(mat,s,z0,z1)}
  lathe(mat,pts,x,y,z,seg=12){const g=new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),seg);if(seg===4)g.rotateY(Math.PI/4);g.translate(x,y,z);this.put(mat,g)}
  blob(mat,x,y,z,rx,ry,rz,rot=0,d=1){const g=d>1?new THREE.SphereGeometry(1,14,10):new THREE.SphereGeometry(1,8,6);g.scale(rx,ry,rz);if(rot)g.rotateZ(rot);g.translate(x,y,z);this.put(mat,g)}
  tube(mat,pts,r,n,s=6){const c=new THREE.CatmullRomCurve3(pts.map(p=>new V3(...p)));this.put(mat,new THREE.TubeGeometry(c,n||pts.length*3,r,s))}
  cyl(mat,x,y,z,r,l,axis='y',seg=14){const g=new THREE.CylinderGeometry(r,r,l,seg);if(axis==='z')g.rotateX(Math.PI/2);if(axis==='x')g.rotateZ(Math.PI/2);g.translate(x,y,z);this.put(mat,g)}
  poly(mat,pts,z0,z1){const sh=new THREE.Shape(pts.map(p=>new THREE.Vector2(...p))),g=new THREE.ExtrudeGeometry(sh,{depth:z1-z0,bevelEnabled:false});g.translate(0,0,z0);this.put(mat,g)}
  slab(mat,pts,y0,y1){const sh=new THREE.Shape(pts.map(q=>new THREE.Vector2(q[0],-q[1]))),g=new THREE.ExtrudeGeometry(sh,{depth:y1-y0,bevelEnabled:false});g.rotateX(-Math.PI/2);g.translate(0,y0,0);this.put(mat,g)}
  quad(mat,a,b,c,d){this.tris(mat,[...a,...b,...c,...a,...c,...d])}
  sign(id,x0,x1,y0,y1,z){const n=this.seg(x1-x0,.15),pos=[],uv=[],idx=[];for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;pos.push(...this.map(x,y0,z),...this.map(x,y1,z));uv.push(i/n,0,i/n,1)}for(let i=0;i<n;i++){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}signs.push({id,era:this.e,cert:this.c,pos,uv,idx,ratio:(x1-x0)/(y1-y0)})}
}
const segY=(o,x)=>{const h=o.w/2,R=(h*h+o.sag*o.sag)/(2*o.sag);return o.ys+o.sag-R+Math.sqrt(Math.max(0,R*R-(x-o.c)**2))};
function merge(L){let nv=0,ni=0;L.forEach(a=>{nv+=a.p.length/3;ni+=a.i?a.i.length:a.p.length/3});const p=new Float32Array(nv*3),n=new Float32Array(nv*3),uv=new Float32Array(nv*2),ix=new Uint32Array(ni);let v=0,t=0;
  for(const a of L){p.set(a.p,v*3);n.set(a.n,v*3);uv.set(a.uv,v*2);const c=a.p.length/3;if(a.i)for(let j=0;j<a.i.length;j++)ix[t++]=a.i[j]+v;else for(let j=0;j<c;j++)ix[t++]=j+v;v+=c}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(n,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(new THREE.BufferAttribute(ix,1));return g}
const world=(c='context',e=ERA)=>new K((x,y,z)=>[x,y,z],c,e);
const frame=(x0,z0,x1,z1,c,e)=>world(c,e).face(x0,z0,x1,z1);
const area=p=>{let s=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]});return s/2};
function inset(p,d){const n=p.length,s=area(p)>0?1:-1;return p.map((b,i)=>{const a=p[(i+n-1)%n],c=p[(i+1)%n],e1=[b[0]-a[0],b[1]-a[1]],e2=[c[0]-b[0],c[1]-b[1]],l1=Math.hypot(...e1),l2=Math.hypot(...e2),m1=[-e1[1]/l1*s,e1[0]/l1*s],m2=[-e2[1]/l2*s,e2[0]/l2*s],h=[m1[0]+m2[0],m1[1]+m2[1]],q=Math.max(.35,(h[0]*h[0]+h[1]*h[1])/2);return[b[0]+h[0]*d/q,b[1]+h[1]*d/q]})}
