#!/usr/bin/env python3
"""Imaginile de promovare. python3 unelte/promo.py cadre  scrie bl/promo.json (30 orizontale, 30 verticale);
python3 unelte/promo.py text DOSAR_RANDARI DOSAR_IESIRE  pune titlul, explicația și adresa peste imagini (cere Google Chrome)."""
import json,sys,os,math
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# id, zone, cameră, țintă, deschidere, opțiuni, titlu, ce reprezintă, ce s-a întâmplat, [cadru vertical: cameră, țintă, deschidere, opțiuni]
P=[
('spitalul-brancovenesc','baza',[100.1,2.2,8.6],[40.5,7.8,15.3],46,{},'Spitalul Brâncovenesc','Pavilionul cu dungi de cărămidă, din Piața Unirii','Demolat în 1984-1985',None),
('spitalul-de-sus','baza',[150,64,58],[-10,2,-20],48,{'R':280},'Piața Unirii, înainte','Spitalul Brâncovenesc și biserica Domnița Bălașa, văzute de sus','Spitalul, demolat în 1984-1985',None),
('rotonda-spitalului','baza',[.75,1.72,3.05],[-.1,1.95,.6],74,{'mod':'int1'},'Rotonda spitalului','Intrarea Spitalului Brâncovenesc, refăcută după o fotografie veche','Demolată în 1984-1985',None),
('domnita-balasa','baza',[-80,1.9,-80],[-48.9,11,-60.9],60,{},'Domnița Bălașa','Biserica așezămintelor brâncovenești, în grădina spitalului','Singura lor clădire rămasă în picioare',None),
('hala-unirii','baza',[206,3.4,-100],[140,7,-103],62,{'R':230},'Hala Unirii','Hala de fier din fața Hanului lui Manuc, 1872','Demontată în 1986',None),
('mihai-voda-dealul','uranus+baza',[-913,24,-532.3],[-818,8,-478.3],50,{'R':230},'Dealul Mihai Vodă','Arhivele Statului și mănăstirea lui Mihai Viteazul','Arhivele, demolate în 1985',None),
('mihai-voda-biserica','uranus',[-783,2.3,-463],[-805,9.6,-485.5],58,{},'Biserica Mihai Vodă','Ctitoria lui Mihai Viteazul, la locul ei de la 1594','Mutată pe șine în 1985',None),
('uranus-de-sus','uranus',[-1262,27,392],[-1196,3,190],50,{'R':260},'Cartierul Uranus','Străzile de pe dealul unde este azi Casa Poporului','Demolat în anii 1980',None),
('spirea-veche','uranus',[-1230,3,195],[-1197,10,178],60,{},'Biserica Spirea Veche','Strada Uranus nr. 27','Dinamitată în noaptea de 27 aprilie 1984',None),
('alba-postavari','uranus',[-785,3.2,86],[-758,9,66],66,{},'Biserica Alba-Postăvari','Strada Bateriilor nr. 41','Demolată în martie 1984',None),
('arsenalul','uranus',[-1128,2.2,-1],[-1100,7.6,-20.6],56,{},'Arsenalul','Cazarma Alexandria și Monumentul Pompierilor','Demolat în anii 1980',None),
('eroii-pompieri','uranus',[-1114.96,8.2,-11.85],[-1117.5,8.1,-18.5],40,{},'Monumentul Eroilor Pompieri','Sculptura lui Wladimir Hegel, 1901, pe Dealul Spirii','Mutat în 1984, ridicat din nou în 1990',None),
('stadionul-republicii','uranus',[-1345,66,-108],[-1496,3,-50],50,{'R':165},'Stadionul Republicii','Fostul ONEF, așezat în coasta dealului, 1926','Demolat în anii 1980',None),
('vacaresti-de-sus','vac',[1932,82,3078],[2052,0,2990],48,{'R':260},'Mănăstirea Văcărești','Ansamblul ridicat la 1716-1722','Demolat în 1984-1987',None),
('vacaresti-galerii','vac',[2070,1.8,3023.4],[2050,2.4,3022],70,{'exp':-2.6},'Galeriile de la Văcărești','Coloanele de piatră ale mănăstirii','Demolate în 1984-1987',None),
('vacaresti-foisor','vac',[2075,2,2998],[2088,6.4,3020],64,{},'Foișorul stăreției','Mănăstirea Văcărești, prima jumătate a secolului XVIII','Demolat în 1984-1987',None),
('templul-mare-spaniol','est',[411.5,2.4,113],[413.5,7.6,152],46,{},'Templul Mare Spaniol','Cahal Grande, strada Negru Vodă nr. 12','Ars în 1941, ruinele înlăturate în anii 1980',None),
('sinagoga-malbim','est',[689,2.2,172],[681.5,7,148],60,{},'Sinagoga Malbim','800 de locuri, la capătul străzii Căuzași','Demolată în 1986-1987',None),
('or-chudos','est',[494.2,2.4,-108.5],[508,8.6,-98],66,{},'Sinagoga Or Chudoș','Fundătura Sticlari, 1903-1904','Demolată în 1985-1987',None),
('templul-fraterna','est',[519.6,8.6,-76.2],[530.6,6.2,-83.1],68,{},'Templul Fraterna','Sinagogă de breaslă, strada Mămulari, 1863','Demolat în 1986',None),
('casa-vacaresti-45','est',[729.5,1.9,141],[739.5,7.6,128.5],74,{},'Văcărești 45','Casa neoromânească din Piața Căuzași','Demolată în anii 1980',None),
('institutul-medico-legal','est',[486.5,2.2,188.5],[508,8.5,172.5],62,{},'Institutul Medico-Legal','Fondat de Mina Minovici, 1892','Demolat în septembrie 1985',None),
('biserica-olteni','est',[872,1.6,64],[905,11.2,65.5],58,{},'Biserica Olteni','Neogoticul din Calea Văcărești, 1863-1865','Demolată la 12 iunie 1987',None),
('sfanta-vineri','est',[518,2.2,-264],[545,11,-273],74,{},'Sfânta Vineri-Herasca','Biserica din 1645, refăcută în 1839','Demolată în iunie 1987',None),
('salvarea','uranus+baza',[-529,2.6,-466],[-560,7.2,-440],60,{},'Societatea „Salvarea”','Sediul primei ambulanțe din București, din 1908','Demolat în anii 1980',None),
('opereta','baza',[-376,2.2,-208],[-392.5,8.2,-229],66,{},'Teatrul de Operetă','Fostul Teatru Regina Maria, pe malul Dâmboviței','Demolat în 1986',None),
('fabrica-bragadiru','uranus',[-1165,24,770],[-1090,8,815],56,{'R':190},'Fabrica Bragadiru','Fabrica de bere din Calea Rahovei, 1909','Se vede și azi, părăsită',None),
('hotel-marna','gri',[-1520,1.8,-2060],[-1536,10.5,-2047],70,{},'Hotelul Marna','Strada Buzești, lângă Calea Griviței','Demolat în 2010-2011',None),
('calea-mosilor','mos',[1722.4,1.9,-2141],[1728,9,-2174],66,{},'Calea Moșilor','Tramvaiul la colțul cu strada Făinari','Strada, lărgită odată cu demolarea caselor',None),
('stefan-cel-mare','obo',[1330,1.7,-2744],[1420,5,-2728],62,{},'Ștefan cel Mare','Tramvaiul spre Lizeanu și casele dinaintea lărgirii','Demolate în 1978-1982',None),
]
CAD={c[0]:c for c in json.load(open('bl/cadre.json'))}
def cadre():
    O=[]
    for i,z,c,t,f,o,*_,v in P:
        b={'el':24,'so':50,**o};O.append([i+'-o',z,c,t,f,{**b,'W':1920,'H':1080}])
        if v:O.append([i+'-v',z,v[0],v[1],v[2],{**b,**(v[3] if len(v)>3 else {}),'W':1080,'H':1920}])
        else:O.append([i+'-v',z,c,t,round(2*math.degrees(math.atan(1.35*math.tan(math.radians(f/2)))),1),{**b,'W':1080,'H':1920}])
    open('bl/promo.json','w').write('['+',\n'.join(json.dumps(x) for x in O)+']\n');print(len(O),'cadre')
if sys.argv[1]=='cadre':cadre()
