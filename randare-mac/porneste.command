#!/bin/bash
# Randarea imaginilor „Bucureștiul demolat” pe placa video a Mac-ului.
# Totul se instalează numai în dosarul acesta. Dacă îl ștergi, nu rămâne nimic în urmă.
cd "$(dirname "$0")" || exit 1
export UV_UNMANAGED_INSTALL="$PWD/unelte" UV_CACHE_DIR="$PWD/unelte/cache" UV_PYTHON_INSTALL_DIR="$PWD/unelte/python"
if [ "$(uname -m)" != "arm64" ]; then echo "Pachetul merge numai pe Mac cu cip Apple (M1 sau mai nou)."; exit 1; fi
if [ ! -x unelte/mediu/bin/python ] || ! unelte/mediu/bin/python -c "import bpy,scipy,nodejs_wheel" >/dev/null 2>&1; then
  echo "Prima pornire: descarc motorul Blender și uneltele lui (circa 400 MB)…"
  [ -x unelte/uv ] || curl -LsSf https://astral.sh/uv/install.sh | sh || { echo "Descărcarea nu a mers. Verifică internetul și pornește din nou."; exit 1; }
  unelte/uv venv --python 3.13 unelte/mediu && unelte/uv pip install --python unelte/mediu/bin/python "bpy==5.3.1" numpy scipy nodejs-wheel-binaries || { echo "Instalarea nu a mers. Trimite-i lui Claude textul de mai sus."; exit 1; }
fi
PY=unelte/mediu/bin/python
if [ ! -f imagini-2/mos-21.jpg ]; then
  echo; echo "Fac o imagine de probă…"; caffeinate -i $PY lucru.py --proba
  [ -f imagini-2/mos-21.jpg ] && open imagini-2/mos-21.jpg
fi
echo; read -r -p "Le fac și pe celelalte? Scrie da și apasă Enter. Orice altceva oprește aici: " R
case "$R" in da|Da|DA) echo "Poți lăsa fereastra deschisă și Mac-ul în priză. Se oprește cu Ctrl+C; la următoarea pornire continuă de unde a rămas."; caffeinate -i $PY lucru.py; open imagini-2;; *) echo "Oprit. Imaginea de probă este în dosarul imagini-2.";; esac
