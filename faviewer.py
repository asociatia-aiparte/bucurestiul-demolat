s=open('viewer_copie_2026-12-30d.js').read()
def r(a,b,c=1):
    global s
    assert s.count(a)>=1,('LIPSA',a[:80]); s=s.replace(a,b,c)
r("const $=i=>document.getElementById(i),st=$('st');\ntry{","""// Modelul 3D: se încarcă abia când deschizi 3D-ul. UI = funcțiile paginii (app.js).
export async function porneste(UI){const $=i=>document.getElementById(i),st=$('st'),rad=Math.PI/180;""")
r("await new Promise(r=>setTimeout(r,60));","")
r("Modelul 3D al spitalului. Trage pentru a roti.","Bucureștiul demolat, model 3D. În modul plimbare folosești săgețile.")
r("buildSpital(THREE,small?3.2:2.3)","buildSpital(THREE,small?4.5:2.3)");r("buildSpital(THREE,small?4:3.2,0,k)","buildSpital(THREE,small?6:3.2,0,k)")
r("R.setPixelRatio(Math.min(devicePixelRatio,small?1.25:1.6))","let PRX=Math.min(devicePixelRatio,small?1.25:1.6);R.setPixelRatio(PRX)")
# locurile fără vedere proprie primesc una, din punctul lor de privit
r("const NE=17,","""const PCT={olteni:[862,50,12],gradina:[19,-1.5,2.3],'pod-mihai':[-600,-552,.2],'pod-hasdeu':[-1345,-679,.2],dambovita:[-861,-640,-1.2],rahovei:[-1008.5,618.5,8],alba:[-791,17,8.5],izvorul:[-1400.8,-231.7,9],schit:[-904,236,6.5],'antim-m':[-611,187,10.5],arsenal:[-1112,-37,8],sinod:[-545,221,7],clopotnita:[-737.3,-455.5,12.5],turla:[-1236,462.6,5.5],malbim:[633,190,7],jitnita:[634.3,46,8],sarbi:[781,289,9],liceu:[322,236,6],camera:[-322,370,12],manuc:[111,-256,6],farmacia:[712,124,5]};
for(const l of LOC)if(l.v<0){const q=PCT[l.id];l.v=V.length;V.push([l.n,v(q[0],b.cota(q[0],q[1])+2.4,q[1]),v(l.x,b.cota(l.x,l.y)+q[2],l.y),62,'ext',l.n,parteXZ(l.x,l.y)])}
function parteXZ(x,z){return x<-470?'uranus':x>385||z>250&&x<330?'est':null}
const NE=17,""")
r("AER=i=>i===11||i===NE||i===NU","AER=i=>!WK.on&&(i===11||i===NE||i===NU)")
r("const RC=[","const EXT=0;const RC=[")
# memorie: normale pe 8 biți, texturi doar unde trebuie, copiile din memorie se eliberează după trimiterea la placa video
r("function pune(b){for(const p of b.parts)add(","const gol=function(){this.array=null};function usor(g,n){const a=g.attributes;if(!g.boundingSphere)g.computeBoundingSphere();g.computeBoundingBox();if(a.normal&&a.normal.array instanceof Float32Array){const s=a.normal.array,k=s.length/3,q=new Int8Array(k*4);for(let i=0;i<k;i++)for(let j=0;j<3;j++)q[4*i+j]=Math.round(s[3*i+j]*127);const t=new THREE.BufferAttribute(q,4,true);t.onUpload(gol);g.setAttribute('normal',t)}if(a.uv){if(!TX[n])g.deleteAttribute('uv');else a.uv.onUpload(gol)}}\nfunction pune(b){for(const p of b.parts)usor(p.g,p.mat),add(")
# mod plimbare: umbre pe o rază fixă
r("const D=Math.min(AER(vi)?","const D=WK.on?95:Math.min(AER(vi)?")
r("if(lf++%4===0)","if(lf++%(WK.on?10:4)===0)")
r("umbreAO(0);arata(C,1)}","if(slab<2){umbreAO(0);arata(C,1)}else arata(C,0)}")
r("let lf=0;","let lf=0,slab=0;")
# navigare
i=s.index("for(const id of ['ve','vu','vs','vi'])$(id).querySelectorAll");j=s.index("const [,p,t,f,s,c]=V[i];",i);s=s[:i]+"if(WK.on)opreste();"+s[j:]
r("$('cap').textContent=c;const jump","UI.cap(c);UI.mod(s.startsWith('int')?'int':'sus');const jump")
r("$('nu').setAttribute('aria-pressed',nume);apply()}const" if "$('nu').setAttribute('aria-pressed',nume);apply()}const" in s else "$('nu').setAttribute('aria-pressed',nume);apply()}","UI.strat('nu',nume);apply()}")
r("const parte=i=>i>=NE&&i<NU?'uranus':i>=NU&&i<NX?'est':null;","const parte=i=>V[i][6]!==undefined?V[i][6]:i>=NE&&i<NU?'uranus':i>=NU&&i<NX?'est':null;const STR=[...b.strazi];")
r("const t0=$('cap').textContent;if(i!=null)$('cap').textContent='Construiesc '+PRT[k].t+', durează câteva secunde…';","UI.lucru('Construiesc '+PRT[k].t+'…');")
r("puneRep(u.repere);PRT[k].g=1;ocupat=false;apply();if(i!=null)go(i,fast);else $('cap').textContent=t0},60)","puneRep(u.repere);STR.push(...u.strazi);PRT[k].g=1;ocupat=false;UI.lucru('');apply();if(typeof i==='function')i();else if(i!=null)go(i,fast)},60)")
r("const e=document.createElement('span');e.textContent=r.t;","const e=document.createElement('button');e.type='button';e.tabIndex=-1;e.textContent=r.t;e.onclick=()=>arataLoc(r.p[0],r.p[2],r.t);")
r("$('re').setAttribute('aria-pressed',x)}","UI.strat('re',x)}")
r("const t=$('ti').getBoundingClientRect(),b0=st.getBoundingClientRect(),c=$('cap').getBoundingClientRect();for(const q of [t,c])L.push(","const b0=st.getBoundingClientRect();for(const q of UI.ocupate())L.push(")
r("$('az').setAttribute('aria-pressed',x);","UI.strat('az',x);")
i=s.index("const btn=(v,i)=>");j=s.index("const NMX=",i);s=s[:i]+s[j:]
i=s.index("$('nz').onclick=()=>{noapte");j=s.index("const zoom=k=>",i)
s=s[:i]+"""
const strat={nz(){noapte=!noapte;UI.strat('nz',noapte);apply()},nu(){nume=!nume;UI.strat('nu',nume);apply()},re(){setRep(!repOn)},az(){setAzi(!aziOn);if(aziOn&&!AER(vi)&&!WK.on)go(NE)},ep(){epoca=epoca==='u76'?'u50':'u76';UI.strat('ep',epoca==='u50');apply()},ce(){cert=!cert;UI.strat('ce',cert);apply()}};
"""+s[j:]
r("tw=null;reset()};$('zp').onclick=()=>zoom(.8);$('zo').onclick=()=>zoom(1.25);","tw=null;reset()};")
i=s.index("let seen=true;new IntersectionObserver");j=s.index("// limite în interior",i);s=s[:i]+"let seen=true;\n"+s[j:]
r("go(0,true);size();\nfunction frame","//PLIMBARE\nset='ext';vi=0;cam.position.copy(V[0][1]);O.target.copy(V[0][2]);apply();size();\nfunction frame")
r("size();if(tw){","size();if(WK.on)pasul(now);else if(tw){")
r("cam.position.y=y}repere();","cam.position.y=y}UI.poz(cam.position.x,cam.position.z,WK.on?WK.yaw:Math.atan2(cam.position.x-O.target.x,cam.position.z-O.target.z));repere();")
r("if(!small&&!ocupat&&n===NMX()","if(!small&&!ocupat&&!AR&&n===NMX()")
r("if(now-last<200||!okF)live()","if(AR||now-last<200||!okF)live()")
i=s.index("live();st.classList.add('on')");s=s[:i]+"""
live();st.classList.add('on');requestAnimationFrame(frame);
const api={go,mergi,zoom,strat,vede(l){go(l.v)},coboara,porneste(x){seen=x;if(x){size();reset()}},dir(x,y){WK.jx=x;WK.jy=y},NX,V,ar,get poz(){return{x:cam.position.x,z:cam.position.z}},deSus(){const p=WK.on?{x:WK.x,z:WK.z,a:WK.yaw}:{x:cam.position.x,z:cam.position.z,a:0};if(inside()){go(10);return}opreste();vi=10;const y=b.cota(p.x,p.z);cam.position.set(p.x+Math.sin(p.a)*95,y+88,p.z+Math.cos(p.a)*95);O.target.set(p.x,y+4,p.z);cam.fov=fovFor(50);cam.updateProjectionMatrix();UI.cap('');UI.mod('sus');apply();O.update()},plimbaDeAici(){const p=inside()?{x:-60,z:60}:{x:O.target.x,z:O.target.z};mergi(p.x,p.z)}};
window.__casa={...api,b,azi:setAzi,gata:()=>!ocupat,cam,O,reset,apply,WK,tinta,noapte(x){if(x!==noapte)strat.nz()},epoca(e){if((e==='e5')!==(epoca==='u50'))strat.ep()},get n(){return n},V,R,THREE,seteazaCamera(x,z,yaw){mergi(x,z,yaw)}};
return api}
"""
W='''
// ---------- plimbarea la nivelul străzii ----------
let AR=null;
const EYE=1.68,tasta={},GX=-2060,GZ=-740,GS=.75;let GR=null,GW=0,GH=0;
{const im=new Image();im.src='pasi.png';im.onload=()=>{const c=document.createElement('canvas');GW=c.width=im.width;GH=c.height=im.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);const d=g.getImageData(0,0,GW,GH).data;GR=new Uint8Array(GW*GH);for(let i=0;i<GR.length;i++)GR[i]=d[4*i]>127?1:0}}
const liber1=(x,z)=>{if(!GR)return true;const i=Math.floor((x-GX)/GS),j=Math.floor((z-GZ)/GS);return i>=0&&j>=0&&i<GW&&j<GH&&GR[j*GW+i]===1};
const liber=(x,z,r=.55)=>liber1(x,z)&&liber1(x+r,z)&&liber1(x-r,z)&&liber1(x,z+r)&&liber1(x,z-r);
// cel mai apropiat loc liber, în spirală
function langa(x,z,R=60){if(liber(x,z))return[x,z,0];for(let r=.75;r<R;r+=.75)for(let a=0,k=Math.max(8,r*5|0);a<k;a++){const X=x+Math.cos(a/k*6.2832)*r,Z=z+Math.sin(a/k*6.2832)*r;if(liber(X,Z))return[X,Z,r]}return null}
const vad=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.ceil(L/.7);for(let i=1;i<n;i++)if(!liber1(x0+(x1-x0)*i/n,z0+(z1-z0)*i/n))return false;return true};
// loc în stradă de unde se vede bine o clădire
function punctPentru(l){if(PCT[l.id])return[PCT[l.id][0],PCT[l.id][1]];const q=V[l.v];if(q&&q[4]==='ext'&&q[1].y-b.cota(q[1].x,q[1].z)<9&&Math.hypot(q[1].x-l.x,q[1].z-l.y)<l.r+90){const p=langa(q[1].x,q[1].z,12);if(p)return p}
 let best=null;for(let r=l.r*.6+6;r<l.r+60;r+=4)for(let a=0;a<28;a++){const x=l.x+Math.cos(a/28*6.2832)*r,z=l.y+Math.sin(a/28*6.2832)*r;if(!liber(x,z,1.5))continue;let d=0;while(d<r&&liber1(x+(l.x-x)*d/r,z+(l.y-z)*d/r))d+=.7;const rest=r-d,sc=Math.abs(rest-l.r*.6)+Math.abs(d-16)*.7;if(!best||sc<best[2])best=[x,z,sc]}return best||langa(l.x,l.y,150)||[l.x,l.y]}
const WD=new THREE.Vector3();
function opreste(){WK.on=false;WK.tinta=null;O.enabled=true;cam.up.set(0,1,0);cam.far=2300;cam.updateProjectionMatrix()}
function mergi(x,z,yaw,pitch){const k=parteXZ(x,z);if(k&&PRT[k].g!==1){if(!ocupat)incarca(k,()=>mergi(x,z,yaw,pitch));return}const p=langa(x,z,120)||[x,z,0];if(set!=='ext'){set='ext'}if(WK.on!==true&&nume){nume=false;UI.strat('nu',false)}WK.on=true;tw=null;O.enabled=false;WK.x=p[0];WK.z=p[1];WK.y=b.cota(WK.x,WK.z)+EYE;if(yaw!=null)WK.yaw=yaw;WK.pitch=pitch??.04;WK.vx=WK.vz=0;WK.tinta=null;cam.fov=fovFor(66)>84?84:fovFor(66);cam.far=1500;cam.updateProjectionMatrix();cp0.set(1e9,0,0);UI.mod('mers');UI.cap('');apply();aseaza();return p}
function coboara(l){const f=()=>{const p=punctPentru(l),h=PCT[l.id]?PCT[l.id][2]:7,d=Math.hypot(l.x-p[0],l.y-p[1]);mergi(p[0],p[1],Math.atan2(p[0]-l.x,p[1]-l.y),Math.min(.42,Math.atan2(b.cota(l.x,l.y)+h-b.cota(p[0],p[1])-EYE,Math.max(8,d))*.8))},k=parteXZ(l.x,l.y);if(k&&PRT[k].g!==1){if(!ocupat)incarca(k,f)}else f()}
function aseaza(){cam.position.set(WK.x,WK.y,WK.z);if(!AR)cam.rotation.set(WK.pitch,WK.yaw,0,'YXZ');cam.updateMatrixWorld();cam.getWorldDirection(WD);O.target.copy(cam.position).addScaledVector(WD,14);reset()}
let tp=0,urm=0,lent=0;function pasul(now){const dt=Math.min(.1,(now-tp)/1000);const brut=now-tp;tp=now;if(AR){AR.pas(dt);WK.y+=(b.cota(WK.x,WK.z)+EYE-WK.y)*.2;aseaza();vecini(now);return}
 let f=(tasta.KeyW||tasta.ArrowUp?1:0)-(tasta.KeyS||tasta.ArrowDown?1:0)-WK.jy,l=(tasta.KeyD?1:0)-(tasta.KeyA?1:0)+WK.jx;const t=(tasta.ArrowLeft||tasta.KeyQ?1:0)-(tasta.ArrowRight||tasta.KeyE?1:0);if(t)WK.yaw+=t*1.7*dt;
 let sp=tasta.ShiftLeft||tasta.ShiftRight?15:5.2;const m=Math.hypot(f,l);if(m>1){f/=m;l/=m}if(m>.95&&(WK.jx||WK.jy))sp=8;const s=Math.sin(WK.yaw),c=Math.cos(WK.yaw);let ax=(-s*f+c*l)*sp,az=(-c*f-s*l)*sp;
 if(m>.02)WK.tinta=null;else if(WK.tinta){const dx=WK.tinta[0]-WK.x,dz=WK.tinta[1]-WK.z,d=Math.hypot(dx,dz);if(d<.4||now>WK.tinta[2])WK.tinta=null;else{const v=Math.min(16,Math.max(3,d*1.6));ax=dx/d*v;az=dz/d*v}}
 const k=calm?1:1-Math.exp(-dt*9);WK.vx+=(ax-WK.vx)*k;WK.vz+=(az-WK.vz)*k;const mv=Math.hypot(WK.vx,WK.vz);if(mv<.03){WK.vx=WK.vz=0}
 let mis=!!t||WK.rot;WK.rot=false;if(mv>=.03){const nx=WK.x+WK.vx*dt,nz=WK.z+WK.vz*dt,ok=liber1(WK.x,WK.z)?liber:()=>true;if(ok(nx,nz)){WK.x=nx;WK.z=nz}else if(ok(nx,WK.z)){WK.x=nx;WK.vz*=.5}else if(ok(WK.x,nz)){WK.z=nz;WK.vx*=.5}else{WK.vx=WK.vz=0;WK.tinta=null}mis=true}
 const y=b.cota(WK.x,WK.z)+EYE;if(Math.abs(y-WK.y)>.004){WK.y+=(y-WK.y)*Math.min(1,dt*8);mis=true}if(mis){aseaza();if(brut<400){lent+=(brut-lent)*.06;if(lent>48&&now>urm){urm=now+2500;lent=24;slab++;PRX=Math.max(.6,PRX*.78);R.setPixelRatio(PRX);W0=0}}}vecini(now)}
let tv=0;function vecini(now){if(now-tv<250)return;tv=now;UI.strada(strada(WK.x,WK.z,26));if(!ocupat)for(const [k,x,z] of [['uranus',WK.x-170,WK.z],['est',WK.x+130,WK.z],['est',WK.x,WK.z+110]])if(parteXZ(x,z)===k&&!PRT[k].g){incarca(k);break}}
function strada(x,z,R){let m=R,n='';for(const [t,p] of STR)for(let i=0;i<p.length-1;i++){const ax=p[i][0],az=p[i][1],bx=p[i+1][0]-ax,bz=p[i+1][1]-az,u=Math.max(0,Math.min(1,((x-ax)*bx+(z-az)*bz)/(bx*bx+bz*bz||1))),d=Math.hypot(ax+bx*u-x,az+bz*u-z);if(d<m){m=d;n=t}}return n&&numeStrada(n)}
// ---------- ce clădire este ----------
const RY=new THREE.Raycaster(),SOL=/^(asfalt|piatraP|trotuar|bordura|curte|iarba|marcaj|sina|dalaG|pistaR|apa)$/;
function tinta(px,py){RY.setFromCamera(new THREE.Vector2(px/W0*2-1,1-py/H0*2),cam);const lim=WK.on?260:1600,o=RY.ray.origin,d=RY.ray.direction,ox=o.x,oy=o.y,oz=o.z,dx=d.x,dy=d.y,dz=d.z,bp=new THREE.Vector3();let h=null,best=lim;for(const m of ms){if(!m.visible||m.isInstancedMesh||/^(geam|nume|globN|far)$/.test(m.userData.n))continue;const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();if(!RY.ray.intersectBox(g.boundingBox,bp)||!g.boundingBox.containsPoint(o)&&bp.distanceTo(o)>best)continue;const P=g.attributes.position.array,I=g.index?g.index.array:null,N=I?I.length:P.length/3;for(let i=0;i<N;i+=3){const a=(I?I[i]:i)*3,b=(I?I[i+1]:i+1)*3,c=(I?I[i+2]:i+2)*3,ax=P[a],ay=P[a+1],az=P[a+2],ex=P[b]-ax,ey=P[b+1]-ay,ez=P[b+2]-az,fx=P[c]-ax,fy=P[c+1]-ay,fz=P[c+2]-az,px=dy*fz-dz*fy,py=dz*fx-dx*fz,pz=dx*fy-dy*fx,det=ex*px+ey*py+ez*pz;if(det<1e-9&&det>-1e-9)continue;const q=1/det,tx=ox-ax,ty=oy-ay,tz=oz-az,u=(tx*px+ty*py+tz*pz)*q;if(u<0||u>1)continue;const rx=ty*ez-tz*ey,ry=tz*ex-tx*ez,rz=tx*ey-ty*ex,w=(dx*rx+dy*ry+dz*rz)*q;if(w<0||u+w>1)continue;const t=(fx*rx+fy*ry+fz*rz)*q;if(t>.3&&t<best){best=t;h={object:m}}}}if(h){h.distance=best;h.point=RY.ray.at(best,new THREE.Vector3())}if(!h)return null;return{x:h.point.x,y:h.point.y,z:h.point.z,d:h.distance,sol:SOL.test(h.object.userData.n)&&h.point.y-b.cota(h.point.x,h.point.z)<.8,c:h.object.userData.c,n:h.object.userData.n}}
const loculDin=(x,z,plus=0)=>{let m=null,d0=1e9;for(const l of LOC){if(l.id==='dambovita')continue;const d=Math.hypot(l.x-x,l.y-z);if(d<l.r+plus&&d/l.r<d0){d0=d/l.r;m=l}}return m};
const DIN={releveu:'Forma este luată din releveu sau din planșele de proiect.',proiect:'Forma este luată din planșele de proiect.',foto:'Forma urmează fotografii sau clădirea de azi.',deductie:'Conturul vine dintr-un plan sau din clădirile de azi. Fațada este presupusă.',ipoteza:'Aceasta este o ipoteză, fără o sursă directă.',context:'Casă de fundal, desenată schematic.'};
function arataLoc(x,z,t){const l=loculDin(x,z,8);if(l&&(!t||Math.hypot(l.x-x,l.y-z)<l.r)){marca(null);UI.fisa({loc:l});return}UI.fisa({titlu:t,text:'Locul este marcat după hartă și poate fi aproximativ.',str:strada(x,z,40),x,z})}
let SEL=null;function marca(p,t){if(SEL){SEL.e.remove();RL.splice(RL.indexOf(SEL),1);SEL=null}if(p){puneRep([{t,c:6,p}]);SEL=RL[RL.length-1];SEL.e.classList.add('ales')}reset()}
function atinge(px,py){const h=tinta(px,py);if(!h){marca(null);UI.fisa(null);return}if(h.sol){marca(null);UI.fisa(null);if(WK.on)WK.tinta=[h.x,h.z,performance.now()+9000];return}
 const l=loculDin(h.x,h.z);if(l){marca(null);UI.fisa({loc:l});return}let r=null,rd=16;for(const q of RL)if(!q.azi&&q!==SEL&&(!q.era||q.era===epoca)){const d=Math.hypot(q.p.x-h.x,q.p.z-h.z);if(d<rd){rd=d;r=q}}const s=strada(h.x,h.z,45),nm=r?r.e.textContent:s?(/^(Splai|Bulevard|Calea|Piața)/.test(s)?'Clădire pe '+s[0].toLowerCase()+s.slice(1):'Casă pe '+s[0].toLowerCase()+s.slice(1)):'Clădire fără nume cunoscut';marca([h.x,h.y+.4,h.z],nm);const u=parteXZ(h.x,h.z);
 UI.fisa({titlu:nm,str:r?s:'',text:r?'Locul este marcat după hartă și poate fi aproximativ. '+(DIN[h.c]||''):u==='uranus'&&h.c!=='foto'?'Casă tipică pentru cartier. Strada și cvartalul vin din harta din jurul anului 1970, parcela este presupusă.':u==='est'&&h.c==='deductie'?'Conturul și numărul de etaje vin din planul cadastral din 1984. Fațada este presupusă.':DIN[h.c]||DIN.context,x:h.x,z:h.z})}
{let q=null;const c=R.domElement;c.style.touchAction='none';c.addEventListener('pointerdown',e=>{if(q)return;q={i:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:performance.now(),m:0};if(WK.on)c.setPointerCapture(e.pointerId)});
 c.addEventListener('pointermove',e=>{if(!q||q.i!==e.pointerId)return;const dx=e.clientX-q.x,dy=e.clientY-q.y;q.x=e.clientX;q.y=e.clientY;q.m=Math.max(q.m,Math.hypot(e.clientX-q.x0,e.clientY-q.y0));if(!WK.on||q.m<5)return;if(AR){AR.roteste(dx);return}const k=cam.fov*rad/H0*1.25;WK.yaw+=dx*k;WK.pitch=Math.max(-1.2,Math.min(1.35,WK.pitch+dy*k));WK.rot=true});
 const gata=e=>{if(!q||q.i!==e.pointerId)return;const a=q;q=null;if(e.type==='pointerup'&&a.m<7&&performance.now()-a.t<600&&!inside()){const r=c.getBoundingClientRect();atinge(e.clientX-r.left,e.clientY-r.top)}};c.addEventListener('pointerup',gata);c.addEventListener('pointercancel',gata);
 c.addEventListener('wheel',e=>{if(WK.on&&!AR){e.preventDefault();cam.fov=Math.max(24,Math.min(84,cam.fov+e.deltaY*.03));cam.updateProjectionMatrix();reset()}},{passive:false})}
addEventListener('keydown',e=>{if(!seen||!WK.on||e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(/^(Arrow|Key[WASDQE]$|Shift)/.test(e.code)){tasta[e.code]=1;if(/^Arrow/.test(e.code))e.preventDefault()}});addEventListener('keyup',e=>{tasta[e.code]=0});addEventListener('blur',()=>{for(const k in tasta)tasta[k]=0});
// ---------- realitate augmentată: camera telefonului în spate, orașul vechi în față ----------
// merge numai pe un site cu HTTPS, unde browserul dă voie la cameră, busolă și GPS
async function ar(on){if(!on){if(AR){AR.stop();AR=null;st.classList.remove('ar');cam.fov=fovFor(66);cam.updateProjectionMatrix();WK.pitch=.04;aseaza()}return}
 const DO=window.DeviceOrientationEvent;if(!DO)throw new Error('busola');if(DO.requestPermission&&await DO.requestPermission()!=='granted')throw new Error('busola');
 const vid=$('vid');const flux=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});vid.srcObject=flux;await vid.play().catch(()=>{});
 const Q=new THREE.Quaternion(),E=new THREE.Euler(),q0=new THREE.Quaternion(),q1=new THREE.Quaternion(-Math.SQRT1_2,0,0,Math.SQRT1_2),zz=new THREE.Vector3(0,0,1),yy=new THREE.Vector3(0,1,0),qy=new THREE.Quaternion();let are=false,corect=0,dif=null,tx=WK.x,tz=WK.z,abs=false;const DEC=6; // declinația magnetică la București, circa 6° est
 const h=e=>{if(e.alpha==null||e.type==='deviceorientation'&&abs)return;if(e.type==='deviceorientationabsolute')abs=true;const o=(screen.orientation?.angle??window.orientation??0)*rad;let al=e.alpha;if(e.webkitCompassHeading!=null){const d=360-e.webkitCompassHeading-al;const w=((d-(dif??d)+540)%360)-180;dif=dif==null?d:dif+w*.05;al+=dif}E.set(e.beta*rad,(al-DEC)*rad,-e.gamma*rad,'YXZ');Q.setFromEuler(E).multiply(q1).multiply(q0.setFromAxisAngle(zz,-o));are=true};
 addEventListener('deviceorientationabsolute',h);addEventListener('deviceorientation',h);
 if(!WK.on)mergi(cam.position.x,cam.position.z);AR={pas(){if(are)cam.quaternion.slerp(qy.setFromAxisAngle(yy,corect).multiply(Q),.25);WK.x+=(tx-WK.x)*.06;WK.z+=(tz-WK.z)*.06;cam.getWorldDirection(WD);WK.yaw=Math.atan2(-WD.x,-WD.z)},roteste(d){corect+=d*.0022},la(x,z){const p=langa(x,z,60)||[x,z,0];if(Math.hypot(p[0]-tx,p[1]-tz)>80){WK.x=p[0];WK.z=p[1]}tx=p[0];tz=p[1];return p[2]},stop(){removeEventListener('deviceorientationabsolute',h);removeEventListener('deviceorientation',h);flux.getTracks().forEach(t=>t.stop());vid.srcObject=null}};
 api.la=(x,z)=>AR&&AR.la(x,z);cam.fov=cam.aspect<1?62:42;cam.updateProjectionMatrix();st.classList.add('ar')}
'''
r("//PLIMBARE",W)
r("const S=new THREE.Scene(),","const WK={on:false,x:0,y:0,z:0,yaw:0,pitch:0,vx:0,vz:0,jx:0,jy:0,tinta:null};const S=new THREE.Scene(),")
r("sky.renderOrder=-1;","sky.renderOrder=-1;sky.scale.setScalar(.38);")
open('nou/viewer.js','w').write(s)
import re
print(sorted(set(re.findall(r"\$\('(\w+)'\)",s))))

