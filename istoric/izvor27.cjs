// Strada Izvor, Splaiul și Strada Mihai Vodă lângă pod, după planul din 1927 (stjur.me, fond ARHET): corectează axele și insulele
const fs=require('fs');const A=(x,y)=>[+(-740.1+.1653*x).toFixed(1),+(-580+.1652*y).toFixed(1)],B=(x,y)=>[+(-920.1+.1653*x).toFixed(1),+(-639.9+.1652*y).toFixed(1)];
const rd=(f,n)=>{const t=fs.readFileSync(f,'utf8'),i=t.indexOf('const '+n+'='),j=t.indexOf('\n',i),l=(j<0?t.slice(i):t.slice(i,j)),m=l.lastIndexOf('}');return[t.slice(0,i)+'const '+n+'=',(0,eval)('('+l.slice(7+n.length,m+1)+')'),l.slice(m+1)+(j<0?'':t.slice(j)),v=>v]};
{const f='src/07081_axe.js',[a,o,b]=rd(f,'AXE'),U=o.uranus;
 U['STR. MIHAI VODĂ']=[[-581,-504],A(905,510),A(820,560),A(600,628),A(420,686),[-700,-456.5],...U['STR. MIHAI VODĂ'].filter(p=>p[0]<-735)];
 U['STR. IZVOR']=[A(905,412),A(870,390),A(780,352),A(560,310),A(250,262),B(1211,600),B(860,540),B(430,462),B(300,452),...U['STR. IZVOR'].filter(p=>p[0]<-890)];
 U['SPLAIUL INDEPENDENȚEI']=[...U['SPLAIUL INDEPENDENȚEI'].filter(p=>p[0]<-880),[-850.7,-588],[-804.4,-584.5],[-754.8,-579],[-720,-573.5],[-690.5,-568.5],[-662.4,-559.5],[-637.6,-546.5],[-612.5,-529.5],[-591.5,-510.5],[-576,-493.5],[-556.5,-468.5],[-541,-445.5],...U['SPLAIUL INDEPENDENȚEI'].filter(p=>p[0]>-523)];
 U['STR. SF. APOSTOLI']=[[-710.5,-533.5],[-704.5,-511],[-700.4,-494],[-697.3,-470],[-697,-458],...U['STR. SF. APOSTOLI'].filter(p=>p[1]>-437)];
 fs.writeFileSync(f,a+JSON.stringify(o)+b)}
{const f='src/070825_insule.js',[a,o,b]=rd(f,'INS'),L=o.uranus.b,g=k=>L.find(q=>q[0]===k);
 // insula dintre Izvor și Mihai Vodă
 g('a16_1')[1]=[A(210,318),A(200,330),A(238,520),A(283,678),A(303,694),A(500,633),A(700,576),A(832,540),A(880,495),A(888,458),A(848,402),A(810,376),A(575,331),A(340,297),A(240,289)];
 // șirul dintre Splai și Izvor, în două bucăți, despărțite de strada Sf. Ilie
 L.push(['izv_v',[B(415,360),B(440,338),B(660,358),B(870,378),B(890,395),B(877,500),B(850,515),B(640,475),B(430,436),B(413,420)]]);
 L.push(['izv_e',[B(945,395),B(965,387),B(1211,410),A(300,90),A(430,126),A(560,190),A(603,238),A(604,268),A(572,291),A(430,270),A(300,249),A(100,216),B(1060,545),B(935,521),B(920,505)]]);
 // dealul Arhivelor: colțul de nord-est
 const mv=g('mv')[1],k=mv.filter(p=>!(p[0]>-812&&p[1]<-500)&&!(p[0]>-709&&p[1]<-498));
 const i=mv.findIndex(p=>p[0]===-705.5&&p[1]===-487.5),v=[...mv.slice(0,i+1),[-706.5,-499],[-710,-515],[-716.5,-532.5],[-723,-537.5],[-758,-543],[-804,-551],...mv.slice(i+1).filter(p=>p[0]<-815)];g('mv')[1]=v;
 // colțul străzii Mihai Vodă cu Splaiul
 const s=g('a16')[1].filter(p=>!(p[1]<-456&&p[0]<-598)&&!(p[0]<-698&&p[1]<-440));g('a16')[1]=[[-576.5,-486],A(800,612),A(600,660),A(325,742),[-689,-455],[-698,-449],...s];
 fs.writeFileSync(f,a+JSON.stringify(o)+b);console.log(JSON.stringify(g('a16')[1]),'\n',JSON.stringify(v))}
