# Coordonate și contururi

Fișierele sunt GeoJSON, în WGS84, și se deschid în QGIS, geojson.io, Google Earth sau JOSM.

- `locuri.geojson`: cele 123 de locuri cu fișă. Câmpul `centru` este latitudine, longitudine; `precizie_m` este eroarea estimată.
- `cladiri.geojson`: conturul celorlalte clădiri din model. Casele din cartierul Uranus nu sunt încă incluse.

Câmpul `forma` spune ce fel de contur este:

| Valoare | Înseamnă |
|---|---|
| `contur` | conturul clădirii din model |
| `dreptunghi` | dreptunghiul care cuprinde clădirea, aproximativ |
| `ansamblu` | conturul întregului ansamblu din care face parte clădirea |
| `punct` | loc fără contur: poduri, râul, stadionul, grădina |

Contururile vin din model. Casele presupuse în model sunt presupuse și aici.

Se refac cu `node contururi.cjs date`, `python3 contururi.py date`, apoi `python3 centre.py date` (după `bake.cjs` și `bake_x.cjs`).
