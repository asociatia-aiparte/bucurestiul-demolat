import json,re
r=json.load(open('hm/insule.json'))
o="/* ---------- insule recalculate din rețeaua de străzi (insule2.py): străzile au lățime constantă, tot restul e teren de insulă ---------- */\nconst INS={"
for z in r:
    b,s=r[z];o+=z+':{b:'+json.dumps(b,separators=(',',':'))+',s:'+json.dumps(s,separators=(',',':'))+'},'
open('src/070825_insule.js','w').write(o+'};\n')
