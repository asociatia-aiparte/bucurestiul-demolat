// hartă de sol: tip de suprafață, înălțime, obstacole, din geometria reală
const T=require('three'),b=require('./site/model.js'),fs=require('fs');const r=b(T,3.2,process.argv[2]==='poz');
const X0=-440,Z0=-660,S=.25,W=3600,H=4000;const hy=new Float32Array(W*H).fill(-9),ty=new Uint8Array(W*H),ob=new Uint8Array(W*H);
const MT={asfalt:1,piatraP:2,trotuar:3,bordura:3,curte:4,iarba:5};
function tri(a,c,d,f){const x0=Math.min(a[0],c[0],d[0]),x1=Math.max(a[0],c[0],d[0]),z0=Math.min(a[2],c[2],d[2]),z1=Math.max(a[2],c[2],d[2]);const i0=Math.max(0,Math.floor((x0-X0)/S)),i1=Math.min(W-1,Math.floor((x1-X0)/S)),j0=Math.max(0,Math.floor((z0-Z0)/S)),j1=Math.min(H-1,Math.floor((z1-Z0)/S));if(i1<i0||j1<j0)return;
 const D=(c[2]-d[2])*(a[0]-d[0])+(d[0]-c[0])*(a[2]-d[2]);const thin=Math.abs(D)<1e-3||(x1-x0)*(z1-z0)<.2;
 if(thin){const P=[a,c,d,a];for(let e=0;e<3;e++){const p=P[e],q=P[e+1],n=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[2]-p[2])/S*1.5));for(let i=0;i<=n;i++){const u=i/n;f(Math.floor((p[0]+(q[0]-p[0])*u-X0)/S),Math.floor((p[2]+(q[2]-p[2])*u-Z0)/S),p[1]+(q[1]-p[1])*u)}}return}
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=X0+(i+.5)*S,z=Z0+(j+.5)*S,u=((c[2]-d[2])*(x-d[0])+(d[0]-c[0])*(z-d[2]))/D,v=((d[2]-a[2])*(x-d[0])+(a[0]-d[0])*(z-d[2]))/D,w=1-u-v;if(u<-1e-6||v<-1e-6||w<-1e-6)continue;f(i,j,u*a[1]+v*c[1]+w*d[1])}}
function geom(p,mat,g,m){if(!['ext','sus','sus1','u50'].includes(p.era))return;const P=g.attributes.position.array,I=g.index.array,e=m&&m.elements,v=k=>{const x=P[3*k],y=P[3*k+1],z=P[3*k+2];return e?[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]]:[x,y,z]};
 for(let t=0;t<I.length;t+=3){const a=v(I[t]),c=v(I[t+1]),d=v(I[t+2]),y0=Math.min(a[1],c[1],d[1]),y1=Math.max(a[1],c[1],d[1]);if(MT[mat]&&y1<.7){tri(a,c,d,(i,j,y)=>{if(i<0||j<0||i>=W||j>=H)return;const k=j*W+i;if(y>hy[k]){hy[k]=y;ty[k]=MT[mat]}})}
  if(y1>.32&&y0<2.2&&!MT[mat])tri(a,c,d,(i,j)=>{if(i>=0&&j>=0&&i<W&&j<H)ob[j*W+i]=1})}}
for(const p of r.parts)geom(p,p.mat,p.g);for(const p of r.insts){if(/^(om|dacia)/.test(p.name)||['frunze','ace'].includes(p.mat))continue;for(const m of p.m)geom(p,p.mat,p.g,m)}
fs.mkdirSync('hm',{recursive:true});fs.writeFileSync('hm/ty',ty);fs.writeFileSync('hm/ob',ob);fs.writeFileSync('hm/hy',Buffer.from(hy.buffer));
const L=[];for(const p of r.insts)if(/^(omS|dacia)/.test(p.name))for(const m of p.m){const e=m.elements;L.push([p.name,e[12],e[13],e[14],Math.atan2(e[2],e[0])])}
const ded={};L.forEach(l=>ded[l.slice(0,4).join()]=l);fs.writeFileSync('hm/obiecte.json',JSON.stringify(Object.values(ded)));fs.writeFileSync('hm/cere.json',JSON.stringify(r.cere));if(r.lampi)fs.writeFileSync('hm/lampi.json',JSON.stringify(r.lampi));console.log('ok',Object.keys(ded).length)