# ===================== 30.12, seara: zona Dudești, încărcare pe zone, calitate, detalii ascunse la distanță =====================
s=open('nou/viewer.js').read()
# baza ușoară: doar relieful și reperele de calcul; toate zonele, inclusiv Piața Unirii, se construiesc la cerere
r("b=buildSpital(THREE,small?4.5:2.3)","b=buildSpital(THREE,1,0,'gol')")
r("const small=matchMedia('(max-width:700px)').matches","let RAPID=UI.rapid(),small;const mobil=matchMedia('(max-width:700px)').matches");r("matches;\nconst R=new","matches;small=mobil||RAPID;\nconst R=new")
r("let PRX=Math.min(devicePixelRatio,small?1.25:1.6)","const PR0=()=>Math.min(devicePixelRatio,RAPID?(mobil?1.1:1):small?1.25:1.6);let PRX=PR0()")
r("const LAM=b.lampi.map(lamp)" if "const LAM=b.lampi.map(lamp)" in s else "LAM=b.lampi.map(lamp)","LAM=[]")
i=s.index("{const r=(p,t,i,a,c=alb)=>");j=s.index("const PF=(x,y,z)=>",i);bl=s[i:j]
k=bl.index("const lt={};")
s=s[:i]+"function reflectoare()"+bl[:k].rstrip()+"\nconst lt={};function interioare(L){for(const k in L)lt[k]=L[k].map(q=>{const l=new THREE.PointLight(0xfff0dc,q[3]*(k==='int1'?.5:.42),16,1.6);l.position.set(q[0],q[1],q[2]);l.visible=false;S.add(l);return l})}\n"+s[j:]
r("}pune(b);pune2(b);const hemi","}\nconst hemi")
r("puneRep(b.repere);","")
# instanțe: matrice compacte, alegere după distanță și după direcția privirii
i=s.index("const cp0=new THREE.Vector3(1e9,0,0);function cull()");j=s.index("function pune2(b)",i)
s=s[:i]+"""const cp0=new THREE.Vector3(1e9,0,0),cd0=new THREE.Vector3(),cdr=new THREE.Vector3();
const FIN=/^(ornament|rost|rostG|perdea|camera|camera2|alama|fierL|fierM|bronzP|pictata|nisa|firma|geam)$/,FIER=/^(fier|fierV|fierV2|lemnStr|marcaj|sina)$/;
function cull(){cam.getWorldDirection(cdr);if(cp0.distanceToSquared(cam.position)<25&&cdr.dot(cd0)>.988)return;cp0.copy(cam.position);cd0.copy(cdr);const {x,y,z}=cp0,fx=cdr.x,fy=cdr.y,fz=cdr.z,kf=RAPID?.42:1,tv=Math.tan(cam.fov*Math.PI/360),co=Math.cos(Math.min(1.5,Math.atan(tv*Math.hypot(1,cam.aspect))+.2)),near=RAPID?1600:6400;
 for(const c of CU){const o=c.o,A=c.a,N=A.length,T=o.instanceMatrix.array,d=c.d*kf,q=c.c,Q=q&&o.instanceColor.array;let n=0;for(let i=0;i<N;i+=16){const a=A[i+12]-x,b=A[i+13]-y,e=A[i+14]-z,r2=a*a+b*b+e*e;if(r2>=d||r2>near&&(a*fx+b*fy+e*fz)<co*Math.sqrt(r2))continue;const w=n*16;for(let j=0;j<16;j++)T[w+j]=A[i+j];if(q){const u=n*3,g=i/16*3;Q[u]=q[g];Q[u+1]=q[g+1];Q[u+2]=q[g+2]}n++}o.count=n;const I=o.instanceMatrix;I.clearUpdateRanges();I.addUpdateRange(0,n*16);I.needsUpdate=true;if(q)o.instanceColor.needsUpdate=true}
 // detaliile mărunte din cartierele îndepărtate nu se mai desenează
 const l1=RAPID?110:300,l2=RAPID?170:420;for(const m of DET){const g=m.geometry.boundingSphere,d=Math.hypot(g.center.x-x,g.center.y-y,g.center.z-z)-g.radius;m.layers.mask=d<(m.userData.fin===1?l1:l2)?1:2}}
const DET=[];
"""+s[j:]
r("if(p.m.length>1&&mx<900)CU.push([o,p.m,mx*mx,p.mat==='frunze'])}","if(p.m.length>1&&mx<=900){const a=new Float32Array(p.m.length*16);p.m.forEach((m,i)=>a.set(m.elements,i*16));CU.push({o,a,d:mx*mx,c:o.instanceColor?o.instanceColor.array.slice():null,z:ZC});o.instanceMatrix.setUsage(THREE.DynamicDrawUsage)}p.m=null}")
r("o.userData={e:p.era,c:p.cert,m:o.material,n:p.mat};ms.push(o);S.add(o)}","o.userData={e:p.era,c:p.cert,m:o.material,n:p.mat,z:ZC,fin:o.isInstancedMesh?0:FIN.test(p.mat)?1:FIER.test(p.mat)?2:0};if(o.userData.fin&&(p.era==='ext'||p.era==='sus'||p.era==='sus1'||p.era.startsWith('u')))DET.push(o);ms.push(o);S.add(o)}")
r("let CULL0=1;","let ZC='baza',CULL0=1;")
r("SG.push([m,s.id[0]==='p'?.25:1.1])","SG.push([m,s.id[0]==='p'?.25:1.1,ZC])")
r("RL.push({azi:r.azi,","RL.push({z:r.azi||r.c===6?'':ZC,azi:r.azi,")
# zonele
i=s.index("const PRT={uranus:");j=s.index("const parte=i=>",i);k=s.index("const STR=[...b.strazi];",j);e=s.index("const EXT=0;",k)
s=s[:i]+"const PRT={baza:{t:'Piața Unirii',g:0},uranus:{t:'cartierul Uranus',g:0},est:{t:'Calea Văcărești și Căuzași',g:0},dudesti:{t:'Calea Dudești și Theodor Speranția',g:0}};let autoR=false,repOn=false,ocupat=false,uz=0;const parte=i=>{const p=V[i][6]!==undefined?V[i][6]:i>=NE&&i<NU?'uranus':i>=NU&&i<NX?'est':null;return p||'baza'},STR=b.strazi;\n"+"""function lampiNoi(){PM=null;PS.clear();LK='';cp0.set(1e9,0,0)}
function descarca(k){for(const L of [ms,DET])for(let i=L.length-1;i>=0;i--)if(L[i].userData.z===k){const o=L[i];if(L===ms){S.remove(o);o.geometry.dispose();if(o.isInstancedMesh)o.dispose();if(o.userData.n==='firma'||o.userData.n==='nume'){o.userData.m.map?.dispose();o.userData.m.dispose()}}L.splice(i,1)}for(const L of [CU,LAM])for(let i=L.length-1;i>=0;i--)if(L[i].z===k)L.splice(i,1);for(let i=SG.length-1;i>=0;i--)if(SG[i][2]===k)SG.splice(i,1);for(let i=RL.length-1;i>=0;i--)if(RL[i].z===k){RL[i].e.remove();RL.splice(i,1)}if(k==='baza')for(const q in lt){lt[q].forEach(l=>S.remove(l));delete lt[q]}PRT[k].g=0;lampiNoi();R.renderLists.dispose()}
// cât timp e loc, zonele vecine rămân; cea folosită cel mai demult pleacă din memorie
function incarca(k,i,fast){if(ocupat||PRT[k].g)return;ocupat=true;PRT[k].g=2;UI.lucru('Construiesc '+PRT[k].t+'…');setTimeout(()=>{const MAXZ=small?1:2,A=Object.keys(PRT).filter(q=>PRT[q].g===1).sort((a,b)=>PRT[a].u-PRT[b].u);while(A.length>MAXZ)descarca(A.shift());ZC=k;const n0=LAM.length,u=buildSpital(THREE,k==='baza'?(RAPID?6:mobil?4.5:2.3):RAPID?7:mobil?6:3.2,0,k==='baza'?undefined:k);pune(u);pune2(u);LAM.push(...u.lampi.map(lamp));if(k==='baza'){reflectoare();interioare(u.lights)}for(let q=n0;q<LAM.length;q++)LAM[q].z=k;lampiNoi();puneRep(u.repere);PRT[k].g=1;PRT[k].u=++uz;ocupat=false;UI.lucru('');UI.gata?.();apply();if(typeof i==='function')i();else if(i!=null)go(i,fast)},60)}
const folosesc=k=>{if(PRT[k].g===1)PRT[k].u=++uz};
"""+s[e:]
r("function mergi(x,z,yaw,pitch){const k=parteXZ(x,z);if(k&&PRT[k].g!==1){if(!ocupat)incarca(k,()=>mergi(x,z,yaw,pitch));return}","function mergi(x,z,yaw,pitch){const k=parteXZ(x,z);if(PRT[k].g!==1){if(!ocupat)incarca(k,()=>mergi(x,z,yaw,pitch));return}folosesc(k);")
r("k=parteXZ(l.x,l.y);if(k&&PRT[k].g!==1){if(!ocupat)incarca(k,f)}else f()}","k=parteXZ(l.x,l.y);if(PRT[k].g!==1){if(!ocupat)incarca(k,f)}else f()}")
r("if(pk&&PRT[pk].g!==1){if(!ocupat)incarca(pk,i,fast);return}","if(PRT[pk].g!==1){if(!ocupat)incarca(pk,i,fast);return}folosesc(pk);")
r("function parteXZ(x,z){return x<-470?'uranus':x>385||z>250&&x<330?'est':null}","function inPo(x,z,p){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>z)!==(p[j][1]>z)&&x<(p[j][0]-p[i][0])*(z-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c}\nfunction parteXZ(x,z){const [,,N,E,M,D]=b.regiuni;return inPo(x,z,D)?'dudesti':inPo(x,z,E)||inPo(x,z,M)?'est':x<-470?'uranus':inPo(x,z,N)?'baza':x>1022||x>903&&z>221?'dudesti':x>462?'est':'baza'}")
# vecinii: abia când te apropii de margine
i=s.index("if(!ocupat)for(const [k,x,z] of [['uranus'");j=s.index("break}}",i)+7
s=s[:i]+"""vecin(WK.x,WK.z,WK.yaw,RAPID?70:120)}
// zona în care ești, apoi cele spre care te uiți; niciodată mai multe decât încap
let auto0=0;function vecin(x,z,a,D,tot){if(ocupat)return;const L=[parteXZ(x,z)];if(L[0]==='uranus'&&x>-1760&&z<Math.max(-560,-700+(x+1500)*.12))L.push('baza');for(const q of tot?[0,1.57,3.14,4.71]:[0,-.8,.8]){const k=parteXZ(x-Math.sin(a+q)*D,z-Math.cos(a+q)*D);if(!L.includes(k)&&L.length<(small?2:3))L.push(k)}for(const k of [...L].reverse())folosesc(k);for(const k of L)if(!PRT[k].g){const t=performance.now();if(k!==L[0]&&t-auto0<7000)return;auto0=t;incarca(k);return}}"""+s[j:]
r("if(!small&&!ocupat&&!AR&&n===NMX()&&!inside()){if(!PRT.uranus.g)incarca('uranus');else if(!PRT.est.g)incarca('est')}","")
# ceața și umbrele în varianta rapidă; o singură trecere de rafinare mai scurtă
r("AER(vi)?.0004:nz?.0021:.00115","AER(vi)?.0004:nz?.0021:RAPID&&WK.on?.0021:.00115")
r("cam.far=1500;","cam.far=RAPID?800:1500;")
r("NM=small?64:128;","NMF=()=>RAPID?24:small?64:128;let NM=NMF();")
r("let lf=0,slab=0;","let lf=0,slab=RAPID?2:0;")
r("const D=WK.on?95:","const D=WK.on?(RAPID?60:95):")
r("samples:small?2:4","samples:RAPID?0:small?2:4")
# clădirile noi și locurile mutate după corectarea planului
r("liceu:[322,236,6]","liceu:[334,191,6]");r("farmacia:[706,108,6]","farmacia:[706,108,6],pompieri:[-1066,-69,5.8],electrice:[1283,211,8],gang:[1249,202,5.5],flacara:[1205,179,5],policlinica:[1230,206,6],edison:[1106,137.5,3.6],sfvineri:[492,-209,9],faurari:[1174,170,5],alimentara:[1444,274,6],alee:[1649,342,5],atelier:[1600,342,4],han:[1672,366,5],treime:[1621,339,9],bradu:[1085,345,9],farmacia44:[1752,352,8],cinemavitan:[1755,365,5],posta:[1785,378,12],paine:[2058,210,4],vila80:[2097,166,5],templu:[600,-9,10],casa45:[710,128,8],pann:[742,150,8]")
r("v(330,210,470),v(560,0,90)","v(351,210,436),v(560,0,33)");r("v(462,3.2,243),v(502,8.5,222)","v(470,3.2,195.5),v(508,8.5,172.5)");r("v(868,3.2,134),v(902,13.5,119)","v(860,3.2,73),v(892,13.5,56)")
r("v(226,15,-58),v(318,3,-84)","v(215,14,-30),v(298,6,-60)")
r("const NE=17,NU=","V.push(['Dudești de sus',v(1330,300,640),v(1400,0,190),52,'ext','Calea Dudești, după planul cadastral din 1984','dudesti'],['Theodor Speranția de sus',v(1830,190,620),v(1900,0,260),52,'ext','Theodor Speranția și Calea Vitan','dudesti']);for(const z of ZONE)if(z.v<0)z.v=V.length+z.v;\nconst NE=17,NU=")
r("['Azi: Biblioteca Națională',750,42,260]","['Azi: Biblioteca Națională',760,42,215],['Azi: Bulevardul Unirii, spre Piața Alba Iulia',1500,34,330]")
r("u==='est'&&h.c==='deductie'?'Conturul și numărul de etaje vin din planul cadastral din 1984. Fațada este presupusă.'","u==='dudesti'&&h.c==='deductie'?'Casă tipică pentru cartier, pusă ca să se citească strada. Forma ei nu are o sursă.':u==='dudesti'&&h.c==='foto'?'Clădire care există și azi, după conturul din OpenStreetMap. Fațada este simplificată.':(u==='est'||u==='dudesti')&&/deductie|releveu/.test(h.c)?'Conturul vine din planul cadastral din 1984. Fațada este presupusă.'")
r("const api={go,","const api={go,get rapid(){return RAPID},calitate(x){if(x===RAPID||ocupat)return;RAPID=x;small=mobil||x;NM=NMF();PRX=PR0();slab=x?2:0;R.setPixelRatio(PRX);cam.far=WK.on?(x?800:1500):2300;cam.updateProjectionMatrix();W0=0;const k=inside()?'baza':parteXZ(O.target.x,O.target.z);for(const q in PRT)if(PRT[q].g===1)descarca(q);incarca(k)},stare(){let v=0,t=0,i=0;for(const m of ms){v+=m.geometry.attributes.position.count;if(m.isInstancedMesh)i+=m.count}return{zone:Object.keys(PRT).filter(k=>PRT[k].g===1),varfuri:v,mesh:ms.length,inst:i,MB:Math.round(by/1e6),...R.info.memory}},")
r("window.__casa={...api,b,","window.__casa={...api,b,PRT,descarca,incarca,parteXZ,")
r("UI.poz(cam.position.x,cam.position.z,WK.on?","if(!WK.on&&!AR&&!tw&&!inside()&&!ocupat&&now-last>900&&now-tv>900){tv=now;if(cam.position.y-b.cota(O.target.x,O.target.z)<420)vecin(O.target.x,O.target.z,Math.atan2(cam.position.x-O.target.x,cam.position.z-O.target.z),150,1)}UI.poz(cam.position.x,cam.position.z,WK.on?")
r("(i===11||i===NE||i===NU)","(i===11||i===NE||i===NU||/ de sus$/.test(V[i][0]))")
i=s.index("{const im=new Image();im.src='pasi.png'");j=s.index("const liber1=",i)
s=s[:i]+"""{const im=new Image();im.src='pasi.png';im.onload=()=>{GW=im.width;GH=im.height;const c=document.createElement('canvas'),B=248;c.width=GW;c.height=B;const g=c.getContext('2d',{willReadFrequently:true}),t=new Uint8Array(GW*GH);for(let y=0;y<GH;y+=B){const h=Math.min(B,GH-y);g.clearRect(0,0,GW,B);g.drawImage(im,0,y,GW,h,0,0,GW,h);const d=g.getImageData(0,0,GW,h).data;for(let i=0,n=GW*h;i<n;i++)t[y*GW+i]=d[4*i]>127?1:0}c.width=1;GR=t}}
"""+s[j:]
# geometrie strânsă: poziții pe 16 biți în celulă, indici pe 16 biți
r("for(const p of b.parts)usor(p.g,p.mat),add(new THREE.Mesh(p.g,mat(p.mat)),p);","for(const p of b.parts){usor(p.g,p.mat);const o=new THREE.Mesh(p.g,mat(p.mat));strange(o,p.mat);add(o,p)}")
r("function pune(b){","""function strange(o,n){const g=o.geometry,B=g.boundingBox.clone(),bs=g.boundingSphere.clone(),c=B.getCenter(new THREE.Vector3()),h=Math.max(B.max.x-c.x,B.max.y-c.y,B.max.z-c.z,.01);o.userData0={B,bs};const I=g.index;if(I&&I.array instanceof Uint32Array&&g.attributes.position.count<65536)g.setIndex(new THREE.BufferAttribute(new Uint16Array(I.array),1));if(h<170&&!/^(iarba|curte|trotuar|asfalt|piatraP|marcaj|sina|bordura|dalaG|gradena|pistaR|apa)$/.test(n)){const s=g.attributes.position.array,k=s.length/3,q=new Int16Array(k*4);for(let i=0;i<k;i++){q[4*i]=Math.round((s[3*i]-c.x)/h*32767);q[4*i+1]=Math.round((s[3*i+1]-c.y)/h*32767);q[4*i+2]=Math.round((s[3*i+2]-c.z)/h*32767)}g.setAttribute('position',new THREE.BufferAttribute(q,4,true));g.boundingBox=null;g.boundingSphere=null;g.computeBoundingSphere();o.position.copy(c);o.scale.setScalar(h);o.userData0.q=[c.x,c.y,c.z,h/32767]}o.updateMatrix();o.matrixAutoUpdate=false}
function pune(b){""")
r("o.userData={e:p.era,","const u0=o.userData0||{};if(!u0.bs){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();u0.bs=o.geometry.boundingSphere}o.userData={...u0,e:p.era,")
r("const g=m.geometry.boundingSphere,d=","const g=m.userData.bs,d=")
r("const g=m.geometry;if(!g.boundingBox)g.computeBoundingBox();if(!RY.ray.intersectBox(g.boundingBox,bp)||!g.boundingBox.containsPoint(o)&&bp.distanceTo(o)>best)continue;const P=g.attributes.position.array,","const g=m.geometry,Qz=m.userData.q;let BB=m.userData.B;if(!BB){if(!g.boundingBox)g.computeBoundingBox();BB=g.boundingBox}if(!RY.ray.intersectBox(BB,bp)||!BB.containsPoint(o)&&bp.distanceTo(o)>best)continue;let P=g.attributes.position.array;if(Qz){const n=P.length/4,F=new Float32Array(n*3),[X,Y,Z,K]=Qz;for(let i=0;i<n;i++){F[3*i]=X+P[4*i]*K;F[3*i+1]=Y+P[4*i+1]*K;F[3*i+2]=Z+P[4*i+2]*K}P=F}const ")
r(",stare(){",",stare(){let by=0;for(const m of ms){const g=m.geometry;by+=(g.index?g.index.count:0)*(g.attributes.position.count<65536?2:4);for(const n in g.attributes){const a=g.attributes[n];by+=a.count*a.itemSize*(a.normalized?(n==='normal'?1:2):4)}if(m.isInstancedMesh)by+=m.instanceMatrix.count*64}")
r("v(-905,26,-540),v(-812,13,-505)","v(-913,26,-523),v(-820,13,-488)")
r("v(-775,8.8,-480),v(-797,14.8,-502.5)","v(-783,8.8,-463),v(-805,14.8,-485.5)")
#r("clopotnita:[-771,-501,12.5]","clopotnita:[-779,-484,12.5]")
r("function parteXZ(x,z){const [,,N,E,M,D]=b.regiuni;return inPo(x,z,D)?'dudesti':inPo(x,z,E)||inPo(x,z,M)?'est':","function parteXZ(x,z){const [,,N,E,M,D,A]=b.regiuni;return inPo(x,z,D)?'dudesti':inPo(x,z,E)?'est':inPo(x,z,M)||inPo(x,z,A)?'sud':")
r("dudesti:{t:'Calea Dudești și Theodor Speranția',g:0}}","dudesti:{t:'Calea Dudești și Theodor Speranția',g:0},sud:{t:'Dealul Mitropoliei și Calea Rahovei',g:0}}")
# vederile vechi urcă odată cu terenul nou
r("V.push(['Dudești de sus',","const DV={'Uranus de sus':[0,0.43],'Mihai Vodă':[-0.59,1.76],'Biserica Mihai Vodă':[0.97,1.77],'Școala Romanescu':[-5.4,-6.48],'Arsenalul':[-4.42,-5.91],'Strada Uranus':[-1.72,-0.16],'Monumentul Pompierilor':[-2.11,-3.79],'Stadionul':[2.52,0],'Spirea Veche':[0.51,0.72],'Strada Meteorilor':[2.58,3.2],'Casa Ivan':[3.18,3.47],'Minotaurului 34':[1.63,1.23],'Calea Rahovei':[-1.79,-1.33],'Antim':[-1.01,-0.24]};for(const q of V)if(q[4]==='ext'){const d=DV[q[0]];if(d){q[1].y+=d[0];q[2].y+=d[1]}q[1].y+=b.he(q[1].x,q[1].z);q[2].y+=b.he(q[2].x,q[2].z)}\nV.push(['Rahova de sus',v(-330,170,830),v(-620,0,470),50,'ext','Calea Rahovei, bulevardul Coșbuc și Piața Regina Maria, cu Dealul Mitropoliei în dreapta','sud'],['Dudești de sus',")
r("sinod:[-545,221,7]","sinod:[-545,221,7],'clopotnita-m':[-164,300,9],resedinta:[-340,352,9],sfilie:[-303,163,8],vladica:[-487,480,7],bragadiru:[-1116,664,8],fabrica:[-1160,775,14],puisor:[-1770,356,5],'posta-p':[-1797,359,6],splai:[-436,-352,5]")
r("camera:[-322,370,12]","camera:[-250,354,8],catedrala:[-257,369,8]")
r("['Dealul Mitropoliei',v(-168,30,316),v(-272,17,396),54,","['Dealul Mitropoliei',v(-120,34,262),v(-232,15,372),54,")

