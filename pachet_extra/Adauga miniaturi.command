#!/bin/bash
# Adaugă miniaturi la fișele clădirilor. Dublu-clic pe Mac și gata.
# Citește lista din miniaturi-lista.txt, ia fotografia din fiecare pagină,
# o micșorează la 480 px și scrie site/miniaturi.js. Fiecare miniatură
# păstrează titlul, autorul, anul și legătura spre pagina originală.

cd "$(dirname "$0")" || exit 1
LISTA="miniaturi-lista.txt"
FOLDER="site/miniaturi"
REZULTAT="site/miniaturi.js"
mkdir -p "$FOLDER"
RANDURI="$(mktemp)"
gata=0
sarite=0
nr=0

# pune textul între ghilimele, ca să fie valid în JavaScript
text_js() { printf '"%s"' "$(printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g')"; }

while IFS='|' read -r id titlu autor an link; do
  [ -z "$id" ] && continue
  nr=$((nr + 1))
  fisier="$id-$nr.jpg"
  pagina="$(curl -fsL --max-time 30 "$link")"

  # Fototeca Ortodoxiei are fotografia mare în /thumbs/gallery_wtm/; restul paginilor o anunță în og:image
  poza="$(printf '%s' "$pagina" | grep -o '/thumbs/gallery_wtm/[^"]*\.jpg' | head -1)"
  if [ -n "$poza" ]; then
    poza="$(printf '%s' "$link" | sed -E 's#^(https?://[^/]+).*#\1#')$poza"
  else
    poza="$(printf '%s' "$pagina" | tr '\n' ' ' | grep -oE '<meta[^>]*og:image"[^>]*>' | head -1 | sed -E 's/.*content="([^"]+)".*/\1/')"
  fi

  if [ -n "$poza" ] && curl -fsL --max-time 60 -o "$FOLDER/$fisier" "$poza" \
     && sips -Z 480 "$FOLDER/$fisier" >/dev/null 2>&1; then
    printf '%s|{src:%s,titlu:%s,autor:%s,an:%s,link:%s}\n' "$id" \
      "$(text_js "$fisier")" "$(text_js "$titlu")" "$(text_js "$autor")" "$(text_js "$an")" "$(text_js "$link")" >> "$RANDURI"
    echo "  adăugată: $titlu"
    gata=$((gata + 1))
  else
    rm -f "$FOLDER/$fisier"
    echo "  sărită:   $titlu (pagina sau fotografia nu răspunde)"
    sarite=$((sarite + 1))
  fi
  sleep 1
done < "$LISTA"

# scrie lista citită de site, grupată pe clădiri
{
  echo "// Listă completată automat de „Adauga miniaturi.command”."
  echo "window.MINIATURI={"
  for id in $(cut -d'|' -f1 "$RANDURI" | sort -u); do
    printf '"%s":[%s],\n' "$id" "$(grep "^$id|" "$RANDURI" | cut -d'|' -f2- | paste -sd, -)"
  done
  echo "};"
} > "$REZULTAT"
rm -f "$RANDURI"

echo
echo "Gata: $gata miniaturi adăugate, $sarite sărite. Urcă acum folderul „site” pe server."
read -r -p "Apasă Enter ca să închizi." _
