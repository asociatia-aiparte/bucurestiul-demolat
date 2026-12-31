import json
d=json.load(open('hm/dud.json'))
st=[[n,w,p] for n,w,p in d['st']]
open('src/070855_duddate.js','w').write("// Calea Dudești și Theodor Speranția: contururi din planul cadastral din 1984 (B) și case care există și azi, din OpenStreetMap (O)\nconst DB84='"+d['b']+"';\nconst DOSM='"+d['osm']+"';\nconst DST="+json.dumps(st,ensure_ascii=False,separators=(',',':'))+";\n")