# ===================== 31.12: stratul „București 1900”, Piața Unirii reconstruită în varianta veche =====================
r("ocupat=false,uz=0;","ocupat=false,uz=0,AN=false,P19=null,M19=null;")
r("u=buildSpital(THREE,k==='baza'?(RAPID?6:mobil?4.5:2.3):RAPID?7:mobil?6:3.2,0,k==='baza'?undefined:k);pune(u);","QB=RAPID?6:mobil?4.5:2.3;let u=buildSpital(THREE,k==='baza'?QB:RAPID?7:mobil?6:3.2,0,k==='baza'?undefined:k);if(k==='baza'){P19=null;if(AN){const w=buildSpital(THREE,QB,0,'v1900');P19=pasi19(w);M19=w.vechi;u=compune19(THREE,u,w)}}pune(u);")
r("n:p.mat,z:ZC,","n:p.mat,z:ZC,az:!p.nou&&(ASC19.test(p.name||'')||ASCM19.test(p.mat)),")
r("&&!(cert&&(u.n==='geam'||(u.n==='firma')))","&&!(cert&&(u.n==='geam'||(u.n==='firma')))&&!(AN&&u.az)")
r("const liber1=(x,z)=>{if(!GR)return true;","const liber1=(x,z)=>P19&&PRT.baza.g===1?P19(x,z,liber0(x,z)):liber0(x,z),liber0=(x,z)=>{if(!GR)return true;")
r("ce(){cert=!cert;","an(){if(ocupat)return;AN=!AN;UI.strat('an',AN);UI.an?.(AN);if(PRT.baza.g===1)descarca('baza');const f=()=>{apply();if(!inside()&&parteXZ(O.target.x,O.target.z)!=='baza'&&AN)api.deLa19();else if(WK.on)mergi(WK.x,WK.z,WK.yaw)};incarca('baza',f)},ce(){cert=!cert;")
r("const api={go,","const api={go,get an(){return AN},get rau19(){return M19?.riu},get poduri19(){return M19?.poduri},deLa19(){mergi(-49,-150,1.35,-.02)},sus19(){opreste();set='ext';vi=10;cam.position.set(150,120,170);O.target.set(20,0,-20);cam.fov=fovFor(52);cam.updateProjectionMatrix();UI.cap('');UI.mod('sus');apply();O.update()},")
r("['Școala Romanescu',v(-1039,8.6,-384),v(-1003,15.5,-371),62,","['Școala Romanescu',v(-1050,9.4,-390),v(-1021,14.6,-360),60,")
open('nou/viewer.js','w').write(s)

