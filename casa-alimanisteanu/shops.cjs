const T=require('three'),b=require('./site/model.js')(T);
const back=(p,n)=>[p[0]-n[0]*2.3,3.2,p[2]-n[1]*2.3];const s=b.shops,o=[];s.forEach((p,i)=>{const n=i<3?b.n1:i<6?b.n2:b.bi;o.push(back(p,n))});require('fs').writeFileSync('lamps.json',JSON.stringify(b.lamps));require('fs').writeFileSync('shops.json',JSON.stringify(o))
