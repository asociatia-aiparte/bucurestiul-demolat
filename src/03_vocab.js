/* ---------- vocabular comun ---------- */
const LE='lemn';
function frameBox(k,m,x0,x1,y0,y1,z0,z1,t){k.box(m,x0,x1,y0,y0+t,z0,z1);k.box(m,x0,x1,y1-t,y1,z0,z1);k.box(m,x0,x0+t,y0+t,y1-t,z0,z1);k.box(m,x1-t,x1,y0+t,y1-t,z0,z1)}
// fereastră completă ca obiect repetat: toc, cercevele, geam, perdea, fundal
function winI(k,c,w,y0,ys,z,o={}){const h=ys-y0,id=['w',w.toFixed(2),h.toFixed(2),o.arch?1:0,o.sag||0,o.g||'',o.m||LE,o.bk===false?0:1,o.cur||0,o.tr||0].join('_');
  k.inst(id,q=>{const T=o.m||LE,f=.07,l=-w/2,r=w/2,R=w/2,tr=o.tr||(o.arch?h-.02:h*.7);
    q.box(T,l,l+f,0,h,-.05,.05);q.box(T,r-f,r,0,h,-.05,.05);q.box(T,l,r,0,.09,-.05,.06);q.box(T,l,r,tr-.045,tr+.045,-.05,.07);if(w>.8&&o.g!=='tr3'){q.box(T,-.045,.045,0,tr,-.04,.06);for(const s of [-1,1])q.box(T,s>0?.045:l+f,s>0?r-f:-.045,tr*.5-.014,tr*.5+.014,-.02,.03)}
    if(o.g==='tr3')for(const s of [-1,1]){q.box(T,s*w*.18-.05,s*w*.18+.05,0,h,-.04,.06);q.box(T,s*w*.34-.012,s*w*.34+.012,0,tr,-.02,.03)}
    if(o.arch){q.arc(T,0,h,[[R-f,-.05],[R-f,.05],[R,.05]],0,Math.PI,18);
      if(o.g==='neo'){for(const s of [-1,1]){q.arc(T,s*(w/4-.012),h+.0,[[w/4-.085,-.03],[w/4-.085,.045],[w/4-.035,.045]],0,Math.PI,14)}q.arc(T,0,h+R*.56,[[R*.2,-.03],[R*.2,.045],[R*.32,.045],[R*.32,-.03]].reverse(),0,Math.PI*2,18);q.box(T,-.03,.03,h,h+R*.26,-.03,.045)}else q.box(T,-.03,.03,h,h+R-f,-.03,.045)}else q.box(T,l,r,h-f,h,-.05,.05);
    const pane=(m,zz,g=0)=>{const p=[],ix=[];if(o.arch){p.push(0,h,zz);for(let i=0;i<=16;i++){const a=Math.PI*i/16;p.push(Math.cos(a)*(R+g),h+Math.sin(a)*(R+g),zz)}for(let i=1;i<=16;i++)ix.push(0,i,i+1)}const b=p.length/3;p.push(l-g,-g,zz,r+g,-g,zz,r+g,h,zz,l-g,h,zz);ix.push(b,b+1,b+2,b,b+2,b+3);q.tris(m,p,ix)};pane('geam',.0);if(o.g==='tr3'&&o.bk!==false){VITR(q,w,h,o.cur||0);return}if(o.bk!==false)pane('camera',-.75,o.gb??.5);
    if(o.cur)for(const s of [-1,1]){const p=[],ix=[],cw=w*(o.cur===1?.3:.46);for(let i=0;i<=12;i++){const x=s*(w/2-cw*i/12),zz=-.15+Math.sin(i*2.1)*.028;p.push(x,0,zz,x,o.arch?tr:h,zz)}for(let i=0;i<12;i++){const a=2*i;ix.push(a,a+2,a+1,a+1,a+2,a+3)}q.tris('perdea',p,ix)}
  },c,y0,z)}
