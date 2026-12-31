# Măsurători și georeferențiere

## Sistemul de coordonate

- Unitatea este metrul. **x** crește spre est, **z** crește spre sud, **y** este înălțimea.
- Originea este în curtea Spitalului Brâncovenesc, lângă pavilionul din piață.
- Cota terenului într-un punct: `model.cota(x, z)`. Ea adună Dealul Uranus (`Hh`), Dealul Mitropoliei (`movila`) și terenul din est (`He`).

## Din model în GPS și invers

Formula din `site/locuri.js`, aproximație plană valabilă în jurul centrului:

```
lat = 44.4285 - (z + 85.2) / 111200
lon = 26.0975 + (x + 259.4) / 79480
```

## Din planuri în model

| Plan | Transformare | Unde este | Eroare |
|---|---|---|---|
| 1911, 1:5000 | similaritate: a = 0.99796267, c = -0.00093023, tx = -5215.615, tz = -4715.668 (coordonatele planului sunt în px de plan) | `M()` în `relief.py`, `planul()` în `nou/app.js` | cel mult 10 m pe cele patru repere: Domnița Bălașa, bulevardul Elisabeta, două poduri |
| 1911, decupajul `site/plan1911.png` | px plan = px decupaj / 1.182617 + (3450, 3960) | `M()` în `relief.py` | ca mai sus |
| 1970 | afină plus corecție thin-plate spline, 18 puncte de control | `CP`, `T()` în `uranus.py` | reziduu pe puncte: 0-13 m, median 2 m |
| 1984, planul Căuzași și Văcărești | pe porțiuni, cu scări 0.3414 și 0.3687 m/px | `e1()`, `e2()` în `07085_est.js` | nu a fost măsurată separat; fișele dau 12-20 m |
| Planul spitalului | (px - 430) / 2.66, (py - 400) / 2.66 | `mz()` în `05_spital.js` | după releveu |

Pentru a măsura din nou reziduurile hărții din 1970: `python3 -c "import uranus as u,numpy as np;print(np.hypot(*(u.W-u.T(u.S)).T).round())"`.

## Precizia locului

Coloana `precizie_loc_m` din [cladiri.csv](cladiri.csv) este eroarea estimată a poziției. Cele mai nesigure locuri sunt magazinul de pâine și vila din Theodor Speranția, la 60 m.

## Dimensiuni

Dimensiunile vin din trei feluri de surse. Doar primul este măsurătoare:

1. **Releveu sau proiect:** pavilionul și corpul mare al Spitalului Brâncovenesc.
2. **Contur din plan sau din OpenStreetMap:** lungimea și lățimea vin din plan; înălțimea este estimată din numărul de etaje.
3. **Fotografie:** proporțiile sunt citite din fotografie, iar scara este estimată după uși, oameni sau înălțimea unui etaj.

`inaltime_in_model_m` din [cladiri.csv](cladiri.csv) este **înălțimea modelului**, calculată automat, nu o cotă istorică.

### Clădiri refăcute după fotografii pe 31 decembrie 2026

Valorile sunt parametrii din cod, în metri. Lățimea bisericilor este a fațadei, fără abside.

| Clădire | Funcția | Lățime | Lungime | Cornișă | Reperul pentru scară |
|---|---|---|---|---|---|
| Bradu Staicu | `bradu_` | 10,4 | 24 | 7,6 | ușa și fațada din fotografia din 1939 |
| Sf. Nicolae-Sârbi | `sarbi_` | 10,8 | 25,2 | 9,0 | fațada din fotografia din 1938 |
| Sf. Nicolae-Jitnița | `jitnita_` | 10,0 | 23,2 | 9,2 | excavatorul și muncitorul din fotografia din 1986 |
| Izvorul Tămăduirii | `izvorul_` | 10,8 | 24 | 9,4 | ușa din fotografia din anii 1980 |
| Spirea Veche | `spirea_` | 5,8 clopotnița, 11 naosul | circa 26 | 14,2 și 11,4 | registrele de cărămidă |
| Alba-Postăvari | `alba_` | 9,4 | 21,1 | 6,4; turnul 15,6 | ușa din fotografia din 1936 |
| Paraclisul Institutului Medico-Legal | `capelaIML` | 9,8 între laturi | | 6,9 | treptele și ușa |
| Biserica Văcărești | `bisVac` | 15,6 | 46 | 11,2 | oamenii din fotografia lui Antoniu |
| Paraclisul Văcărești | `paraclisV` | 8,6 | circa 20 | 12,4 | galeriile alăturate |
| Galeriile Văcărești | `aripaV` | travee 2,75 | 74 și 100 | 8,05 | galeria în două niveluri |

Incinta mare de la Văcărești are în model 93 × 119 m, iar cu incinta de vest ansamblul ajunge la circa 15.200 m². Sursa dă circa 18.000 m², deci modelul este probabil puțin prea mic.

## Relieful

- **Uranus și Mitropolie:** curbele de nivel din 1911, citite cu ochiul (`POALE`, `C5`, `C10`, `SUS`, `DEAL*` în `relief.py`). Pot greși cu un metru sau doi.
- **La est de Piața Unirii:** EU-DEM, din care au fost filtrate clădirile de azi. Urcă la 7,5 m. Panta reală era mai bruscă, dar nu avem o cotă care să arate cât.
