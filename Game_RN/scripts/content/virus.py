"""Schreibt den Virus-Stapel neu: Regeln, die ein paar Karten lang gelten.

Jede Regel muss am Tisch leicht zu prüfen sein und darf nicht peinlich sein.
"""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parents[2] / "src/data/picoloTexts/datasets/virus.json"

# (Titel de, Titel en, Regel de, Regel en, Schlucke fürs Vergessen; 0 = Regel nennt die Strafe selbst)
VIRUSES = [
    ("Linke Hand", "Left hand",
     "Getrunken wird nur mit links.", "Drink with your left hand only.", 1),
    ("Keine Namen", "No names",
     "Niemand darf einen Namen aus der Runde sagen.", "Nobody may say the name of anyone at the table.", 1),
    ("Kein Handy", "No phones",
     "Wer sein eigenes Handy anfasst, trinkt zwei Schlucke. Das Spiel-Handy zählt nicht.", "Whoever touches their own phone drinks two sips. The game phone does not count.", 0),
    ("Kein Ja, kein Nein", "No yes, no no",
     "Die Wörter „Ja“ und „Nein“ sind verboten.", "The words “yes” and “no” are banned.", 1),
    ("Prost", "Cheers",
     "Vor jedem Schluck stößt du mit mindestens einer Person an.", "Before every sip, clink glasses with at least one person.", 1),
    ("Kein Fluchen", "No swearing",
     "Jedes Schimpfwort kostet einen Schluck.", "Every swear word costs a sip.", 0),
    ("Siezen", "Formal mode",
     "Alle siezen sich.", "Everyone addresses each other as Mr or Ms plus surname.", 1),
    ("Daumen", "Thumbs",
     "Wer zuletzt getrunken hat, darf jederzeit den Daumen auf den Tisch legen. Wer es als Letztes nachmacht, trinkt.", "Whoever drank last may put their thumb on the table at any time. The last person to copy it drinks.", 0),
    ("Fragenmeister", "Question master",
     "Wer gerade das Handy hält, ist Fragenmeister. Wer dieser Person eine Frage beantwortet, trinkt.", "Whoever is holding the phone right now is question master. Whoever answers one of their questions drinks.", 0),
    ("Kein Zeigen", "No pointing",
     "Niemand zeigt mit dem Finger auf jemanden.", "Nobody points at anyone with a finger.", 1),
    ("Englisch", "German only",
     "Es wird nur Englisch gesprochen.", "Only German is spoken. If you can't, say as little as possible.", 1),
    ("Augenkontakt", "Eye contact",
     "Wer trinkt, sieht dabei einer anderen Person in die Augen.", "Whoever drinks looks someone else in the eye while doing it.", 1),
    ("Kein Wort mit Bier", "Don't say drink",
     "Das Wort „Bier“ ist verboten, auch in Wörtern wie „Biergarten“.", "The word “drink” is banned, also in words like “drinking”.", 1),
    ("Wiederholer", "Echo",
     "Wer eine Frage stellt, muss sie zweimal stellen.", "Whoever asks a question has to ask it twice.", 1),
    ("Stehen", "Stand up",
     "Wer trinkt, steht dafür kurz auf.", "Whoever drinks stands up to do it.", 1),
]

SIPS_DE = {1: "einen Schluck", 2: "zwei Schlucke"}
SIPS_EN = {1: "one sip", 2: "two sips"}

items = []
for t_de, t_en, r_de, r_en, n in VIRUSES:
    payload = {
        "type": "virus",
        "title": {"de": f"Virus: {t_de}", "en": f"Virus: {t_en}"},
        "rule": {"de": r_de, "en": r_en},
    }
    if n:
        payload["penalty"] = {"de": f"Wer es vergisst, trinkt {SIPS_DE[n]}.", "en": f"Whoever forgets drinks {SIPS_EN[n]}."}
    payload["durationHint"] = {"de": "Gilt für die nächsten fünf Karten.", "en": "Lasts for the next five cards."}
    items.append({
        "de": f"Virus: {t_de}",
        "en": f"Virus: {t_en}",
        "drunkLevel": 3,
        "deepness": 1,
        "drink": True,
        "drinking": True,
        "payload": payload,
    })

data = json.loads(OUT.read_text(encoding="utf-8"))
data["items"] = items
OUT.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(len(items), "Viren")
