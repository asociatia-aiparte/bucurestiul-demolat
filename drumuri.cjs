// caută ziduri, garduri sau acoperișuri pe carosabil și pe șinele de tramvai, în toate zonele puse una peste alta
const T=require('three'),B=require(process.argv[2]||'./site/model.js'),fs=require('fs');const X0=-2060,Z0=-740,S=.5,W=Math.round(4340/S),H=Math.round(1860/S);
const occ=new Uint8Array(W*H),sina=new Uint8Array(W*H),zone=[undefined,'uranus','est','dudesti','sud'],ZN=['baza','uranus','est','dudesti','sud'],who={},ST=[];
const SOL=/^(asfalt|piatraP|trotuar|bordura|dalaG|curte|iarba|apa|gradena|buciard|pistaR|marcaj|sina|text|txt)/;
zone.forEach((z,zi)=>{const r=B(T,4,0,z),h0=r.cota;for(const s of r.strazi)if(s[2])ST.push([ZN[zi],...s]);
 for(const p of r.parts){if(!['ext','sus','sus1','u76'].includes(p.era))continue;const a=p.g.attributes.position.array,I=p.g.index.array,si=p.mat==='sina';if(SOL.test(p.mat)&&!si)continue;
  for(let i=0;i<I.length;i+=3){const v=[0,1,2].map(k=>[a[3*I[i+k]],a[3*I[i+k]+1],a[3*I[i+k]+2]]);
   if(si){for(let u=0;u<=1;u+=.05){const L=Math.hypot(v[1][0]-v[2][0],v[1][2]-v[2][2]);const x=v[0][0]+(v[1][0]-v[0][0])*u,Z=v[0][2]+(v[1][2]-v[0][2])*u,x2=v[1][0]+(v[2][0]-v[1][0])*u,Z2=v[1][2]+(v[2][2]-v[1][2])*u;for(const [q,w] of [[x,Z],[x2,Z2]]){const c=Math.floor((q-X0)/S),d=Math.floor((w-Z0)/S);if(c>=0&&d>=0&&c<W&&d<H)sina[d*W+c]=1}}continue}
   // secțiune la 1,2 m peste teren
   const y=h0(v[0][0],v[0][2])+1.2,pt=[];for(let k=0;k<3;k++){const p1=v[k],p2=v[(k+1)%3];if((p1[1]>y)!==(p2[1]>y)){const t=(y-p1[1])/(p2[1]-p1[1]);pt.push([p1[0]+(p2[0]-p1[0])*t,p1[2]+(p2[2]-p1[2])*t])}}
   if(pt.length<2)continue;const L=Math.hypot(pt[1][0]-pt[0][0],pt[1][1]-pt[0][1]),n=Math.ceil(L/S*1.5)+1;if(L<.25)continue;for(let k=0;k<=n;k++){const c=Math.floor((pt[0][0]+(pt[1][0]-pt[0][0])*k/n-X0)/S),d=Math.floor((pt[0][1]+(pt[1][1]-pt[0][1])*k/n-Z0)/S);if(c>=0&&d>=0&&c<W&&d<H){occ[d*W+c]=zi+1;who[d*W+c]=p.mat}}}}
 for(const p of r.insts)if(/^(zidA|gard|parapet|stalp|pom|platan|castan|plop|chiosc|banc|cabina)/.test(p.name)&&(p.era==='ext'||p.era==='u76'))for(const m of p.m){const e=m.elements,L=/stalp|pom|platan|castan|plop/.test(p.name)?0:1.2;for(let t=-L;t<=L;t+=.4){const c=Math.floor((e[12]+e[0]*t-X0)/S),d=Math.floor((e[14]+e[2]*t-Z0)/S);if(c>=0&&d>=0&&c<W&&d<H&&!occ[d*W+c]){occ[d*W+c]=zi+1;who[d*W+c]=p.name}}}});
const G={},pune=(k,x,z,w)=>{const g=G[k]=G[k]||{};const c=Math.round(x/20)*20+','+Math.round(z/20)*20;(g[c]=g[c]||{n:0,m:new Set()}).n++;g[c].m.add(w)};
for(let k=0;k<W*H;k++)if(sina[k]&&occ[k])pune('ȘINE / '+ZN[occ[k]-1],X0+(k%W)*S,Z0+Math.floor(k/W)*S,who[k]);
for(const [zn,n,P,w] of ST){const vaz=new Set();for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/L,(b[1]-a[1])/L];for(let s=0;s<=L;s+=.4)for(let o=-w/2+.6;o<=w/2-.6;o+=.4){const x=a[0]+u[0]*s-u[1]*o,z=a[1]+u[1]*s+u[0]*o,c=Math.floor((x-X0)/S),d=Math.floor((z-Z0)/S),k=d*W+c;if(c<0||d<0||c>=W||d>=H||!occ[k]||vaz.has(k))continue;vaz.add(k);pune(zn+' '+n+' ('+w+' m) / '+ZN[occ[k]-1],x,z,who[k])}}}
for(const k in G){console.log('\n'+k);for(const c in G[k])if(G[k][c].n>1)console.log('   ',c,G[k][c].n,[...G[k][c].m].slice(0,7).join())}
fs.writeFileSync('hm/dr_occ',occ);fs.writeFileSync('hm/dr_sina',sina);fs.writeFileSync('hm/dr_st.json',JSON.stringify(ST));
