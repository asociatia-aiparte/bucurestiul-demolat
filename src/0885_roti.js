// ---------- roțile pe pământ: fiecare mașină și tramvai se așază pe solul de sub roți, înclinat după pantă ----------
const SOLV=/^(asfalt|asfaltB|piatraP|bolovan|trotuar|dalaG|curte|iarba|pistaR)$/,VEH=/^(dacia_|tramV$)/;
// dacă locul are bordură sau denivelare, mașina caută alături un loc drept: întâi în lateral, apoi în lungul străzii
const MUT=[0,1.5,-1.5,3.5,-3.5,6,-6].flatMap(f=>[0,.25,-.25,.5,-.5,.8,-.8,1.1,-1.1].map(d=>[d,f]));
function rotiPePamant(out,inn){
  const V=[],PAS=8,C=new Map(),key=(i,j)=>i*100003+j;
  for(const n of new Set(inn.filter(p=>VEH.test(p.name)).map(p=>p.name+'|'+p.era))){const G=inn.filter(p=>p.name+'|'+p.era===n),tr=n.startsWith('tramV');
    // punctele de sprijin: la mașini cele patru roți; la tramvai roțile boghiurilor, de la un capăt la altul
    let y0=1e9,x0=1e9,x1=-1e9;for(const p of G){if(tr?p.mat!=='sina':p.mat!=='cauciuc')continue;const a=p.g.attributes.position.array;for(let i=0;i<a.length;i+=3){y0=Math.min(y0,a[i+1]);x0=Math.min(x0,a[i]);x1=Math.max(x1,a[i])}}
    if(y0>1e8)continue;const P=[];if(tr){for(let i=0;i<=8;i++)for(const z of [-.72,.72])P.push([x0+.35+(x1-x0-.7)*i/8,z])}else for(const x of [-1.335,1.105])for(const z of [-.66,.66])P.push([x,z]);
    G[0].m.forEach((_,i)=>{const M=G.map(p=>p.m[i]);V.push({M,G,P,y0,tr,n,e:M[0].elements||M[0]})})}
  if(!V.length)return;
  const R=v=>v.tr?Math.max(...v.P.map(p=>Math.abs(p[0])))+1:3.2;
  for(const v of V){const r=R(v),e=v.e;for(let i=Math.floor((e[12]-r)/PAS);i<=Math.floor((e[12]+r)/PAS);i++)for(let j=Math.floor((e[14]-r)/PAS);j<=Math.floor((e[14]+r)/PAS);j++)if(!C.has(key(i,j)))C.set(key(i,j),{i,j,t:[]})}
  const L=[...C.values()];for(const p of out){if(!SOLV.test(p.mat)||/azi|nume|u50/.test(p.era))continue;const a=p.g.attributes.position.array,I=p.g.index&&p.g.index.array,n=I?I.length:a.length/3;for(let k=0;k<n;k+=3){const A=3*(I?I[k]:k),B=3*(I?I[k+1]:k+1),D=3*(I?I[k+2]:k+2),ax=a[A],az=a[A+2],bx=a[B],bz=a[B+2],cx=a[D],cz=a[D+2],s=(bx-ax)*(cz-az)-(bz-az)*(cx-ax);if(Math.abs(s)<1e-5)continue;
    const i0=Math.floor(Math.min(ax,bx,cx)/PAS),i1=Math.floor(Math.max(ax,bx,cx)/PAS),j0=Math.floor(Math.min(az,bz,cz)/PAS),j1=Math.floor(Math.max(az,bz,cz)/PAS),T=[ax,a[A+1],az,bx,a[B+1],bz,cx,a[D+1],cz,s];
    if((i1-i0+1)*(j1-j0+1)>60){for(const c of L)if(c.i>=i0&&c.i<=i1&&c.j>=j0&&c.j<=j1)c.t.push(T)}else for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const c=C.get(key(i,j));if(c)c.t.push(T)}}}
  const sol=(x,z,y)=>{const c=C.get(key(Math.floor(x/PAS),Math.floor(z/PAS)));let h=null;if(c)for(const t of c.t){const u=((t[3]-x)*(t[8]-z)-(t[5]-z)*(t[6]-x))/t[9],v=((t[6]-x)*(t[2]-z)-(t[8]-z)*(t[0]-x))/t[9],w=1-u-v;if(u<-1e-4||v<-1e-4||w<-1e-4)continue;const q=u*t[1]+v*t[4]+w*t[7];if(q<y+1.1&&q>y-1.6&&(h===null||q>h))h=q}return h};
  let rest=0;for(const v of V){const e=v.e,l=Math.hypot(e[0],e[2])||1,X=[e[0]/l,e[2]/l],lz=Math.hypot(e[8],e[10])||1,Z=[e[8]/lz,e[10]/lz];let best=null;
    for(const [d,f] of v.tr?[0,2,-2,5,-5,9,-9,14,-14,20,-20,28,-28].map(f=>[0,f]):MUT){const ox=e[12]+Z[0]*d+X[0]*f,oz=e[14]+Z[1]*d+X[1]*f,H=v.P.map(([x,z])=>sol(ox+X[0]*x+Z[0]*z,oz+X[1]*x+Z[1]*z,e[13]));if(H.some(h=>h===null))continue;
      // planul care trece cel mai bine prin punctele de sprijin
      const n=H.length,mx=v.P.reduce((s,p)=>s+p[0],0)/n,mh=H.reduce((s,h)=>s+h,0)/n;let xx=0,xh=0,zz=0,zh=0;v.P.forEach(([x,z],i)=>{xx+=(x-mx)**2;xh+=(x-mx)*(H[i]-mh);zz+=z*z;zh+=z*(H[i]-mh)});const b=xh/xx,c=zh/zz,a=mh-b*mx,er=Math.max(...v.P.map(([x,z],i)=>Math.abs(a+b*x+c*z-H[i])))+Math.max(0,Math.abs(c)-.06)*2;if(!best||er<best.er-.004)best={er,a,b,c,ox,oz};if(er<.012)break}
    if(!best||!v.tr&&best.er>.035){rest++;v.scos=1;continue} // fără sol sub roți: nu se desenează
    const {a,b,c,ox,oz}=best,s1=Math.hypot(1,b),x=[X[0]/s1,b/s1,X[1]/s1];let z=[Z[0],c,Z[1]],q=x[0]*z[0]+x[1]*z[1]+x[2]*z[2];z=z.map((t,i)=>t-q*x[i]);q=Math.hypot(...z);z=z.map(t=>t/q);let y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];if(y[1]<0)y=y.map(t=>-t);
    for(const m of v.M){const E=m.elements||m,k=Math.hypot(E[4],E[5],E[6])||1;for(let i=0;i<3;i++){E[i]=x[i]*l;E[4+i]=y[i]*k;E[8+i]=z[i]*lz}E[12]=ox-y[0]*v.y0*k;E[13]=a-y[1]*v.y0*k-.004;E[14]=oz-y[2]*v.y0*k}v.gol=best.er}
  for(const v of V)if(v.scos)for(const [i,m] of v.M.entries()){const p=v.G[i];p.m=p.m.filter(q=>q!==m)}
  rotiPePamant.raport={vehicule:V.length,fara:rest,V:V.filter(v=>!v.scos).map(v=>({n:v.n,x:v.e[12],z:v.e[14],gol:v.gol}))}}
