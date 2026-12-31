old=open('/home/claude/casa/site/index.html').read()
head='''<!DOCTYPE html>
<html lang="ro"><head><meta charset="utf-8"><title>Bucureștiul demolat: Spitalul Brâncovenesc, Cartierul Uranus, Hala Unirea</title>
<meta name="claude:search" content="Reconstituire 3D interactivă a Spitalului Brâncovenesc din București, demolat în 1984-1985, cu interioarele principale, biserica Domnița Bălașa, Hala Unirii, Palatul de Justiție, Piața Unirii și Piața Operetei. Modelul se rotește, i se poate ridica acoperișul și arată sursa fiecărei forme.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600&family=Old+Standard+TT&display=swap">
<style>
:root{color-scheme:light dark;--bg:light-dark(#f5f2ec,#161a1d);--ink:light-dark(#20282d,#ece7dc);--mut:light-dark(#566068,#a9b1b5);--cu:light-dark(#8a3526,#e79a85);--ln:light-dark(#d6d0c4,#343c41);--sl:#27343c;--sl2:#3b4c56;--st:#f3eee2}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 "Hanken Grotesk",system-ui,sans-serif;overflow-x:clip}
h1,h2{font-family:"Old Standard TT",Georgia,serif;font-weight:400;line-height:1.08;margin:0;text-wrap:balance}h2{font-size:clamp(30px,4vw,44px)}h3{margin:0 0 8px;font-size:20px;line-height:1.25}
.w{max-width:1240px;margin:auto;padding:0 20px}a{color:var(--cu)}p{margin:0 0 1em;max-width:62ch}button{font:600 15px/1.2 "Hanken Grotesk",system-ui,sans-serif;min-height:44px;cursor:pointer}:focus-visible{outline:3px solid #d0654c;outline-offset:2px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
#st{position:relative;height:min(84svh,900px);min-height:480px;background:#a9c0d2 url(randari/piata.jpg) 50% 50%/cover}
#st canvas{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .8s;cursor:grab}#st.on canvas{opacity:1}#st canvas:active{cursor:grabbing}
#ti{position:absolute;left:0;top:0;background:var(--sl);color:var(--st);padding:20px 26px 18px;max-width:min(430px,calc(100% - 76px));pointer-events:none}#ti h1{font-size:clamp(29px,3.4vw,42px)}#ti p{margin:8px 0 0;font-size:16px;line-height:1.45}
#rep{position:absolute;inset:0;overflow:hidden;pointer-events:none}#rep span{position:absolute;left:0;top:0;visibility:hidden;white-space:nowrap;font-size:13px;line-height:1.2;background:#fffdf8;color:#22201c;padding:4px 9px 4px 7px;border-left:5px solid var(--c);box-shadow:0 1px 4px rgba(0,0,0,.35)}#rep span::after{content:"";position:absolute;left:50%;top:100%;height:9px;border-left:1.5px solid #fffdf8}#wait{position:absolute;right:16px;top:16px;background:var(--sl);color:var(--st);padding:10px 14px;font-size:15px}#st.on #wait{display:none}
#zm{position:absolute;right:16px;top:16px;display:grid;gap:6px}#zm button{width:44px;font-size:22px;border:0;background:var(--st);color:#20282d}
#cap{position:absolute;left:0;bottom:0;background:var(--sl);color:var(--st);padding:9px 20px;font-size:15px;max-width:100%;pointer-events:none}
#ct{background:var(--sl);color:var(--st)}#ct .w{display:flex;flex-wrap:wrap;gap:16px 34px;padding-block:16px 20px;align-items:end}#ct fieldset{border:0;margin:0;padding:0}#ct legend{padding:0 0 6px;font-size:14px;color:#c4ced2}.r{display:flex;flex-wrap:wrap;gap:4px}
#ct button{border:0;background:var(--sl2);color:var(--st);padding:0 15px}#ct button:hover{background:#4d616c}#ct button[aria-pressed=true]{background:var(--st);color:var(--sl)}#ct button:disabled{opacity:.45;cursor:default}
#key{flex-basis:100%;display:none;gap:6px 22px;flex-wrap:wrap;font-size:15px}#key.v{display:flex}#key i{display:inline-block;width:14px;height:14px;margin-right:7px;vertical-align:-1px}
@media(max-width:700px){#st{height:60svh;min-height:380px}#ti{padding:12px 16px}#ti p{display:none}}
#in{padding:64px 0 56px}.two{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:28px 64px;align-items:start}#in p{margin-top:18px}
dl{margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 28px}dt{font-size:15px;color:var(--mut);line-height:1.4}dd{margin:0;font:400 clamp(36px,4.6vw,56px)/1 "Old Standard TT",Georgia,serif;color:var(--cu)}dl div{display:flex;flex-direction:column-reverse;justify-content:flex-end;gap:6px}
.ga{padding:60px 0 64px}.dk{background:var(--sl);color:var(--st)}.ga figure{margin:0;display:flex;flex-direction:column}.ga img{width:100%;height:100%;object-fit:cover;display:block}.ga figcaption{padding-top:8px;font-size:15px;line-height:1.4;color:var(--mut)}.dk figcaption{color:#cbd4d7}
.g{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:26px 18px;margin-top:28px}.g .im{flex:1;overflow:hidden}.a{grid-column:span 6}.a .im{aspect-ratio:16/9}.b{grid-column:span 3}.b .im{aspect-ratio:4/3}.c{grid-column:span 2}.c .im{aspect-ratio:4/3}
.t{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:28px}.t>div{padding:24px 22px 14px;color:#fff}.t p{font-size:16px;line-height:1.5}
#ho{padding:0 0 64px}#so{border-top:1px solid var(--ln);padding:44px 0 70px}#so ul{margin:0;padding:0;list-style:none}#so li{padding:12px 0;border-bottom:1px solid var(--ln);line-height:1.45}
@media(max-width:900px){.two{grid-template-columns:minmax(0,1fr)}.t{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:700px){.b,.c{grid-column:span 6}.t{grid-template-columns:minmax(0,1fr)}}
</style></head><body>
'''
F=lambda c,f,alt,cap:f'<figure class="{c}"><div class="im"><img loading="lazy" onerror="this.closest(\'figure\').remove()" src="randari/{f}.jpg" alt="{alt}"></div><figcaption>{cap}</figcaption></figure>\n'
body='''<section id="st" aria-label="Model 3D interactiv"><div id="ti"><h1>Bucureștiul demolat</h1><p>Spitalul Brâncovenesc, Cartierul Uranus, Hala Unirea și străzile din jur, reconstruite după relevee, hărți și fotografii.</p></div>
<div id="wait" role="status">Se construiește modelul…</div><div id="zm"><button id="zp" aria-label="Apropie">+</button><button id="zo" aria-label="Depărtează">−</button></div><div id="rep" hidden aria-hidden="true"></div><div id="cap" aria-live="polite"></div></section>
<section id="ct"><div class="w">
<fieldset><legend>Afară</legend><div class="r" id="ve"></div></fieldset>
<fieldset><legend>Cartierul Uranus</legend><div class="r" id="vu"></div></fieldset>
<fieldset><legend>Văcărești, Căuzași, Mitropolie</legend><div class="r" id="vs"></div></fieldset>
<fieldset><legend>Înăuntru</legend><div class="r" id="vi"></div></fieldset>
<fieldset><legend>Lumina</legend><div class="r"><button id="zi" aria-pressed="true">Zi</button><button id="nz" aria-pressed="false">Noapte</button></div></fieldset>
<fieldset><legend>Străzi</legend><div class="r"><button id="nu" aria-pressed="false">Numele străzilor</button><button id="re" aria-pressed="false">Școli, magazine, monumente</button></div></fieldset>
<fieldset><legend>Atunci și acum</legend><div class="r"><button id="az" aria-pressed="false">Suprapune orașul de azi</button></div></fieldset>
<fieldset><legend>Locul Magazinului Unirea</legend><div class="r"><button id="e5" aria-pressed="false">Înainte de 1960 (presupus)</button><button id="e7" aria-pressed="true">Magazinul din 1976</button></div></fieldset>
<fieldset><legend>Sursa formei</legend><div class="r"><button id="ce" aria-pressed="false">Arată cât de sigur este</button></div></fieldset>
<div id="key"><span><i style="background:#2f7f9a"></i>releveu sau planșă de proiect</span><span><i style="background:#5fa07c"></i>fotografii sau clădirea de azi</span><span><i style="background:#d9b08c"></i>dedus</span><span><i style="background:#b0472f"></i>ipoteză</span><span><i style="background:#c9c9c4"></i>context schematic</span></div>
</div></section>
<section id="in"><div class="w two"><div><h2>Două clădiri sub același nume</h2><p>Pavilionul cu dungi de cărămidă și piatră, din Piața Unirii, adăpostea administrația, locuințele și farmacia. Spitalul propriu-zis, ridicat în 1903-1906, se afla în spatele lui: două aripi lungi care se întâlneau într-o rotondă cu cupolă.</p><p>Ansamblul stătea între Palatul de Justiție și Piața Unirii. Biserica Domnița Bălașa era în grădina lui și este singura clădire a așezămintelor rămasă în picioare.</p></div>
<dl><div><dt>fațada pavilionului spre piață</dt><dd>~80 m</dd></div><div><dt>înălțimea pavilionului</dt><dd>~16,5 m</dd></div><div><dt>lungimea fiecărei aripi a spitalului</dt><dd>80-90 m</dd></div><div><dt>demolarea</dt><dd>1984-85</dd></div></dl></div></section>
<section class="ga dk"><div class="w"><h2>Spitalul, văzut din afară</h2><div class="g">'''
body+=F('a','piata','Pavilionul cu dungi văzut din Piața Unirii','Pavilionul din Piața Unirii, așa cum se vedea de la stația de tramvai.')
body+=F('b','ornamente','Rezalitul cu capiteluri și friză cu palmete','Rezalitul: capiteluri compozite, bolțari alternați, friză cu palmete, vârfuri de diamant.')
body+=F('b','intrare','Intrarea cu inscripția Așezămintele Brâncovenești','Intrarea, cu inscripția „Așezămintele Brâncovenești” și cele patru arce de deasupra.')
body+=F('b','rotonda-afara','Rotonda cu cupolă a spitalului','Rotonda spitalului mare, la întâlnirea celor două aripi, cu cupola nervurată.')
body+=F('b','consultatii','Pavilionul de consultații gratuite','Pavilionul de consultații gratuite, după fațada cotată din 1903.')
body+=F('a','aerian','Ansamblul văzut de sus, dinspre Piața Unirii','Ansamblul de sus, dinspre Piața Unirii: în spate, biserica și Palatul de Justiție.')
body+='</div></div></section>\n<section class="ga"><div class="w"><h2>Înăuntru</h2><div class="g">'
body+=F('b','rotonda','Rotonda de la intrare cu busturi și blazoane','Rotonda de la intrare, după o fotografie de epocă. Culorile pereților sunt interpretate.')
body+=F('b','scara','Scara monumentală cu balustri','Scara despre care martorii spuneau că era cea mai frumoasă din Europa, după secțiunea originală.')
body+=F('b','scara-etaj','Scara văzută de la etajul întâi','Aceeași scară, de la etajul întâi.')
body+=F('b','culoar','Culoarul spitalului','Culoarul cu arce turtite, după o fotografie din 1931.')
body+=F('c','salon','Salon cu paturi','Un salon. Dimensiunile și mobilierul sunt deduse.')
body+=F('c','operatii','Sala de operații cu vitraj curbat','Sala de operații, cu vitrajul curbat din fotografie.')
body+=F('c','plan','Pavilionul fără acoperiș','Pavilionul cu acoperișul ridicat: camerele urmează planul din 1961.')
body+='</div></div></section>\n<section class="ga dk"><div class="w"><h2>În jurul lui, înainte de demolări</h2><div class="g">'
body+=F('a','strazi','Harta 3D a străzilor cu nume','Străzile, trasate după planul cadastral din 1984: Splaiul Unirii, Calea Rahovei, bulevardul George Coșbuc, Bibescu Vodă, Halelor.')
body+=F('b','biserica','Biserica Domnița Bălașa','Biserica Domnița Bălașa, 1881-1885, cu pridvorul pe coloane albe.')
body+=F('b','hala','Hala Unirii','Hala Unirii, din fier și cărămidă, terminată în 1872 și demolată în 1986.')
body+=F('a','tribunal','Palatul de Justiție','Tribunalul (Palatul de Justiție), 1890-1895.')
body+=F('a','natiuni','Blocurile cu gloriete din Piața Operetei','Piața Operetei, azi Piața Națiunilor Unite: Adriatica, cu loggia pe acoperiș, și Agricola-Fonciera, cu glorieta rotundă.')
body+='</div></div></section>\n<section class="ga"><div class="w"><h2>De la Piața Unirii la Sf. Gheorghe</h2><div class="g">'
body+=F('a','bulevard','Sf. Ioan Nou și bulevardul 1848','Sf. Ioan Nou pe vechiul amplasament, pe fosta Cale Șerban Vodă. Biserica a fost mutată cu 23 de metri în 1986.')
body+=F('b','unirea50','Casele de pe strada Halelor','Casele de pe strada Halelor, demolate în anii 1960. Fațadele sunt presupuse.')
body+=F('b','unirea76','Magazinul Unirea în 1976','Același loc după 1976: Magazinul Unirea, cu fațadele inițiale din aluminiu și sticlă. Desenul lor exact este dedus.')
body+=F('b','baratia','Turnul Bărăției','Turnul Bărăției, la bulevardul 1848.')
body+=F('b','sfgheorghe','Biserica Sf. Gheorghe Nou','Sf. Gheorghe Nou, cu pridvorul pe coloane torsadate și statuia lui Constantin Brâncoveanu.')
body+=F('a','vulturul','Magazinul La Vulturul de Mare cu Peștele în Ghiare','La Vulturul de Mare cu Peștele în Ghiare, în Casa Langhaus, colțul Căii Moșilor cu strada Bărăției. Clădirea există și azi.')
body+='</div></div></section>\n<section class="ga"><div class="w"><h2>Mihai Vodă și Dâmbovița</h2><div class="g">'
body+=F('a','mihaivoda','Arhivele Statului și mănăstirea Mihai Vodă','Arhivele Statului și mănăstirea Mihai Vodă, dinspre Parcul Arhivelor. Incinta urmează o vedere aeriană din 1927.')
body+=F('b','biserica-mihaivoda','Biserica Mihai Vodă în curtea Arhivelor','Biserica, la locul ei inițial, după o fotografie de dinaintea mutării din 1985.')
body+=F('b','dambovita','Dâmbovița la Podul Izvor','Dâmbovița la Podul Izvor. De la Piața Operetei spre Piața Unirii râul curgea acoperit.')
body+='</div></div></section>\n<section class="ga dk"><div class="w"><h2>Cartierul Uranus</h2><div class="g">'
body+=F('a','uranus','Cartierul Uranus văzut de sus, cu numele locurilor','Cartierul de sus, cu școlile, bisericile, monumentele și cazărmile marcate.')
body+=F('b','romanescu','Școala Romanescu','Școala Romanescu, la colțul străzilor Mihai Vodă și Uranus.')
body+=F('b','arsenal','Cazarma Alexandria','Cazarma Alexandria, la Arsenal.')
body+=F('b','pompieri','Monumentul Eroilor Pompieri','Monumentul Eroilor Pompieri, 1901.')
body+=F('b','spirea','Biserica Spirea Veche','Biserica Spirea Veche, demolată în 1984.')
body+=F('b','meteorilor','Strada Meteorilor','Strada Meteorilor. Cele mai multe case sunt tipuri caracteristice cartierului, nu portrete ale unor case anume.')
body+=F('b','casa-ivan','Casa de pe Meteorilor 37','Meteorilor 37, casă art deco, după o fotografie din anii demolării.')
body+=F('b','minotaurului','Casa de pe Minotaurului 34','Casa de pe strada Minotaurului, după o fotografie din 1982.')
body+=F('a','stadion','Stadionul Republicii','Stadionul Republicii, în coasta dealului.')
body+='</div></div></section>\n<section class="ga"><div class="w"><h2>Căuzași, Calea Văcărești, Sfânta Vineri</h2><div class="g">'
body+=F('a','vacaresti','Zona Căuzași și Calea Văcărești văzută de sus','De la Magazinul Unirea spre Calea Văcărești. Contururile a 220 de clădiri sunt extrase din planul cadastral din 1984, golurile sunt completate cu case tipice.')
body+=F('b','iml','Institutul Medico-Legal','Institutul Medico-Legal „Mina Minovici”, 1892, demolat în 1985.')
body+=F('b','sfvineri','Biserica Sfânta Vineri-Herasca','Biserica Sfânta Vineri-Herasca și Așezămintele Herescu-Năsturel, demolate în iunie 1987. Locul este aproximativ.')
body+=F('b','olteni','Biserica Olteni','Biserica Olteni, demolată în iunie 1987.')
body+=F('b','mitropolia','Dealul Mitropoliei','Dealul Mitropoliei, cu catedrala și Palatul Camerei Deputaților, simplificate.')
body+='</div></div></section>\n<section class="ga dk"><div class="w"><h2>Atunci și acum</h2><div class="g">'
body+=F('a','azi','Orașul de azi suprapus peste cartierul Uranus','Cu roșu, Casa Poporului. Cu albastru, bulevardele și blocurile construite după demolări, peste străzile dispărute.')
body+='</div></div></section>\n<section class="ga"><div class="w"><h2>Noaptea</h2><div class="g">'
body+=F('a','noapte-tribunal','Tribunalul noaptea','Tribunalul luminat. Reflectoarele de pe fațade sunt o alegere de prezentare, nu iluminatul real din anii 1980.')
body+=F('b','noapte-piata','Pavilionul spitalului noaptea','Pavilionul spitalului, la lumina felinarelor.')
body+=F('b','noapte-operetei','Piața Operetei noaptea','Piața Operetei.')
body+='''</div></div></section>
<section id="ho"><div class="w" style="padding-top:60px"><h2>Cât de fidel este modelul</h2><div class="t">
<div style="background:#24677e"><h3>Releveu și planșe</h3><p>Fațada pavilionului spre piață, partea laterală cu scară, compartimentarea lui, ornamentele și acoperișurile. Scara spitalului urmează o secțiune publicată la dimensiune mică, așa că detaliile ei sunt aproximative.</p></div>
<div style="background:#3c7a57"><h3>Fotografii</h3><p>Fațadele spitalului mare, rotonda pe dinafară și pe dinăuntru, culoarul, sala de operații, biserica, Palatul de Justiție, blocurile din Piața Operetei. Hala Unirii urmează fotografii vechi ale Halei Ghica, numele de pe planul din 1911. Sf. Ioan Nou, Bărăția, Sf. Gheorghe Nou și frontul bulevardului 1848 urmează tot fotografii. Tot după fotografii sunt făcute Institutul Medico-Legal, Sfânta Vineri, Olteni, bisericile din Uranus și șase case de acolo. Biserica Mihai Vodă, incinta Arhivelor Statului, Școala Romanescu, cazarma Arsenalului, Monumentul Pompierilor și Casa Langhaus urmează fotografii, cu dimensiuni estimate. Automobilele Dacia 1310 și tramvaiele V54 sunt modelate tot după fotografii.</p></div>
<div style="background:#8a6244"><h3>Dedus</h3><p>Fațadele spre curte, saloanele, gardul, azilul și corpurile mici, cu amprenta din planul din 1984. La fel, fațadele caselor din Căuzași și Văcărești, al căror contur și număr de etaje vin din planul din 1984. Și casele dintre Piața Unirii și Sf. Gheorghe: conturul celor existente azi vine din OpenStreetMap, fațadele sunt presupuse. În Uranus, străzile și cvartalele vin dintr-o hartă din jurul anului 1970, iar casele sunt tipuri caracteristice, așezate de noi pe parcele presupuse. Etichetele caselor și ale magazinelor arată locul aproximativ.</p></div>
<div style="background:#9c3b26"><h3>Ipoteză</h3><p>Folosirea arcului cu inscripție drept gang pentru trăsuri: planul din 1961 îl arată deja închis. Torțierele scării, volumul Teatrului de Operetă și biserica Sfântul Spiridon Vechi. Blazoanele și motivele pictate sunt desene simplificate; chipurile busturilor și statuile Tribunalului sunt interpretate. Relieful dealului Uranus este estimat, cu o singură cotă documentată, la Mihai Vodă. Locul bisericii Mihai Vodă este luat de pe hartă, la circa 200 m de cel actual, deși sursele dau 289 m pentru mutare. Sinagoga Malbim, Palatul Sfântului Sinod și clădirile de pe Dealul Mitropoliei sunt volume simplificate. Secțiunea albiei Dâmboviței este dedusă, iar terenul de la est de Piața Unirii este redat plat, deși urca vreo 6 metri. Numărul travelor halei și fațadele ei laterale sunt aproximate.</p></div>
</div><p style="margin-top:22px">Restul caselor din jur au amprenta și poziția aproximate după plan, iar fațadele lor sunt schematice. Cele de la orizont doar umplu fundalul. Dimensiunile vin din scări grafice și pot greși cu câteva procente.</p></div></section>
<section id="so"><div class="w two"><div><h2>Surse</h2><p style="margin-top:16px">Unele articole atribuie spitalul arhitectului Cristofi Cerchez. Cercetarea din arhiva Așezămintelor îl indică pe inginerul Cesare Fantoli, variantă urmată aici.</p></div><ul>
<li><a href="https://relevee.uauim.ro/m547/">Arhiva de relevee UAUIM</a>: releveul din 1961, opt planșe</li>
<li><a href="http://asezamintelebrancovenesti.blogspot.com/2015/10/">Așezămintele Brâncovenești, proiect de cercetare</a>: planșele din 1903-1906, fotografii</li>
<li><a href="https://domnitabalasa.ro/wp-content/uploads/2022/05/Spitalul-Brancovenesc-WATERMARK-2-low.pdf">Spitalul Brâncovenesc, monografie, Editura Basilica</a>: rotonda, culoarul, sala de operații</li>
<li><a href="https://ideiurbane.ro/asezamintele-brancovenesti/">Idei Urbane, Andrei Popescu</a>: planurile din 1911 și 1984, prima reconstituire digitală a ansamblului</li>
<li><a href="https://www.revistaconstructiilor.eu/index.php/2017/03/11/aduceri-aminte-monumente-de-altadata-spitalul-brancovenesc/">Revista Construcțiilor</a>: planșeele din beton armat</li>
<li><a href="http://bucurestiivechisinoi.ro/2010/02/piata-unirii-fara-istorie/">Bucureștii Vechi și Noi</a>: Piața Unirii și <a href="https://bucurestiivechisinoi.ro/2018/12/atunci-si-acum-piata-natiunilor-unite/">Piața Operetei</a></li>
<li>Bucureștii Vechi și Noi: <a href="https://bucurestiivechisinoi.ro/2014/02/piata-unirii/">Piața Unirii, străzile și panorama din 1959</a>, <a href="https://bucurestiivechisinoi.ro/2010/12/hala-unirii/">zona halelor și bulevardul</a>, <a href="https://bucurestiivechisinoi.ro/2021/03/atunci-si-acum-piata-sfantul-gheorghe/">Piața Sf. Gheorghe</a></li>
<li>Cartierul Uranus: <a href="https://bucurestiivechisinoi.ro/2013/06/cartierul-uranus-tur-de-orizont/">tur de orizont, cu harta din 1969</a>, <a href="http://bucharestunknown.blogspot.com/2009/11/la-poalele-dealului-mihai-voda-se-afla.html">Unknown Bucharest, hărți și biserici</a></li>
<li>Mihai Vodă: <a href="http://bucharestunknown.blogspot.com/2009/11/povestea-manastirii-mihai-voda.html">vederea aeriană din 1927 și fotografii</a>, <a href="https://bucurestiivechisinoi.ro/2025/04/manastirea-mihai-voda-2/">latura de nord în 1984</a>, <a href="http://www.monumenteromania.ro/index.php/monumente/detalii/ro/Ansamblul%20Bisericii%20Mihai%20Voda/1958">planul și etapele de construcție</a>, <a href="https://ziarullumina.ro/actualitate-religioasa/documentar/biserici-mutate-din-calea-dictatorilor-60124.html">cotele mutării</a></li>
<li>Căuzași și Văcărești: <a href="https://bucurestiivechisinoi.ro/2012/11/toamna-1985-zona-cauzasi-in-curs-de-demolare/">planul cadastral din 1984 și fotografii din 1985</a>, <a href="https://bucurestiivechisinoi.ro/2010/09/fostele-cladiri-de-pe-traseul-bulevardului-unirii-ii/">clădirile de pe traseul bulevardului Unirii</a>, <a href="https://bucurestiivechisinoi.ro/2023/07/bucuresti-intre-19-20-iunie-1987-acest-ansamblu-din-piata-sf-vineri-a-fost-demolat/">Sfânta Vineri</a></li>
<li><a href="https://ouatib.blogspot.com/2017/06/">Once upon a time in Bucharest</a>: La Vulturul de Mare cu Peștele în Ghiare</li>
<li>Wikipedia: <a href="https://ro.wikipedia.org/wiki/Biserica_Sf%C3%A2ntul_Ioan_Pia%C8%9B%C4%83">Biserica Sf. Ioan Piață</a></li>
<li>Wikipedia și Wikimedia Commons: fotografii cu <a href="https://en.wikipedia.org/wiki/Palace_of_Justice,_Bucharest">Palatul de Justiție</a> și cu <a href="https://en.wikipedia.org/wiki/Dacia_1310">Dacia 1310</a></li>
<li><a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>: amprentele clădirilor care există și azi, din Piața Națiunilor Unite până la Sf. Gheorghe, și clădirile de azi din suprapunere</li>
</ul></div></section>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"}}</script>
<script src="look.js"></script><script src="model.js"></script>
'''
js=open('viewer.js').read()
open('site/index.html','w').write(head+body+'<script type="module">\n'+js+'\n</script></body></html>')
