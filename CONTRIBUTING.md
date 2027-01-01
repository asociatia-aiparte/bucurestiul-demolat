# Cum contribui la „Bucureștiul demolat”

Proiectul reconstituie în 3D clădirile și străzile pierdute ale Bucureștiului. Oricine poate ajuta, inclusiv fără cunoștințe tehnice. O fotografie veche, datată, poate schimba o clădire întreagă.

## Alege cum vrei să ajuți

| Ai la îndemână | Ce poți face | De unde începi |
|---|---|---|
| Amintiri, fotografii de familie | Ne spui unde și când au fost făcute | [„Am o fotografie sau o amintire”](../../issues/new?template=1-fotografie.yml), formularul de pe pagină sau contact@aiparte.ro |
| Un ochi bun | Ne arăți ce nu seamănă cu fotografiile | [„Am găsit o greșeală”](../../issues/new?template=2-greseala.yml) |
| Timp pentru documentare | Completezi istoria și sursele unei clădiri | [„Preiau o clădire”](../../issues/new?template=3-preiau.yml), apoi secțiunea Documentare |
| JavaScript și geometrie | Modelezi sau corectezi o clădire | [docs/SARCINI.md](docs/SARCINI.md), apoi secțiunea Modelare |
| O placă video bună | Randezi imaginile finale | secțiunea Randare |

Nu ai cont GitHub? Scrie la contact@aiparte.ro. Punem noi contribuția în proiect, cu numele tău, dacă vrei.

## Trei reguli

1. **Sursa întâi.** Fiecare informație are o sursă pe care o poate deschide și altcineva. Ce nu se știe rămâne scris ca necunoscut.
2. **Comparația cu fotografia.** O clădire e gata după ce ai pus alături fotografia și modelul și ai numărat etajele, ferestrele, arcele și intrările.
3. **Presupunerile se văd.** Dacă spatele casei e dedus, fișa spune asta.

## Fotografii și drepturi

- **Fotografia ta sau a familiei tale:** ne poți permite să o publicăm sub CC BY-SA 4.0, cu numele pe care îl alegi. Poți cere și să o folosim doar pentru verificare, fără să o publicăm.
- **Fotografia altcuiva:** trimite doar legătura către pagina unde a apărut. Nu urca fișierul în proiect.
- **Domeniu public sau Creative Commons:** poate intra în `site/doc/`, cu autor, an, licență și adresă în `docs/fotografii.csv`.
- **Persoane recognoscibile:** nu trimite fotografii cu oameni care nu și-au dat acordul.

## Cum se lucrează împreună

1. **Alege o sarcină** din [docs/SARCINI.md](docs/SARCINI.md) sau propune alta.
2. **Anunță că o preiei**, cu formularul „Preiau o clădire”. Așa nu lucrează doi oameni la același lucru. Dacă trec trei săptămâni fără noutăți, sarcina se eliberează.
3. **Lucrează pe copia ta**: fork, apoi o ramură pentru fiecare clădire, de exemplu `cladire/hala-unirii`.
4. **Trimite un pull request** cu legătura către fotografia de referință și o captură din model, din unghiul fotografiei.
5. **Testul automat** construiește modelul și verifică fișele și sursele.
6. **Echipa AI Parte** compară cu fotografia și aprobă. Dacă cere schimbări, le scrie pe rând.

**Ca să nu apară conflicte:** fiecare zonă are fișierul ei în `src/`. Atinge doar fișierul zonei în care lucrezi și fă propuneri mici, câte o clădire. Fișierul `site/model.js` se generează singur; nu îl edita.

## Documentare

Fiecare loc are o fișă în `istorii/date/<id>.json`. Id-urile sunt în `site/locuri.js`.

- **Ce conține:** rezumat, secțiuni (Construcția, Evoluția, Proprietari în interbelic, Povești, Demolarea, Azi), fapte, contradicții între surse, surse, imagini și verificarea randării.
- **Surse bune:** arhive, planuri, lucrări de istorie, presă de epocă, bloguri cu fotografii datate. Mărturiile personale sunt binevenite, marcate ca mărturii.
- **Cum scrii:** în română, cu diacritice, propoziții scurte, în cuvintele tale. Citatele au cel mult 12 cuvinte.
- **Persoane private în viață:** fără nume, adrese sau alte date.

După ce ai modificat o fișă, rulează:

```bash
python3 unelte/istorii.py
```

Comanda verifică fișele și reface [docs/ISTORII.md](docs/ISTORII.md), tabelele din `istorii/csv/` și baza de date `istorii/bucurestiul-demolat.sqlite`. Dacă nu lucrezi cu programe, editează direct fișierul JSON pe GitHub, cu creionul din dreapta sus.

## Modelare

Citește [docs/GHID-DEVELOPERI.md](docs/GHID-DEVELOPERI.md) și [docs/MASURATORI.md](docs/MASURATORI.md). Ai nevoie de Node 20+, Python 3.11+ și Google Chrome.

```bash
npm install
npm test      # construiește modelul și verifică zonele, fișele și sursele
npm run site  # asamblează pagina
npm start     # http://127.0.0.1:8124/pub/index.html
```

Lista de control, înainte de pull request:

- [ ] numărul de etaje, axe și ferestre este cel din fotografie
- [ ] proporțiile dintre corpuri, acoperiș și turnuri sunt verificate pe fotografie
- [ ] intrările, porticele, balcoanele și colțurile teșite sunt la locul lor
- [ ] clădirea nu stă pe stradă, pe trotuar sau pe linia de tramvai
- [ ] fișa din `site/locuri.js` și sursele din `site/surse.js` sunt completate
- [ ] `npm test` trece

## Randare

Imaginile fotorealiste se fac cu Blender Cycles, din `bl/`. Un cadru durează câteva minute pe o placă video bună. Pentru Mac există pachetul din `randare-mac/`, care pornește cu dublu clic. Spune într-un issue ce imagini preiei, apoi trimite fișierele JPG, 1600 × 900.

## Licențe

Prin contribuția ta ești de acord să fie publicată sub licențele proiectului: **MIT** pentru cod ([LICENSE](LICENSE)) și **CC BY-SA 4.0** pentru model, texte și imagini ([LICENSE-CONTINUT.md](LICENSE-CONTINUT.md)). Drepturile de autor rămân ale tale.

## Ton

Discutăm despre clădiri, surse și fotografii. Amintirile oamenilor se tratează cu respect, iar dezacordurile se rezolvă cu o sursă mai bună. Comentariile jignitoare se șterg.

## Cine hotărăște

Proiectul este al [Asociației AI Parte](https://www.aiparte.ro). Echipa aprobă contribuțiile și notează deciziile în [docs/DECIZII.md](docs/DECIZII.md). Întrebări: contact@aiparte.ro
