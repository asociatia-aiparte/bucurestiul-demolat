import json,subprocess
def j(x,z,h,tx,tz,th,f=60):return f"(()=>{{const c=__casa;const b=c.b;c.cam.position.set({x},b.cota({x},{z})+{h},{z});c.O.target.set({tx},b.cota({tx},{tz})+{th},{tz});c.cam.fov={f};c.cam.updateProjectionMatrix();c.O.update();c.reset()}})()"
U=[["alba",18,j(-791,17,2.4,-764,34,8.5)],["izvorul",18,j(-1414,-220,2.4,-1380,-213,9.5)],["schit",18,j(-918,236,2.4,-884,238,6.5)],["antim",18,j(-584,170,2.4,-550,172,10.5)],["sinod",18,j(-556,206,2.4,-589,209,7)],["clopotnita",18,j(-771,-501,2.2,-752,-489,12.5,68)],["meteorilor43",18,j(-1229,466,1.9,-1210,472,5)],["rahovei122",18,j(-1003,650,2.2,-981,617,7)]]
E=[["malbim",31,j(688,232,2.4,667,207,8)],["jitnita",31,j(588,88,2.4,617,81,8)],["sarbi",31,j(733,345,2.4,760,356,9)],["liceu",31,j(322,236,2.6,358,207,6)],["camera",31,j(-322,370,4,-297,410,12,62)],["manuc",0,j(108,-118,2.6,138,-158,6)]]
for L in(U,E):subprocess.run(['node','poze.cjs',json.dumps([[a,b,c,7] for a,b,c in L])])
