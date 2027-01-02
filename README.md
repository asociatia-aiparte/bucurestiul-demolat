# Bucureștiul demolat

**Vrei să ajuți?** Citește [cum contribui](CONTRIBUTING.md) și alege o clădire din [lista de sarcini](docs/SARCINI.md). Poți ajuta și fără cunoștințe tehnice, cu o fotografie sau o amintire.

Reconstituirea 3D a centrului Bucureștiului dinaintea demolărilor din anii 1980: Piața Unirii, Uranus, Mihai Vodă, Dealul Mitropoliei, Calea Rahovei, Căuzași, Văcărești, Dudești și Mănăstirea Văcărești. Un strat separat arată Piața Unirii pe la 1900.

- **Pagina publică:** https://aiparte.ro/bucuresti/
- **Documentul de lucru, cu pașii și corecturile:** https://claude.ai/artifact/QigiPxUTEW42FivGKzL79j
- **Proprietar:** Asociația AI Parte

## Pornire

Dacă vrei doar să vezi proiectul, deschide https://aiparte.ro/bucuresti/. Nu trebuie să instalezi nimic.

Pașii de mai jos sunt pentru cine vrea pagina pe calculatorul propriu, ca să o modifice. Îi faci o singură dată, în circa 15 minute.

### 1. Instalează programele de care ai nevoie

| Program | La ce folosește | De unde îl iei |
|---|---|---|
| Git | descarcă proiectul | https://git-scm.com/downloads |
| Node.js, versiunea 20 sau mai nouă | construiește modelul 3D | https://nodejs.org, varianta LTS |
| Python, versiunea 3.11 sau mai nouă | pornește pagina la tine pe calculator | https://www.python.org/downloads |

**Pe Windows** ai nevoie în plus de WSL, care îți dă un terminal Linux. Deschide PowerShell ca administrator, scrie `wsl --install` și repornește calculatorul. Apoi deschide aplicația Ubuntu, instalează cele trei programe acolo și scrie tot acolo comenzile de mai jos.

### 2. Deschide terminalul

- **Mac:** apasă Cmd + spațiu, scrie `Terminal` și apasă Enter.
- **Windows:** deschide aplicația Ubuntu.
- **Linux:** deschide aplicația Terminal.

Verifică programele. Fiecare comandă trebuie să răspundă cu un număr de versiune:

```bash
git --version
node --version
python3 --version
```

### 3. Descarcă proiectul

Are circa 300 MB, deci poate dura câteva minute.

```bash
git clone https://github.com/asociatia-aiparte/bucurestiul-demolat.git
cd bucurestiul-demolat
```

A doua comandă intră în folderul proiectului. Toate comenzile următoare se dau de aici.

### 4. Instalează ce folosește proiectul

```bash
npm install
```

### 5. Construiește pagina

```bash
npm run site
```

Comanda face modelul 3D și pune pagina completă în folderul `pub/`.

### 6. Pornește pagina

```bash
npm start
```

Terminalul pare că stă pe loc. Este normal: pagina merge cât timp îl lași deschis.

### 7. Deschide pagina în browser

Intră la http://127.0.0.1:8124/pub/index.html. Adresa merge doar pe calculatorul tău.

Ca să oprești pagina, revino în terminal și apasă Ctrl + C.

### După ce modifici ceva

1. Verifică dacă totul este în regulă: `npm test`. La final trebuie să scrie `0 erori`.
2. Refă pagina: `npm run site`.
3. Reîncarcă pagina în browser.

Data viitoare când te apuci de lucru, intră în folder cu `cd bucurestiul-demolat`, adu noutățile cu `git pull`, apoi reia pașii 5, 6 și 7.

### Dacă ceva nu merge

| Ce vezi | Ce faci |
|---|---|
| `command not found` | Programul numit acolo nu este instalat. Reia pasul 1, apoi închide și redeschide terminalul. |
| `package.json` nu este găsit | Nu ești în folderul proiectului. Scrie `cd bucurestiul-demolat`. |
| `Address already in use` | Pagina este deja pornită în alt terminal. Închide-l pe acela și încearcă din nou. |
| Pagina e goală sau dă eroare 404 | Nu ai făcut pasul 5. Rulează `npm run site`. |

