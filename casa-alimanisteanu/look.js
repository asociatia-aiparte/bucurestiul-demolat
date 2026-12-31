/* Materiale și texturi desenate în pagină */
const CULORI={piatra:0xe6d9bd,ornament:0xeadfc6,soclu:0xb5a78c,lemn:0x4a3222,geam:0x1d272b,geamOp:0x39474b,camera:0x17130f,perdea:0xd8cfbb,fier:0x17181a,zinc:0x747d7b,zincI:0x778c82,cupola:0x64796f,lanterna:0xc6b184,interior:0x5a4632,tavan:0x8b7a60,raft:0x5a3a22,trotuar:0x9b958a,felinar:0xe8dcb8,lemnInchis:0x3a261a,vopsea:0x2f3b33,verde:0x1f3a2e,visiniu:0x5a1c1c,negru:0x17171a,marfa1:0x8f5a2e,marfa2:0xc2b184,marfa3:0x46606a,alama:0xb9903f,email:0xf0ece0,dunga1:0xe6dcc6,dunga2:0xb05a3c,dunga3:0x23262b,alb:0xebe4d2,ardezie:0x4b5054,tabla:0x6d7674,tencuiala:0xd8cab0,caramida:0x95573d,olane:0xa8623f,bordura:0xb0aa9d,pavaj:0x8f887c,sina:0x8d8f92,context:0xd9d5cb,contextGol:0xa9a59b,haina1:0x23242b,haina2:0x1d1a20,haina3:0x4a3a2d,piele:0xc79d7c,panza:0xe6dfd0};
const RUG={geam:.06,geamOp:.12,fier:.45,zinc:.5,zincI:.55,cupola:.6,alama:.3,sina:.55,lemn:.55,lemnInchis:.45,verde:.4,visiniu:.4,negru:.4};
function texturi(){
  let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647,cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
  // piatră/tencuială: 4 m x 4 m, cu patină și asize de 42 cm
  const mk=(asize)=>{const [c,g]=cv(1024,1024);g.fillStyle='#f1f1f1';g.fillRect(0,0,1024,1024);for(let i=0;i<900;i++){const x=r()*1024,y=r()*1024,R=20+r()*110,a=r()*.05,d=g.createRadialGradient(x,y,0,x,y,R);d.addColorStop(0,r()<.6?`rgba(120,104,80,${a})`:`rgba(255,255,255,${a*1.6})`);d.addColorStop(1,'rgba(128,110,90,0)');g.fillStyle=d;for(const ox of [-1024,0,1024])for(const oy of [-1024,0,1024]){if(x+ox+R<0||x+ox-R>1024||y+oy+R<0||y+oy-R>1024)continue;g.save();g.translate(ox,oy);g.fillRect(x-R,y-R,2*R,2*R);g.restore()}}
    for(let i=0;i<130;i++){const x=r()*1024,y=r()*700,h=80+r()*260,a=.02+r()*.05,d=g.createLinearGradient(0,y,0,y+h);d.addColorStop(0,`rgba(70,58,44,${a})`);d.addColorStop(1,'rgba(70,58,44,0)');g.fillStyle=d;g.fillRect(x,y,2+r()*12,h)}
    const im=g.getImageData(0,0,1024,1024);for(let i=0;i<im.data.length;i+=4){const n=(r()-.5)*13;im.data[i]+=n;im.data[i+1]+=n;im.data[i+2]+=n}g.putImageData(im,0,0);return c};
  const piatra=mk();
  const [pv,g]=cv(2048,2048);g.fillStyle='#4a453e';g.fillRect(0,0,2048,2048);const N=32,ch=2048/N;for(let j=0;j<N;j++){let x=-r()*70;const y=j*ch;const st=x;while(x<2048+st){let w=70+r()*50;if(x+w>2048+st-40)w=2048+st-x;const l=150+r()*75,t=r()*16;for(const o of [0,2048,-2048]){if(x+o>2048||x+w+o<0)continue;const q=g.createLinearGradient(0,y,0,y+ch);q.addColorStop(0,`rgb(${l+25+t},${l+18+t*.6},${l+8})`);q.addColorStop(1,`rgb(${l-38+t},${l-44+t*.6},${l-50})`);g.fillStyle=q;g.beginPath();g.roundRect(x+o+4,y+4,w-8,ch-8,14);g.fill()}x+=w}}
  return{piatra,pavaj:pv}
}
function firma(id,ratio){
  const H=256,W=Math.min(2048,Math.max(64,Math.round(H*ratio))),c=document.createElement('canvas');c.width=W;c.height=H;let g=c.getContext('2d');
  const fill=(a,b)=>{g.fillStyle=a;g.fillRect(0,0,W,H);if(b){g.strokeStyle=b;g.lineWidth=7;g.strokeRect(13,13,W-26,H-26)}};
  const T=(t,y,h,col,f='Georgia, "DejaVu Serif", serif',o={})=>{g.font=`${o.w||'bold'} ${h}px ${f}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;const m=g.measureText(t).width,s=Math.min(1,(W*(o.max||.9))/m);g.save();g.translate(W*(o.x||.5),y);g.scale(s,1);if(o.sh){g.fillStyle=o.sh;g.fillText(t,4,5);g.fillStyle=col}g.fillText(t,0,0);g.restore()};
  const SA='"Arial Narrow", "Liberation Sans Narrow", Arial, sans-serif';
  const ceas=(x,y,R,ink,bg)=>{g.lineWidth=R*.16;g.strokeStyle=ink;g.fillStyle=bg;g.beginPath();g.arc(x,y,R,0,7);g.fill();g.stroke();g.lineWidth=R*.05;for(let i=0;i<12;i++){const a=i*Math.PI/6;g.beginPath();g.moveTo(x+Math.cos(a)*R*.72,y+Math.sin(a)*R*.72);g.lineTo(x+Math.cos(a)*R*.86,y+Math.sin(a)*R*.86);g.stroke()}g.lineWidth=R*.08;g.beginPath();g.moveTo(x-R*.45,y+R*.2);g.lineTo(x,y);g.lineTo(x+R*.38,y-R*.5);g.stroke();g.lineWidth=R*.1;g.beginPath();g.arc(x,y-R*1.28,R*.2,0,7);g.stroke()};
  if(id==='cometa'){fill('#17382b','#c9a24b');T('COMETA',112,135,'#f1e6c8',undefined,{sh:'#7c5d1d'});T('★',62,70,'#c9a24b',SA,{x:.09});T('★',62,70,'#c9a24b',SA,{x:.91})}
  if(id==='rosu'){fill('#5e1d1a','#c9a24b')}
  if(id==='croitoria'){fill('#16161a','#c9b98d');T('CROITORIA',78,88,'#efe6cf');T('IMPERIALĂ',172,100,'#efe6cf')}
  if(id==='coltei'){fill('#ece4cf');T('CEASORNICĂRIA',62,66,'#2a2320',SA);T('COLȚEI',165,150,'#a02a22',undefined,{sh:'#3a1613'})}
  if(id==='sal'){fill('#17211d','#c9a24b');T('SALAMANDRA',128,92,'#eee3c4',SA,{max:.56});ceas(W*.11,140,62,'#c9a24b','#e9dfc6');ceas(W*.89,140,62,'#c9a24b','#e9dfc6')}
  if(id==='sal1'||id==='sal2'){fill('#17211d','#c9a24b');ceas(W*.14,140,60,'#c9a24b','#e9dfc6');ceas(W*.86,140,60,'#c9a24b','#e9dfc6')}
  if(id==='marinescu'){fill('#4a2f1d','#a5865a');T('N. MARINESCU   VOICU JALEA',140,150,'#d9c596',SA)}
  if(id==='fier'){fill('#4a2f1d','#a5865a');T('FIERĂRIE',135,170,'#d9c596',SA)}
  if(id==='katz'){fill('#f2eee2');T('A. KATZ',128,170,'#1b1b1e',SA)}
  if(id==='mutam'){fill('#f2eee2');T('NE MUTĂM',85,120,'#1b1b1e',SA);T('Nº 6',190,95,'#1b1b1e',SA)}
  if(['afis','ceas','panou','cartus'].includes(id)){c.height=1024;c.width=Math.max(120,Math.round(1024*ratio));g=c.getContext('2d');const w=c.width;const t=(s,y,h,col,f=SA)=>{g.font=`bold ${h}px ${f}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;const m=g.measureText(s).width,k=Math.min(1,w*.88/m);g.save();g.translate(w/2,y);g.scale(k,1);g.fillText(s,0,0);g.restore()};
    g.fillStyle=id==='cartus'?'#4a2f1d':'#e9e0c8';g.fillRect(0,0,w,1024);
    if(id==='afis'){g.strokeStyle='#7b2019';g.lineWidth=8;g.strokeRect(8,8,w-16,1008);t('CEASORNICĂRIA',60,48,'#2b2422');t('COLȚEI',135,86,'#a02a22','Georgia,serif');ceas(w/2,330,82,'#2b2422','#f6f0de');t('MAGASIN',505,64,'#2b2422');t('DE',570,36,'#2b2422');t('ÎNCREDERE',630,60,'#2b2422');t('CEL MAI',735,46,'#2b2422');t('EFTIN',815,96,'#a02a22','Georgia,serif');t('DIN CAPITALĂ',925,54,'#2b2422')}
    if(id==='ceas'){g.strokeStyle='#2b2422';g.lineWidth=7;g.strokeRect(8,8,w-16,1008);t('CEASORNICĂRIA',90,44,'#2b2422');ceas(w/2,430,w*.3,'#2b2422','#f6f0de');t('COLȚEI',860,90,'#a02a22','Georgia,serif')}
    if(id==='panou'){ceas(w/2,190,w*.24,'#2b2422','#f6f0de');g.fillStyle='#3a2c20';g.fillRect(w*.12,520,w*.76,300);g.fillStyle='#cdbf9f';g.fillRect(w*.18,560,w*.28,210);g.fillRect(w*.54,560,w*.28,210)}
    if(id==='cartus'){g.fillStyle='#d3bf90';g.beginPath();g.ellipse(w/2,512,w*.34,330,0,0,7);g.fill();g.fillStyle='#4a2f1d';g.beginPath();g.ellipse(w/2,512,w*.27,290,0,0,7);g.fill();t('FIER',400,90,'#d3bf90');t('SCULE',520,80,'#d3bf90');t('CUIE',640,90,'#d3bf90')}}
  return c
}
