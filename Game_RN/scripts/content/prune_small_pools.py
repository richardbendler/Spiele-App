# Einmalige Durchsicht der kleinen Picology-Stapel am 23.12.2026: Dubletten und Unpassendes raus,
# Mutprobe und Shot gemäßigt neu. Läuft nur einmal sinnvoll (arbeitet mit Indizes des alten Stands).
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DS = os.path.join(ROOT, "src", "data", "picoloTexts", "datasets")

REMOVE = {
    "targeted-drink": [16, 17, 30, 31],
    "virus": [12],
    "timer-countdown": [10, 14, 17, 18],
    "timer-counter": [1, 13, 14, 16, 17],
    "team-battle": [1],
    "pantomime-teams": [11],
    "everyone-drink": [7, 13, 24, 32, 41, 43, 45],
    "direct-challenge": [11, 12, 19, 26, 29],
    "silent-task": [7, 13, 15, 21],
    "worst-drinker": [8, 9, 10, 12, 13, 14],
    "best-distributor": [9, 10, 13],
    "ffa-best": [2, 6, 7, 17],
    "ffa-giveup": [3, 8, 15, 17],
}

CHUG = [
    ("Mutprobe: Trink zwei Schlucke, bevor die Runde bis fünf gezählt hat.", "Dare: take two sips before the group counts to five.", 4),
    ("Mutprobe: Such dir eine Person aus. Ihr trinkt gleichzeitig einen großen Schluck und schaut euch dabei in die Augen.", "Dare: pick someone. You both take a big sip at the same time, holding eye contact.", 4),
    ("Mutprobe: Die Runde bestimmt, ob du zwei oder vier Schlucke trinkst. Sie haben fünf Sekunden zum Abstimmen.", "Dare: the group decides whether you take two or four sips. They have five seconds to vote.", 4),
    ("Mutprobe: Trink einen großen Schluck, ohne dabei ein Geräusch zu machen. Hört es jemand, trinkst du noch einen.", "Dare: take a big sip without making a sound. If anyone hears it, take another.", 4),
    ("Mutprobe: Kündige an, wie viele Schlucke du trinkst, zwischen eins und drei. Die Runde verdoppelt, wenn du eins sagst.", "Dare: announce how many sips you'll take, one to three. Say one and the group doubles it.", 4),
    ("Mutprobe: Trink im Takt, den die Runde vorklatscht, drei Schlucke.", "Dare: take three sips to a beat the group claps.", 4),
    ("Mutprobe: Rate eine Zahl von 1 bis 6, die Person rechts von dir denkt sich eine. Daneben? Drei Schlucke. Getroffen? Sie trinkt drei.", "Dare: guess a number from 1 to 6 the person on your right is thinking of. Miss: three sips. Hit: they drink three.", 4),
    ("Mutprobe: Trink einen Schluck mit geschlossenen Augen, nachdem die Runde dein Glas einmal verschoben hat.", "Dare: drink a sip with your eyes closed after the group moves your glass once.", 3),
    ("Mutprobe: Alle, die gerade ein volleres Glas haben als du, trinken mit dir zwei Schlucke.", "Dare: everyone whose glass is fuller than yours drinks two sips with you.", 4),
    ("Mutprobe: Trink zwei Schlucke und bestell danach für dich ein Wasser. Ja, das ist auch eine Mutprobe.", "Dare: take two sips, then order yourself a water. Yes, that's a dare too.", 3),
]

SHOT = [
    ("Shot: Such dir eine Person aus, die mit dir einen Shot trinkt. Wer keinen will, nimmt zwei Schlucke.", "Shot: pick someone to do a shot with you. Anyone who doesn't want one takes two sips.", 5),
    ("Shot: Die Person, die zuletzt in die Runde gekommen ist, bestimmt, ob es einen Shot für alle gibt. Wer nicht mag, trinkt stattdessen zwei Schlucke.", "Shot: whoever joined the group last decides if there's a round of shots. Anyone who'd rather not takes two sips.", 5),
    ("Shot: Sing eine Zeile eines Liedes, dann gibt es einen Shot oder zwei Schlucke für dich.", "Shot: sing a line of a song, then take a shot or two sips.", 5),
    ("Shot: Die Runde hat fünf Sekunden, um abzustimmen, wer den nächsten Shot ausgibt.", "Shot: the group has five seconds to vote who buys the next shot.", 4),
    ("Shot: Sag den Namen jeder Person in der Runde, ohne Fehler. Geschafft? Du verteilst einen Shot. Nicht geschafft? Zwei Schlucke für dich.", "Shot: name everyone in the group without a mistake. Done? You hand out a shot. Not? Two sips for you.", 5),
    ("Shot: Alle, die möchten, trinken jetzt einen Shot zusammen. Wer nicht mag, stößt mit Wasser an.", "Shot: anyone who wants one has a shot together now. Anyone who doesn't toasts with water.", 5),
    ("Shot: Verrate ein kleines Geheimnis. Die Runde entscheidet, ob es gut genug war. Wenn nicht, gibt es einen Shot oder zwei Schlucke.", "Shot: share a small secret. The group decides if it's good enough. If not, a shot or two sips.", 5),
    ("Shot: Wer am längsten hier ist, darf eine Person zu einem Shot einladen. Die Person darf auch Nein sagen und trinkt dann zwei Schlucke.", "Shot: whoever's been here longest invites someone to a shot. They can say no and take two sips instead.", 5),
    ("Shot: Halte einen Trinkspruch auf den Abend. Danach trinkt die Runde einen Shot oder zwei Schlucke.", "Shot: give a toast to the evening. Then everyone takes a shot or two sips.", 5),
    ("Shot: Lass die Runde einen Shot für dich auswählen, den du noch nie probiert hast. Oder trink zwei Schlucke.", "Shot: let the group pick a shot you've never tried. Or take two sips.", 5),
]


def load(key):
    with open(os.path.join(DS, f"{key}.json"), encoding="utf-8") as f:
        return json.load(f)


def save(key, data):
    with open(os.path.join(DS, f"{key}.json"), "w", encoding="utf-8", newline="\n") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")


def item(de, en, lvl):
    return {"de": de, "en": en, "drunkLevel": lvl, "deepness": 1, "drink": True, "drinking": True}


if __name__ == "__main__":
    marker = os.path.join(DS, ".pruned-20261223")
    if os.path.exists(marker):
        sys.exit("Schon gelaufen.")
    for key, idx in REMOVE.items():
        d = load(key)
        before = len(d["items"])
        d["items"] = [x for i, x in enumerate(d["items"]) if i not in set(idx)]
        save(key, d)
        print(key, before, "->", len(d["items"]))
    for key, rows in (("chug", CHUG), ("shot-card", SHOT)):
        d = load(key)
        d["items"] = [item(*r) for r in rows]
        save(key, d)
        print(key, len(d["items"]))
    open(marker, "w").write("ok\n")
