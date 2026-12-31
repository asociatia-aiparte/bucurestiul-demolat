"""Primește formularul „Ai locuit aici?” pe serverul tău.

Fiecare mesaj ajunge într-un folder separat, în afara site-ului, împreună cu fotografiile.
Nimic nu se publică singur. Dacă setezi SMTP, primești și un email de anunț.

Pornire de probă:   pip install flask && python3 primire_amintiri.py
În producție:       gunicorn -b 127.0.0.1:8090 primire_amintiri:app
"""
import json
import os
import secrets
import smtplib
import time
from collections import defaultdict
from datetime import datetime
from email.message import EmailMessage
from pathlib import Path

from flask import Flask, request

# Folderul în care se strâng mesajele. Trebuie să fie în afara folderului public al site-ului.
FOLDER = Path(os.environ.get("AMINTIRI_FOLDER", "/var/lib/bucurestiul-demolat/amintiri"))
SMTP_SERVER = os.environ.get("AMINTIRI_SMTP", "")
SMTP_USER = os.environ.get("AMINTIRI_SMTP_USER", "")
SMTP_PAROLA = os.environ.get("AMINTIRI_SMTP_PAROLA", "")
DESTINATAR = os.environ.get("AMINTIRI_EMAIL", "")

MAX_POZE = 8
MAX_POZA = 15 * 1024 * 1024
MAX_PE_ORA = 6
CAMPURI = {"nume": 120, "email": 200, "loc": 200, "adresa": 200, "an": 80, "semn": 40, "text": 12000,
          "tip": 20, "sursa": 500, "unde": 200}

app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = MAX_POZE * MAX_POZA + 1024 * 1024
trimiteri = defaultdict(list)


def tip_poza(inceput):
    """Recunoaște imaginea după primii octeți, nu după numele fișierului."""
    if inceput.startswith(b"\xff\xd8\xff"):
        return "jpg"
    if inceput.startswith(b"\x89PNG\r\n\x1a\n"):
        return "png"
    if inceput[:4] == b"RIFF" and inceput[8:12] == b"WEBP":
        return "webp"
    if inceput[4:12] in (b"ftypheic", b"ftypheix", b"ftypmif1"):
        return "heic"
    return None


def prea_multe(ip):
    acum = time.time()
    trimiteri[ip] = [t for t in trimiteri[ip] if acum - t < 3600]
    if len(trimiteri[ip]) >= MAX_PE_ORA:
        return True
    trimiteri[ip].append(acum)
    return False


def anunta(date, numar_poze, folder):
    if not (SMTP_SERVER and DESTINATAR):
        return
    mesaj = EmailMessage()
    mesaj["Subject"] = ("Greșeală semnalată în" if date["tip"] == "greșeală" else "Amintire nouă pentru") + " Bucureștiul demolat"
    mesaj["From"] = SMTP_USER or DESTINATAR
    mesaj["To"] = DESTINATAR
    mesaj.set_content(
        "Mesaj nou prin formularul paginii.\n\n"
        f"Tip: {date['tip'] or 'amintire'}\nCe este greșit: {', '.join(date['ce']) or '-'}\n"
        f"Sursa: {date['sursa'] or '-'}\n{date['unde']}\n"
        f"Loc: {date['loc'] or 'alt loc'}\nAn: {date['an'] or '-'}\n"
        f"Fotografii: {numar_poze}\nFolder pe server: {folder}\n\n{date['text']}\n"
    )
    with smtplib.SMTP_SSL(SMTP_SERVER) as smtp:
        if SMTP_USER:
            smtp.login(SMTP_USER, SMTP_PAROLA)
        smtp.send_message(mesaj)


@app.post("/amintiri")
def primeste():
    ip = request.remote_addr or "?"
    if ip == "127.0.0.1":  # în spatele nginx, adresa reală vine în X-Real-IP
        ip = request.headers.get("X-Real-IP", ip)
    if prea_multe(ip):
        return {"eroare": "Prea multe mesaje într-o oră."}, 429
    date = {c: request.form.get(c, "").strip()[:n] for c, n in CAMPURI.items()}
    greseala = date["tip"] == "greșeală"
    date["ce"] = [c.strip()[:40] for c in request.form.getlist("ce")][:10]
    if greseala and not date["text"]:
        return {"eroare": "Lipsește descrierea greșelii."}, 400
    if not greseala and not (date["nume"] and "@" in date["email"] and date["text"]):
        return {"eroare": "Lipsesc numele, emailul sau povestea."}, 400
    if not greseala and not (request.form.get("drept") and request.form.get("acord")):
        return {"eroare": "Lipsesc acordurile."}, 400

    poze = [p for p in request.files.getlist("poze") if p.filename]
    if len(poze) > MAX_POZE:
        return {"eroare": "Prea multe fotografii."}, 400
    continut = []
    for poza in poze:
        octeti = poza.read(MAX_POZA + 1)
        extensie = tip_poza(octeti[:16])
        if len(octeti) > MAX_POZA or not extensie:
            return {"eroare": "O fotografie este prea mare sau nu este imagine."}, 400
        continut.append((extensie, octeti))

    folder = FOLDER / f"{datetime.now():%Y-%m-%d_%H%M%S}_{secrets.token_hex(3)}"
    folder.mkdir(parents=True, mode=0o700)
    for i, (extensie, octeti) in enumerate(continut, 1):
        (folder / f"foto_{i}.{extensie}").write_bytes(octeti)
    date.update(primit=datetime.now().isoformat(timespec="seconds"), acord_publicare=not greseala, publicat=False)
    (folder / "mesaj.json").write_text(json.dumps(date, ensure_ascii=False, indent=2), encoding="utf-8")
    try:
        anunta(date, len(continut), folder)
    except OSError as eroare:
        app.logger.warning("Emailul de anunț nu a plecat: %s", eroare)
    return {"ok": True}


if __name__ == "__main__":
    app.run("127.0.0.1", 8090)
