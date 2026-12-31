# Inventarul surselor

Listele complete se generează din cod cu `npm run inventar`. Nu le edita de mână.

- [cladiri.csv](cladiri.csv): fiecare loc, cu coordonate, precizie, înălțime în model, surse și felul în care a fost reconstituit
- [surse.csv](surse.csv): fiecare articol, arhivă sau monografie, cu clădirile care o folosesc
- [fotografii.csv](fotografii.csv): fiecare fotografie, cu autor, an, licență și adresă

Datele de bază sunt în `site/surse.js`: `FOTO` (fotografii libere), `ORIG` (fotografii protejate, doar legate), `SRC` (articole și arhive), `DOV` (legătura dintre clădire și surse, plus explicația).

## Hărți și planuri

| Document | Ce am luat din el | Unde intră în cod | Adresa |
|---|---|---|---|
| Releveul Spitalului Brâncovenesc, 1961, opt planșe | fațada, compartimentarea, acoperișurile | `04_pavilion.js` | https://relevee.uauim.ro/m547/ |
| Planșele spitalului, 1903-1906 | corpul mare, scara, rotonda | `05_spital.js`, `08_interior.js` | http://asezamintelebrancovenesti.blogspot.com/2015/10/ |
| Planul Bucureștiului, 1911, scara 1:5000 | străzi, curbe de nivel, Antim, Cazarma Alexandria, Școala de Ofițeri, stratul 1900 | `relief.py`, `uranus.py`, `sud.py`, `0898_an1900.js`, `site/plan1911.png` | https://commons.wikimedia.org/wiki/File:Bucure%C8%99ti,_harta_1911,_Serviciul_Geografic_al_Armatei.jpg |
| Harta orașului, în jur de 1970 | străzile și cvartalele din Uranus | `uranus.py` → `0707_uranusdate.js` | https://bucurestiivechisinoi.ro/2013/06/cartierul-uranus-tur-de-orizont/ |
| Planul cadastral, 1984 | contururi și etaje în Căuzași, Văcărești și Dudești, străzile din Piața Unirii | `07084_cladiri84.js`, `070855_duddate.js`, `0705_strazi.js` | https://bucurestiivechisinoi.ro/2012/11/toamna-1985-zona-cauzasi-in-curs-de-demolare/ |
| OpenStreetMap | clădirile care există și azi, suprapunerea cu orașul actual | `0709_azi.js`, `070865_suddate.js` | https://www.openstreetmap.org/copyright |
| EU-DEM, 25 m | terenul de la est de Piața Unirii | `date/eudem.txt`, `relief.py` → `0692_relief.js` | https://www.opentopodata.org/ |

Când două planuri se contrazic, are întâietate cel mai apropiat de momentul reconstituit, 1984. Excepțiile sunt notate în [DECIZII.md](DECIZII.md).

## Fotografii văzute, dar neincluse aici

Repository-ul nu conține fotografii protejate, nici fotografiile trimise de Andreea în conversații. Între ele sunt fotografia color a Școlii Romanescu, din 1979, de Adrian Mureșan, și o fotografie interbelică a Arhivelor Statului, cu autor necunoscut nouă. După ele au fost refăcute cele două clădiri.