Dacă tot nu reușești, scrie-ne la contact@aiparte.ro și spune-ne la ce pas te-ai oprit.

### Opțional: imaginile fotorealiste și uneltele de măsurat

Ai nevoie de ele doar dacă refaci imaginile sau prelucrezi planuri vechi. Instalarea aduce și Blender, deci durează mai mult:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Unele unelte folosesc și Google Chrome. Ce face fiecare scrie în [docs/GHID-DEVELOPERI.md](docs/GHID-DEVELOPERI.md).

## Ce găsești unde

| Folder | Conținut |
|---|---|
| `src/` | modelul 3D: geometrie scrisă în cod, în metri |
| `site/` | datele paginii: locuri, surse, materiale, hărți, imagini |
| `nou/` | pagina: `index.html`, `app.js` (interfața), `viewer.js` (3D-ul), `config.js` |
| `en/` | varianta în engleză: textele traduse, câte un rând, și `face.py`, care le pune în pagină; o traducere mai bună se scrie direct în fișierele `.txt` |
| `bl/` | imaginile fotorealiste, cu Blender Cycles |
| `date/`, `hm/` | date de intrare: altitudini, contururi din planuri |
| `date/locuri.geojson` | cele 138 de locuri cu coordonate GPS: centrul și conturul clădirii (WGS84) |
| `site/atlas/` | vederile desenate ale fiecărei zone, din nord, est, sud și vest (`atlas.cjs`) |
| `istorii/` | istoria fiecărui loc, cu surse și imagini: fișe JSON, tabele CSV și baza de date SQLite; documentul de citit este [docs/ISTORII.md](docs/ISTORII.md). Pagina le citește din `site/istorii.js`, scris de `unelte/pagina_istorii.py` |
| `unelte/breviar.cjs` | scrie [Breviarul Citadin](https://aiparte.ro/bucuresti/breviar/): lista clădirilor pe zone și câte o pagină pentru fiecare, în română și engleză. Pozele lor stau în `site/poze/` |
| `unelte/randeaza.py` | randează orice listă de cadre din `bl/` (`cadre.json`, `poze.json`, `promo.json`), pe Mac, pe Linux sau din Actions, cu „Randează imagini” |
| `docs/` | inventarul surselor, măsurătorile, deciziile, ghidul pentru developeri |
| `pachet_extra/` | ce intră în plus în pachetul de instalat pe server |
| `casa-alimanisteanu/` | prima reconstituire, din care a pornit proiectul |
| `istoric/` | scripturi vechi, păstrate pentru trasabilitate; nu mai fac parte din lucru |

## De citit înainte să modifici ceva

1. [docs/GHID-DEVELOPERI.md](docs/GHID-DEVELOPERI.md): cum adaugi sau corectezi o clădire
2. [docs/MASURATORI.md](docs/MASURATORI.md): sistemul de coordonate, georeferențierea, dimensiunile; verificarea după harta din 1927 este în [docs/POZITII_1927.md](docs/POZITII_1927.md)
3. [docs/SURSE.md](docs/SURSE.md): de unde vine fiecare informație
4. [docs/DECIZII.md](docs/DECIZII.md): ce s-a corectat și de ce
5. [docs/DE-FACUT.md](docs/DE-FACUT.md): ce lipsește
6. [docs/LICENTE.md](docs/LICENTE.md): ce poți publica și ce poți doar lega

## Regula proiectului

Fiecare clădire are o sursă sau spune deschis că este presupusă. O modificare fără sursă în `site/surse.js` nu trece de `npm test`.

## Licențe

Codul este sub licența MIT ([LICENSE](LICENSE)). Modelul 3D, imaginile randate, textele și tabelele sunt sub CC BY-SA 4.0 ([LICENSE-CONTINUT.md](LICENSE-CONTINUT.md)). Fotografiile și datele altora au regimul lor, scris în [docs/LICENTE.md](docs/LICENTE.md).
