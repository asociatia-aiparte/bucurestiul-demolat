# Bucureștiul demolat

Reconstituirea 3D a centrului Bucureștiului dinaintea demolărilor din anii 1980: Piața Unirii, Uranus, Mihai Vodă, Dealul Mitropoliei, Calea Rahovei, Căuzași, Văcărești, Dudești și Mănăstirea Văcărești. Un strat separat arată Piața Unirii pe la 1900.

- **Pagina publică:** https://claude.ai/artifact/4THqszHuobaP3wWREK9i7Q
- **Documentul de lucru, cu pașii și corecturile:** https://claude.ai/artifact/QigiPxUTEW42FivGKzL79j
- **Proprietar:** Asociația AI Parte

## Pornire

Ai nevoie de Node 20+, Python 3.11+ și Google Chrome.

```bash
npm install
pip install -r requirements.txt     # bpy (Blender) este necesar doar pentru imaginile fotorealiste
npm test                            # construiește modelul și verifică zonele, fișele și sursele
npm run site                        # asamblează pagina în pub/
npm start                           # http://127.0.0.1:8124/pub/index.html
```

## Ce găsești unde

| Folder | Conținut |
|---|---|
| `src/` | modelul 3D: geometrie scrisă în cod, în metri |
| `site/` | datele paginii: locuri, surse, materiale, hărți, imagini |
| `nou/` | pagina: `index.html`, `app.js` (interfața), `viewer.js` (3D-ul), `config.js` |
| `bl/` | imaginile fotorealiste, cu Blender Cycles |
| `date/`, `hm/` | date de intrare: altitudini, contururi din planuri |
| `docs/` | inventarul surselor, măsurătorile, deciziile, ghidul pentru developeri |
| `pachet_extra/` | ce intră în plus în pachetul de instalat pe server |
| `casa-alimanisteanu/` | prima reconstituire, din care a pornit proiectul |
| `istoric/` | scripturi vechi, păstrate pentru trasabilitate; nu mai fac parte din lucru |

## De citit înainte să modifici ceva

1. [docs/GHID-DEVELOPERI.md](docs/GHID-DEVELOPERI.md): cum adaugi sau corectezi o clădire
2. [docs/MASURATORI.md](docs/MASURATORI.md): sistemul de coordonate, georeferențierea, dimensiunile
3. [docs/SURSE.md](docs/SURSE.md): de unde vine fiecare informație
4. [docs/DECIZII.md](docs/DECIZII.md): ce s-a corectat și de ce
5. [docs/DE-FACUT.md](docs/DE-FACUT.md): ce lipsește
6. [docs/LICENTE.md](docs/LICENTE.md): ce poți publica și ce poți doar lega

## Regula proiectului

Fiecare clădire are o sursă sau spune deschis că este presupusă. O modificare fără sursă în `site/surse.js` nu trece de `npm test`.
