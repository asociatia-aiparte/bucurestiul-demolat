#!/bin/bash
# Randarea imaginilor „Bucureștiul demolat” pe placa video a Mac-ului.
# Totul se instalează numai în dosarul acesta. Dacă îl ștergi, nu rămâne nimic în urmă.
cd "$(dirname "$0")" || exit 1
# uneltele descărcate de pachetele 3 și 4 se refolosesc
for V in ../randari-mac-4 ../randari-mac-3; do [ ! -e unelte ] && [ -x "$V/unelte/mediu/bin/python" ] && ln -s "$(cd "$V/unelte" && pwd -P)" unelte; done
export UV_UNMANAGED_INSTALL="$PWD/unelte" UV_CACHE_DIR="$PWD/unelte/cache" UV_PYTHON_INSTALL_DIR="$PWD/unelte/python"
if [ "$(uname -m)" != "arm64" ]; then echo "Pachetul merge numai pe Mac cu cip Apple (M1 sau mai nou)."; exit 1; fi
if [ ! -x unelte/mediu/bin/python ] || ! unelte/mediu/bin/python -c "import bpy,scipy,nodejs_wheel,certifi" >/dev/null 2>&1; then
  echo "Prima pornire: descarc motorul Blender și uneltele lui (circa 400 MB)…"
  [ -x unelte/uv ] || curl -LsSf https://astral.sh/uv/install.sh | sh || { echo "Descărcarea nu a mers. Verifică internetul și pornește din nou."; exit 1; }
  unelte/uv venv --python 3.13 unelte/mediu && unelte/uv pip install --python unelte/mediu/bin/python "bpy==5.3.1" numpy scipy nodejs-wheel-binaries certifi || { echo "Instalarea nu a mers. Trimite-i lui Claude textul de mai sus."; exit 1; }
fi
PY=unelte/mediu/bin/python
if [ ! -f imagini-5/bragadiru.jpg ]; then
  echo; echo "Fac o imagine de probă, Palatul Bragadiru…"; caffeinate -i $PY lucru.py --proba
  [ -f imagini-5/bragadiru.jpg ] && open imagini-5/bragadiru.jpg
fi
echo; echo "Poți lăsa Mac-ul în priză. Ctrl+C oprește; la următoarea pornire continuă de unde a rămas."
read -r -p "Fac imaginile celor 46 de clădiri noi sau refăcute? Scrie da și apasă Enter: " R
case "$R" in da|Da|DA) caffeinate -i $PY lucru.py;; *) echo "Oprit."; exit 0;; esac
echo; read -r -p "Refac și alte 69 de imagini, cu schimbări mai mici? Durează mult, le poți lăsa peste noapte. Scrie da sau apasă Enter ca să închei: " R
case "$R" in da|Da|DA) caffeinate -i $PY lucru.py --restul;; esac
zip -qr -j imagini-5.zip imagini-5; echo; echo "Gata. Trimite-i lui Claude fișierul imagini-5.zip."; open -R imagini-5.zip
