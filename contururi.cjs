// Scoate contururile clădirilor din model ca GeoJSON (WGS84).  node contururi.cjs <ieșire> [zona,zona]
// Fiecare clădire desenată cu funcțiile comune lasă conturul ei; clădirile lucrate separat lasă dreptunghiul care le cuprinde.
const fs=require('fs'),vm=require('vm'),T=require('three');
let src=fs.readFileSync(__dirname+'/site/model.js','utf8');
for(const f of ['bloc','blocB','casaO','blocBenzi'])src=src.replace(new RegExp('function '+f+'\\((ps),[^)]*\\)\\{'),m=>{return m+'(globalThis.__C||=[]).push(ps.map(q=>[q[0],q[1]]));'});
const mod={exports:{}};new Function('module','exports','require',src)(mod,mod.exports,require);const B=mod.exports;
const L=vm.runInNewContext(fs.readFileSync(__dirname+'/site/locuri.js','utf8')+';({LOC,GPS})',{window:{},console});
const arie=p=>{let s=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]});return s/2},
 inr=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>z!==b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c},
 dist=(p,x,z)=>inr(p,x,z)?0:Math.min(...p.map((a,i)=>{const b=p[(i+1)%p.length],dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz||1)));return Math.hypot(a[0]+dx*t-x,a[1]+dz*t-z)})),
 cen=p=>{let A=0,X=0,Z=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length],k=a[0]*b[1]-b[0]*a[1];A+=k;X+=(a[0]+b[0])*k;Z+=(a[1]+b[1])*k});return A?[X/3/A,Z/3/A]:p[0]},
 ll=(x,z)=>{const g=L.GPS(x,z);return[+g[1].toFixed(7),+g[0].toFixed(7)]},
 inel=p=>{const q=(arie(p)<0?p:[...p].reverse()).map(a=>ll(a[0],a[1]));q.push(q[0]);return[q]};
const Z=(process.argv[3]||'baza,uranus,est,dudesti,sud,vac,mos,gri,enei,cot,pan,cal,obo,rah,cra,gra,alb').split(','),C=[];
for(const z of Z){globalThis.__C=[];const r=B(T,8,0,z==='baza'?undefined:z);for(const p of globalThis.__C)if(p.length>2&&Math.abs(arie(p))>12)C.push({z,p,t:'contur'});for(const u of r.uoc||[]){const q=u[2];C.push({z,p:[q[0],q[1],q[3],q[2]],t:'dreptunghi'})}}
const F=[],folosit=new Set();
for(const l of L.LOC){let b=null;for(const c of C){const d=dist(c.p,l.x,l.y),a=Math.abs(arie(c.p));if(d>12||a>9000)continue;const s=d*1000+a+(c.t==='contur'?0:200);if(!b||s<b.s)b={s,c,d}}
 const pr={id:l.id,nume:l.n,stare:{d:'demolat',m:'mutat'}[l.st]||'există',an:l.an||null,demolat:l.st==='d'?l.cand||null:null,zona:l.z,centru:[+l.gps[0].toFixed(6),+l.gps[1].toFixed(6)],precizie_m:l.pr};
 if(b){folosit.add(b.c);F.push({type:'Feature',id:l.id,properties:{...pr,forma:b.c.t},geometry:{type:'Polygon',coordinates:inel(b.c.p)}})}else F.push({type:'Feature',id:l.id,properties:{...pr,forma:'punct'},geometry:{type:'Point',coordinates:ll(l.x,l.y)}})}
const meta={licenta:'CC BY-SA 4.0',sistem:'WGS84',an_model:'1975-1985, după zonă'};
const O=process.argv[2];fs.writeFileSync(O+'/locuri.geojson',JSON.stringify({type:'FeatureCollection',...meta,features:F},null,1));
const G=[];let n=0;for(const c of C)if(c.t==='contur'&&!folosit.has(c)){const k=cen(c.p),g=L.GPS(k[0],k[1]);G.push({type:'Feature',id:++n,properties:{zona:c.z,centru:[+g[0].toFixed(6),+g[1].toFixed(6)],arie_m2:Math.round(Math.abs(arie(c.p)))},geometry:{type:'Polygon',coordinates:inel(c.p)}})}
if(process.argv[4]==='toate')fs.writeFileSync(O+'/cladiri.geojson',JSON.stringify({type:'FeatureCollection',...meta,features:G}));
const s={};F.forEach(f=>s[f.properties.forma]=(s[f.properties.forma]||0)+1);console.log(F.length,'locuri',s,'|',n,'alte clădiri');console.log('fără contur:',F.filter(f=>f.properties.forma==='punct').map(f=>f.id).join(' '));
fs.writeFileSync('/tmp/mari.txt',F.filter(f=>f.geometry.type==='Polygon').map(f=>{const c=f.geometry.coordinates[0],X=c.map(a=>a[0]*79480),Y=c.map(a=>a[1]*111200);return f.id+' '+f.properties.forma+' '+Math.round(Math.max(...X)-Math.min(...X))+'x'+Math.round(Math.max(...Y)-Math.min(...Y))}).join('\n'));
