// Scrie bl/poze.json: câte trei vederi în plus pentru fiecare loc (din colțul fațadei, din spate, cu cartierul). Rulează: node unelte/poze.cjs
const fs=require('fs'),vm=require('vm'),path=require('path');process.chdir(fs.existsSync('bl/cadre.json')?'.':path.join(__dirname,'..'));
const T=require(path.resolve('node_modules/three')),B=require(path.resolve('site/model.js')),b=B(T,1,0,'gol');
const c={window:{},Math,Object,console};vm.createContext(c);vm.runInContext(fs.readFileSync('site/locuri.js','utf8')+';this.LOC=LOC',c);
const s=fs.readFileSync('nou/viewer.js','utf8'),i=s.indexOf('PCT={')+4;let j=i,k=0;do{if(s[j]==='{')k++;if(s[j]==='}')k--;j++}while(k);const PCT=eval('('+s.slice(i,j)+')');
const CAD=Object.fromEntries(JSON.parse(fs.readFileSync('bl/cadre.json')).map(q=>[q[0],q]));
const ZP={rahova:'uranus',unirii:'baza','mihai-voda':'uranus+baza',uranus:'uranus',antim:'uranus+sud+baza',cauzasi:'est',dudesti:'dudesti',speranta:'dudesti','1848':'baza',manastire:'vac',mosilor:'mos',grivitei:'gri',enei:'enei',calarasi:'cal',stefan:'obo','rahova-s':'rah','popa-nan':'alb',cotroceni:'cot',pantelimon:'pan',crangasi:'cra',grant:'gra'};
const MAN=fs.existsSync('bl/poze_manual.json')?JSON.parse(fs.readFileSync('bl/poze_manual.json')):{};
const O=[],r1=v=>Math.round(v*10)/10,co=(x,z)=>b.cota(x,z)||0;
for(const l of c.LOC){const q=CAD[l.img],z=q?q[1]:ZP[l.z];let d=q&&!(q[5]?.mod||'').startsWith('int')?[q[2][0]-l.x,q[2][2]-l.y]:PCT[l.id]?[PCT[l.id][0]-l.x,PCT[l.id][1]-l.y]:[1,1];if(Math.hypot(...d)<3)d=[1,1];
 const f=Math.atan2(d[1],d[0]),R=Math.min(70,Math.max(13,l.r)),g=co(l.x,l.y);
 [['a',f+.62,R*2.3+14,R*.95+9,46],['b',f+2.45,R*2.3+16,R*1.1+12,46],['c',f-.45,R*3.2+60,R*1.5+42,44]].forEach(([n,u,D,h,fov])=>{const id=l.id+'-'+n;if(MAN[id]===0)return;if(MAN[id]){O.push([id,...MAN[id]]);return}
  const x=l.x+Math.cos(u)*D,y=l.y+Math.sin(u)*D,cg=Math.max(co(x,y),-4),H=Math.max(g+h,cg+h*.6);O.push([id,z,[r1(x),r1(H-co(x,y)),r1(y)],[l.x,r1(n==='c'?2:Math.min(6,R*.25)),l.y],fov,{R:Math.round(Math.max(110,D*1.7)),el:30,so:52}])})}
fs.writeFileSync('bl/poze.json','['+O.map(q=>JSON.stringify(q)).join(',\n')+']\n');console.log(O.length,'vederi')