// vitrina: podea, perete din fund, raft cu marfă, parapet, ușă și uneori copertină
function VITR(q,w,h,v){const l=-w/2,r=w/2,C=['dac1','dac3','haina8','haina11','panza','dac5','haina9','alama','lemnAlb'];q.quad('vitrF',[l-.3,-.1,-.95],[r+.3,-.1,-.95],[r+.3,h+.1,-.95],[l-.3,h+.1,-.95]);q.quad('lemnStr',[l-.2,.12,-.05],[r+.2,.12,-.05],[r+.2,.12,-.95],[l-.2,.12,-.95]);for(const s of [-1,1])q.quad('vitrF',[s*(w/2+.02),0,-.05],[s*(w/2+.02),0,-.95],[s*(w/2+.02),h,-.95],[s*(w/2+.02),h,-.05]);q.quad('vitrF',[l,h-.02,-.05],[r,h-.02,-.05],[r,h-.02,-.95],[l,h-.02,-.95]);
  if(w>.9)for(const [y,z,d] of [[.12,-.45,.5],[.62,-.75,.28],[1.12,-.82,.24]]){if(y>.2)q.box('lemnAlb',l+.05,r-.05,y-.03,y,z-d/2,z+d/2);const n=Math.floor(w/.21);for(let i=0;i<n;i++){const x=l+.12+i*.21,c=C[(i*3+Math.round(y*7)+v*5)%9],a=.14+((i*7+v*3+Math.round(y*10))%5)*.045;(i+v)%3===0?q.lathe(c,[[.07,0],[.07,a],[.03,a+.05],[.03,a+.09],[0,a+.09]],x,y,z,7):q.box(c,x-.075,x+.075,y,y+a,z-.07,z+.07)}}
  q.box('vitrP',l+.02,r-.02,-.02,.3,-.04,.05);if(v===1&&w>1.7){q.box('vitrP',-.44,.44,0,.85,-.03,.075);q.box('lemnAlb',-.47,.47,h*.7-.05,h*.7+.03,-.03,.085);q.cyl('alama',.34,1.05,.1,.02,.24,'y',6)}
  if(v===2&&w>1.7){const y=h+.12,m=Math.round((w+.4)/.24),s=(w+.4)/m;for(let i=0;i<m;i++){const x=l-.2+i*s;q.quad(i%2?'panza':'copR',[x,y-.45,1.05],[x+s,y-.45,1.05],[x+s,y+.12,.06],[x,y+.12,.06]);q.quad(i%2?'panza':'copR',[x,y-.66,1.05],[x+s,y-.66,1.05],[x+s,y-.45,1.05],[x,y-.45,1.05])}for(const e of [l-.18,r+.18])q.tube('fier',[[e,y-.45,1.03],[e,y-.35,.5],[e,y-.3,.05]],.014,4,4)}}
const gaps=(x0,x1,ops)=>{const r=[];let a=x0;for(const o of [...ops].sort((p,q)=>p.c-q.c)){if(o.c-o.w/2>a+.02)r.push([a,o.c-o.w/2]);a=Math.max(a,o.c+o.w/2)}if(x1>a+.02)r.push([a,x1]);return r};
function panel(k,x0,x1,y0,y1,z,m=ST){frameBox(k,m,x0,x1,y0,y1,z,z+.045,.05);if(x1-x0>.3)k.box(m,x0+.1,x1-.1,y0+.1,y1-.1,z,z+.02)}
function diamond(k,x0,x1,y0,y1,z){k.inst('dia',q=>{q.tris(ST,[-.5,-.5,0,.5,-.5,0,0,0,1,.5,-.5,0,.5,.5,0,0,0,1,.5,.5,0,-.5,.5,0,0,0,1,-.5,.5,0,-.5,-.5,0,0,0,1])},(x0+x1)/2,(y0+y1)/2,z,x1-x0,y1-y0,.13)}
const rep=(x0,x1,st,f)=>{const n=Math.max(1,Math.round((x1-x0)/st)),w=(x1-x0)/n;for(let i=0;i<n;i++)f(x0+(i+.5)*w,w/st)};
// acoperiș în patru ape (sau drept) peste un dreptunghi
let SIMPLU=0;function hip(k,x0,x1,z0,z1,y,rise,over=.7,m='tabla',flat=0){const a=[[x0-over,z0-over],[x1+over,z0-over],[x1+over,z1+over],[x0-over,z1+over]],w=Math.min(x1-x0,z1-z0)/2+over-flat,b=[[x0-over+w,z0-over+w],[x1+over-w,z0-over+w],[x1+over-w,z1+over-w],[x0-over+w,z1+over-w]];
  for(let i=0;i<4;i++){const j=(i+1)%4;k.quad(m,[a[j][0],y,a[j][1]],[a[i][0],y,a[i][1]],[b[i][0],y+rise,b[i][1]],[b[j][0],y+rise,b[j][1]])}
  k.quad(m,[b[0][0],y+rise,b[0][1]],[b[3][0],y+rise,b[3][1]],[b[2][0],y+rise,b[2][1]],[b[1][0],y+rise,b[1][1]]);k.quad('streasina',[a[0][0],y-.02,a[0][1]],[a[1][0],y-.02,a[1][1]],[a[2][0],y-.02,a[2][1]],[a[3][0],y-.02,a[3][1]]);
  if(!SIMPLU)for(const [p,q] of [[a[3],a[2]],[a[2],a[1]],[a[1],a[0]],[a[0],a[3]]]){const f=k.face(p[0],p[1],q[0],q[1]);f.box('zinc',-.02,f.L+.02,y-.14,y+.04,-.1,.04)}}
function chimney(k,x,y,z,h=1.6,w=1.1){k.inst('cos'+w,q=>{q.box('tencuiala',-w/2,w/2,-1,1,-.3,.3);q.box('caramida',-w/2-.07,w/2+.07,.72,.86,-.37,.37);q.box('tencuiala',-w/2-.03,w/2+.03,.86,1.04,-.33,.33)},x,y,z,1,h/1,1)}
