# Decizii și corecturi

Rândurile noi se adaugă sus. Fiecare rând spune ce era greșit, cum s-a aflat și ce s-a schimbat.

| Data | Ce era greșit sau de hotărât | Cum s-a aflat | Ce s-a schimbat |
|---|---|---|---|
| 31.12.2026 | Cazarma Alexandria avea poarta plată și ferestre cu blocuri alternate | două cărți poștale, circa 1900 și 1917, luate din capete opuse | poartă în trepte cu stemă, ferestre pereche și ferestruici, pavilioane de colț cu pilaștri, montanți netezi cu capiteluri, câte șase travee pe aripă; loc deschis cu iarbă în fața porții. Modelul stemei este interpretat |
| 31.12.2026 | Biserica Olteni ieșea în stradă și era prea lungă și prea înaltă la corp | fotografia interbelică trimisă de echipă și două fotografii din 1985 | fațada la linia gardului, corp de 11,8 m înălțime și circa 23 m lungime, turla înaltă deasupra intrării, cupola naosului adăugată; măsurători pe fotografie, cu eroare estimată de 10-15%. Se arată starea interbelică; în 1985 din turla înaltă rămăsese doar baza. Absidele laterale sunt deduse |
| 31.12.2026 | Case, garduri și copaci stăteau pe carosabil și pe șine (Farmacia nr. 38, Str. Labirint, Str. Justiției și altele) | observația echipei, apoi `npm run strazi` pe toate zonele | axele străzilor așezate pe mijlocul culoarului dintre case (`fit.py`, `07081_axe.js`), registru comun al străzilor (`07082_drumuri.js`), contururile care intrau în stradă tăiate; Muzeul Militar, Tipografia Armatei, Școala Poenărescu, Olteni, Spirea Veche, librăria Pann, Electrice și Alimentara mutate cu 2-20 m |
| 31.12.2026 | Sinagoga Malbim era rotită față de stradă și avea garduri de scânduri în față | fotografia color trimisă de echipă | fațada pe aliniamentul străzii, direct la trotuar; gard cu stâlpi de zidărie și fier numai pe latura din stânga |
| 31.12.2026 | Casa cu turlă, Meteorilor 43, avea acoperișul turnului rotit cu 45 de grade | cele două fotografii de Alexandru Ivan | corp cu etaj și calcan spre stradă, turn pătrat cu acoperiș scund de țiglă; rotirea corectată la toate piramidele din model (`lathe` cu 4 laturi) |
| 31.12.2026 | Garduri de scânduri în zona centrală | observația echipei | zidărie cu fier la stradă; scândura a rămas în Uranus, unde apare în fotografii, și între curți |
| 31.12.2026 | Arhivele Statului stăteau pe teren aproape plat, cu detalii lipsă | fotografie interbelică trimisă de Andreea | taluz plantat în jurul aripilor (`Hh` și `dPol` în `0708_uranus.js`), foișor cu coif înalt, contraforți înclinați, ferestre în grupuri de trei, gard scund |
| 31.12.2026 | Strada Uranus trecea prin Cazarma Alexandria, iar zidul incintei intra în clădire | observație pe pagina publică | strada ocolește clădirea pe la sud; planul din 1911 și harta din 1970 diferă acolo cu circa 15 m (`0708_uranus.js`, primele rânduri) |
| 31.12.2026 | Șase biserici foloseau același corp generic | comparație cu Fototeca Ortodoxiei Românești | refăcute separat în `07083_biserici.js`: Bradu Staicu, Sârbi, Jitnița, Izvorul Tămăduirii, Spirea Veche, Alba-Postăvari |
| 31.12.2026 | Alimentara din Piața Puișor avea două niveluri | fotografia din anii 1980 | un singur nivel, cu literele firmei pe plăcuțe |
| 31.12.2026 | Panta de la est de Piața Unirii este prea lină | comparație cu descrierile | lăsată așa: nu avem cote, iar o pantă mai mare ar înclina vizibil cornișele |
| 31.12.2026 | Fotografiile protejate: legături sau miniaturi | discuție în echipă | pagina publică are legături; editorul poate adăuga miniaturi cu scriptul din pachet |
| 31.12.2026 | Bărăția: biserica greșită, turnul bănuit greșit | observație și fotografii | turnul chiar este separat de biserică; biserica a fost refăcută |
| 31.12.2026 | Pridvorul de la Sf. Gheorghe Nou | observație și fotografii | coloane scurte răsucite pe parapet ajurat, șapte arcade sus |
| 31.12.2026 | Școala Romanescu stătea în stradă și era simplificată | observație, fotografia din 1979 | mutată la colț și refăcută |
| 31.12.2026 | Tipografia Armatei, cu peste 300 m prea la nord | planul din 1911 | mutată lângă Calea 13 Septembrie |
| 30.12.2026 | Hanul lui Manuc fără intrări | observație, fotografii din 1867-2023 | gang, galerie de lemn, curte cu cerdacuri |
| 30.12.2026 | Biserica Mihai Vodă, poziție nesigură până la 100 m | planul din 1911 | mutată cu circa 19 m, eroare sub 25 m |
| 30.12.2026 | Cazarma Alexandria, pusă lângă strada Uranus | planul din 1911, o carte poștală | clădire nouă pe Calea 13 Septembrie |
| 30.12.2026 | Antim, fără incintă | planul din 1911, fotografii de azi | turn, chilii, zid |
| 2026 | O clădire peste râu la Podul Izvor | observație | mutată; `npm run rau` verifică tot râul |
| 2026 | Dâmbovița la vedere în Piața Unirii | observație | placă de beton pentru anii 1980; râul descoperit apare în stratul 1900 |
| 2026 | Spitalul oglindit față de Tribunal | observație | ansamblul întors |