# ===================== 31.12, seara: Mănăstirea Văcărești, zonă separată la sud, cu grilă proprie de pași =====================
s=open('nou/viewer.js').read()
r("function parteXZ(x,z){","function parteXZ(x,z){if(z>2300)return'vac';")
r("sud:{t:'Dealul Mitropoliei și Calea Rahovei',g:0}}","sud:{t:'Dealul Mitropoliei și Calea Rahovei',g:0},vac:{t:'Mănăstirea Văcărești',g:0}}")
r("liber0=(x,z)=>{if(!GR)return true;","liber0=(x,z)=>{if(z>2300){if(!GV)return true;const i=Math.floor((x-1885)/GS),j=Math.floor((z-2824)/GS);return i>=0&&j>=0&&i<428&&j<428&&GV[j*428+i]===1}if(!GR)return true;")
r("let GR=null,GW=0,GH=0;","let GR=null,GW=0,GH=0,GV=null;{const im=new Image();im.src='pasi-v.png';im.onload=()=>{const c=document.createElement('canvas');c.width=c.height=428;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);const d=g.getImageData(0,0,428,428).data,t=new Uint8Array(428*428);for(let i=0;i<t.length;i++)t[i]=d[4*i]>127?1:0;GV=t}}")
r("'ext','Theodor Speranția și Calea Vitan','dudesti']);","'ext','Theodor Speranția și Calea Vitan','dudesti'],['Mănăstirea Văcărești de sus',v(1922,96,3084),v(2048,8,2990),50,'ext','Mănăstirea Văcărești: biserica din mijlocul incintei, galeriile cu arcade, paraclisul în fund','vac']);")
r("sinod:[-545,221,7],","sinod:[-545,221,7],'vac-m':[2012.5,2976,11],'vac-p':[2091,2979,8],'vac-f':[2076,2993,6],'vac-t':[1978,2990,9],")
open('nou/viewer.js','w').write(s)
