cd "$(dirname "$0")"; D=pachet/bucurestiul-demolat; rm -rf pachet; mkdir -p $D/site $D/server
cp -r pub/* $D/site/; cp pachet_extra/{manifest.webmanifest,sw.js,icon-192.png,icon-512.png} $D/site/
sed -i "s/__VER__/$(date +%Y%m%d%H%M)/" $D/site/sw.js; sed -i "s/instalabil:false/instalabil:true /" $D/site/config.js
cp pachet_extra/primire_amintiri.py $D/server/; cp pachet_extra/CITESTE.txt "pachet_extra/Adauga miniaturi.command" $D/
node -e 'global.window={};require("vm").runInThisContext(require("fs").readFileSync("site/surse.js","utf8"));const o=[];for(const k in window.ORIG)for(const r of window.ORIG[k])o.push([k,...r].join("|"));require("fs").writeFileSync(process.argv[1],o.join("\n")+"\n")' $D/miniaturi-lista.txt
rm -f bucurestiul-demolat-site.zip; (cd pachet && python3 - <<'P'
import zipfile,os
z=zipfile.ZipFile('../bucurestiul-demolat-site.zip','w',zipfile.ZIP_DEFLATED,compresslevel=9)
for r,_,f in sorted(os.walk('bucurestiul-demolat')):
    for n in sorted(f):
        q=os.path.join(r,n)
        if n.endswith('.command'):
            i=zipfile.ZipInfo(q);i.external_attr=0o100755<<16;i.compress_type=zipfile.ZIP_DEFLATED;i.create_system=3;z.writestr(i,open(q,'rb').read())
        else:z.write(q)
z.close();print(len(z.namelist()))
P
); ls -la bucurestiul-demolat-site.zip; cat $D/site/config.js