## Momentul reconstituit

Orașul este cel din jurul anului 1984. Excepții: Templul Spaniol apare ca înainte de incendiul din 1941, curtea Hanului lui Manuc are căruțe din secolul XIX, iar biserica Văcărești apare întreagă, cu turlele din 1906.
| 31.12.2026 | Străzile păreau blocate de clădiri (Antim, Căuzași) | semnalat de utilizatori; pavajul umplea tot golul dintre insule | insulele se recalculează din axele străzilor (`insule2.py` → `070825_insule.js`); case de umplutură pe toate fronturile, tipice, nu documentate |
| 31.12.2026 | Groapă de 15 m în Piața Puișor | curbele din 1911 fuseseră citite numai pe insule, restul rămăsese la cota zero | platoul continuă la 14,8 m; cota este presupusă constantă |
| 31.12.2026 | Palatul Sfântului Sinod stătea peste strada Justiției | captură trimisă de utilizatori | mutat pe insulă, lângă Antim; poziția de dinaintea translării rămâne aproximativă |
| 31.12.2026 | „Electrice”, Dudești 28 | fotografia lui Cristian Popescu, în articolul despre Dudești | refăcută: colț tăiat, cupolă în opt laturi, așezare pe unghiul real cu strada Asău |
| 31.12.2026 | Calea Moșilor și Calea Griviței | surse în `site/surse.js` | zone noi, `mos` și `gri`, cu grilă proprie de mers |
| 31.12.2026 | Calea Moșilor, comparată imagine cu imagine cu articolul din 2010 al sitului Bucureștii Vechi și Noi | fotografii Dan Vartanian (1976), Hans Oerlemans (1973), Cristian Popescu (1981), Gh. Leahu | fire de tramvai, șirul ruinat de la stația 21 cu blocul din spate, grădina de lângă Venerei, Biserica Olari cu țiglă și turle în opt laturi, merceria mutată pe partea corectă; blocul-lamă de la Obor e așezat aproximativ, din perspectivă |
| 31.12.2026 | Vitrinele caselor cu prăvălie aveau partea de jos acoperită de soclu, în toate zonele | comparația cu fotografiile | soclu scund și ușă până la trotuar |
| 31.12.2026 | Tramvaiul V54 și Dacia 1300 | fotografii Wikimedia Commons | refăcute; numerele de parc, interiorul și poziția exactă a ușilor sunt presupuse |
| 31.12.2026 | Cinema Marconi | Wikipedia, ARCEN | refăcut cu turn de colț și litere; restaurare începută în 2026 |
| 31.12.2026 | Piațetă goală în fața Bisericii Olteni | semnalat de utilizatori; fusese pusă ca să rămână liber unghiul fotografiei interbelice | înlocuită cu o străduță, ca pe planul din 1911, și front de case tipice |
| 31.12.2026 | Pavaj gol și dungă neagră lângă Sf. Vineri, la întâlnirea a două zone | semnalat de utilizatori | insulă cu case tipice între bulevardul 1848 și Sf. Vineri; iarba din curtea bisericii scoasă din stradă |
| 31.12.2026 | Zonele se construiesc pe un fir separat (Web Worker) | pagina îngheța cât se construia o zonă | dacă browserul nu îngăduie, se construiește ca înainte |
| 31.12.2026 | Biserica Enei, zonă nouă | fotografii Willy Pragher (6 mai 1944, CC BY 4.0) și Radu Ștefănescu (aprilie 1977, domeniu public); contururi OpenStreetMap | dimensiuni măsurate pe fotografie, eroare estimată 10-15%; fațada de vest, locul exact și Blocul Dunărea sunt aproximative |
