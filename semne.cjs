// toate firmele din toate zonele, ca liste pentru bl/tex.cjs
const T=require('three'),B=require('./site/model.js'),fs=require('fs'),S=new Map();for(const z of [undefined,'uranus','est','dudesti','sud','vac','mos','gri','enei','cot','pan','cal','obo','rah','cra','gra','alb','v1900']){for(const s of B(T,6,0,z).signs){const g=s.ratio??(()=>{return null})();if(g!=null)S.set(s.id+g.toFixed(2),{id:s.id,ratio:g})}}
fs.writeFileSync('/tmp/semne.json',JSON.stringify({semne:[...S.values()]}));console.log(S.size)
