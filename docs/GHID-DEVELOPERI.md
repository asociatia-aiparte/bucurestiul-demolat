# Ghid pentru developeri

## Cum este construit modelul

`npm run build` lipește fișierele `src/0*.js`, în ordine alfabetică, în `site/model.js`. Toate sunt în interiorul aceleiași funcții: `01_lib.js` o deschide, `09_build.js` o închide. De aceea un fișier din `src/` nu merge singur, iar numele de funcții și constante trebuie să fie unice în tot folderul.

```js
buildSpital(THREE, QS, 0, zona)  // QS: 1 = detaliat, 7 = ușor
```

| Zona | Ce conține | Fișierul principal |
|---|---|---|
| fără valoare | Piața Unirii, spitalul, bulevardul 1848 | `07_oras.js`, `0705_strazi.js`, `0706_nordest.js` |
| `uranus` | Uranus, Mihai Vodă, Antim | `0708_uranus.js` |
| `est` | Căuzași, Calea Văcărești | `07085_est.js` |
| `dudesti` | Calea Dudești, Theodor Speranția | `07086_dudesti.js` |
| `sud` | Dealul Mitropoliei, sudul Căii Rahovei | `07087_mitropolie.js`, `07088_sud.js` |
| `vac` | Mănăstirea Văcărești | `07089_vacaresti.js` |
| `v1900` | stratul 1900, combinat cu baza în `site/vechi19.js` | `0898_an1900.js` |

## Clasa K, cadrul de lucru

Un `K` este un sistem de axe local: x în lungul fațadei, y în sus, z în afara zidului.

- `k.box(mat, x0,x1, y0,y1, z0,z1)`, `k.quad`, `k.poly(mat, puncte, z0,z1)`, `k.lathe` (coloane, cupole), `k.prof` (cornișe), `k.arc`, `k.tube`, `k.blob`
- `k.wall(mat, x0,x1, y0,y1, z, goluri, grosime)`, cu goluri de forma `{c, w, y0, ys, arch}`
- `k.face(x0,z0, x1,z1)` dă cadrul unei laturi; `k.sub(x,y,z)` mută cadrul
- `k.inst(nume, constructie, x,y,z, sx,sy,sz)` pentru tot ce se repetă: se construiește o dată și se desenează de multe ori
- `winI` (fereastră completă), `frameBox`, `usaB`, `tambur`, `calota`, `zidB`, `acopB`, `contur` pentru biserici

**Capcane:**
- Laturile unui contur se parcurg cu exteriorul în afară. Dacă ferestrele apar negre în fața zidului, cadrul este oglindit.
- Numele dat la `inst` este cheia piesei. Două piese diferite cu același nume devin una singură.
- Poligoanele folosesc puncte în sens trigonometric.
- Un `rnd()` în plus schimbă toate casele generate după el. Folosește un `seed` propriu, salvat și refăcut, ca în `vacarestiM()`.
- Un material nou se pune în `site/look.js` (`CULORI`, `RUG`, eventual `TX`), apoi rulezi `node bl/tex.cjs`. Altfel iese gri în Blender.

## Cum adaugi sau corectezi o clădire

1. **Sursa întâi.** Găsește fotografia sau planul și notează autorul, anul, licența și adresa.
2. **Locul.** Citește coordonatele de pe plan și treci eroarea estimată. Vezi [MASURATORI.md](MASURATORI.md).
3. **Modelul.** Scrie o funcție proprie, comparând cu fotografia: numărul de ferestre, forma arcelor, acoperișul, treptele, gardul. Nu refolosi un corp generic dacă ai fotografie.
4. **Previzualizarea.** Pornește `npm start`, apoi:
   ```bash
   V='[["test",[2012,1.9,2973],[2034,9,2985],70]]' node mic.cjs vac 1 /tmp/pv 1000 660 "0,50,0" "2045,0,2984" 50 200
   ```
   `V` este o listă de `[nume, cameră, țintă, unghi]`; ultimul număr este raza desenată.
5. **Fișa.** Adaugă locul în `site/locuri.js` și sursele în `site/surse.js`. Scrie ce este dedus.
6. **Imaginea.** Adaugă cadrul în `bl/cadre.json`, apoi `QS=1.3 bash bl/randeaza.sh "nume" 1400 788 22` și `bash imagini.sh`. Durează câteva minute de imagine. Vederile din Breviarul Citadin le scrie `node unelte/poze.cjs` în `bl/poze.json`; se randează cu `python3 unelte/randeaza.py bl/poze.json iesire` sau din Actions.
7. **Mersul pe străzi.** Dacă ai mutat clădiri sau străzi: `npm run pasi`. Dacă ai lucrat lângă Dâmbovița: `npm run rau`; rezultatul normal are două rânduri „V”, la poduri.
8. **Verificarea.** `npm test`, `npm run inventar`, apoi un rând nou în [DECIZII.md](DECIZII.md).

## Pagina

`nou/index.html`, `nou/app.js` și `nou/viewer.js` se editează direct. Până pe 31 decembrie 2026, `index.html` și `viewer.js` erau generate de scripturile din `istoric/`. Nu le mai rula: ar șterge modificările noi.

Zonele se încarcă la cerere; în memorie rămân cel mult trei. Pentru o zonă nouă modifici `parteXZ()` și `PRT` în `viewer.js`, ramura din `09_build.js` și listele din `bake.cjs` și `unelte/verifica.cjs`.

## Publicarea

- `npm run pachet` face arhiva de instalat pe server; instrucțiunile sunt în `pachet_extra/CITESTE.txt`.
- Pagina publică de pe claude.ai se actualizează separat, din conversația de lucru.

## Cum lucrăm

- O ramură pentru fiecare clădire sau problemă, apoi un pull request cu fotografia de referință (legătură) și o captură din model.
- Nu urca fotografii protejate, chei sau adrese de email.
- Textele paginii sunt în română, cu diacritice.
