# Picology: Reimrunde, Regel, Schätzen. Aufruf: python scripts/content/rhyme_rule_estimation.py
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Reimwörter, auf die es genug Reime gibt. (deutsch, englisch, Stufe)
RHYMES = [
    ("Haus", "house", 1), ("Bier", "beer", 1), ("Wein", "wine", 1), ("Glas", "glass", 1), ("Nacht", "night", 1),
    ("Tisch", "table", 1), ("Bar", "bar", 1), ("Licht", "light", 1), ("Hand", "hand", 1), ("Zeit", "time", 1),
    ("Fisch", "fish", 1), ("Maus", "mouse", 1), ("Ball", "ball", 1), ("Stein", "stone", 1), ("Kuss", "kiss", 1),
    ("Herz", "heart", 1), ("Mond", "moon", 1), ("Hut", "hat", 1), ("Rad", "wheel", 1), ("Tor", "goal", 1),
    ("Brot", "bread", 1), ("Kopf", "head", 1), ("Schaum", "foam", 1), ("Krug", "jug", 1), ("Fass", "barrel", 1),
    ("Runde", "round", 2), ("Feier", "party", 2), ("Reise", "trip", 2), ("Liebe", "love", 2), ("Sonne", "sun", 2),
    ("Kneipe", "pub", 2), ("Tasche", "bag", 2), ("Flasche", "bottle", 2), ("Woche", "week", 2), ("Straße", "street", 2),
    ("Rose", "rose", 2), ("Wagen", "car", 2), ("Zettel", "note", 2), ("Morgen", "morning", 2), ("Teller", "plate", 2),
    ("Gabel", "fork", 2), ("Leiter", "ladder", 2), ("Kater", "hangover", 2), ("Tanzen", "dancing", 2), ("Lachen", "laughing", 2),
    ("Trinkgeld", "tip", 3), ("Abenteuer", "adventure", 3), ("Geburtstag", "birthday", 3), ("Wochenende", "weekend", 3),
    ("Bahnhof", "station", 3), ("Zitrone", "lemon", 3), ("Gitarre", "guitar", 3), ("Telefon", "phone", 3), ("Hochzeit", "wedding", 3),
    ("Feierabend", "end of the workday", 3), ("Mitternacht", "midnight", 3), ("Weltreise", "world trip", 3), ("Sommerregen", "summer rain", 3),
]

# Regeln: gelten bis zur nächsten Regelkarte, sofern nicht anders angegeben.
RULES = [
    ("Bis zur nächsten Regel: Wer trinkt, muss vorher „Zum Wohl“ sagen. Wer es vergisst, trinkt noch einen.", "Until the next rule: say \"cheers\" before you drink. Forget it and you drink again.", 2),
    ("Bis zur nächsten Regel: Niemand darf mit dem Finger auf etwas zeigen. Wer es tut, trinkt einen Schluck.", "Until the next rule: no pointing with your finger. Anyone who does takes a sip.", 2),
    ("Bis zur nächsten Regel: Vornamen sind verboten. Wer einen sagt, trinkt.", "Until the next rule: first names are banned. Say one and you drink.", 2),
    ("Bis zur nächsten Regel: Getrunken wird nur mit der linken Hand. Wer die rechte nimmt, trinkt noch einen Schluck.", "Until the next rule: drink with your left hand only. Use your right and take another sip.", 2),
    ("Bis zur nächsten Regel: Die Wörter „ja“ und „nein“ sind verboten.", "Until the next rule: the words \"yes\" and \"no\" are banned.", 3),
    ("Bis zur nächsten Regel: Wer aufs Handy schaut, trinkt einen Schluck. Nachrichten lesen ist auch aufs Handy schauen.", "Until the next rule: look at your phone and you take a sip. Reading messages counts.", 2),
    ("Bis zur nächsten Regel: Wer flucht, trinkt.", "Until the next rule: swear and you drink.", 2),
    ("Bis zur nächsten Regel: Jede Person spricht die Person links von sich mit „Eure Hoheit“ an.", "Until the next rule: address the person on your left as \"Your Majesty\".", 2),
    ("Bis zur nächsten Regel: Bevor du etwas sagst, musst du die Hand heben. Wer es vergisst, trinkt.", "Until the next rule: raise your hand before speaking. Forget and you drink.", 2),
    ("Bis zur nächsten Regel: Wer lacht, trinkt. Ja, das wird schwer.", "Until the next rule: laugh and you drink. Yes, it'll be hard.", 3),
    ("Bis zur nächsten Regel: Die Person, die diese Karte vorliest, ist Quizmaster. Wer eine Frage von ihr beantwortet, trinkt.", "Until the next rule: whoever reads this card is the question master. Answer one of their questions and you drink.", 3),
    ("Bis zur nächsten Regel: Wer auf die Toilette geht, muss vorher eine kleine Rede halten.", "Until the next rule: anyone going to the toilet must give a short speech first.", 2),
    ("Bis zur nächsten Regel: Wer trinkt, sagt danach „Ahh“. Wer es vergisst, trinkt noch einmal.", "Until the next rule: say \"ahh\" after every sip. Forget and drink again.", 2),
    ("Bis zur nächsten Regel: Jede Zahl muss auf Englisch gesagt werden.", "Until the next rule: every number must be said in German.", 2),
    ("Bis zur nächsten Regel: Wer ein Wort mit „-ung“ am Ende sagt, trinkt einen Schluck.", "Until the next rule: say a word ending in \"-ing\" and take a sip.", 3),
    ("Bis zur nächsten Regel: Die Person, die diese Karte vorliest, ist Daumenmeisterin oder Daumenmeister. Legt sie den Daumen auf den Tisch, machen alle mit. Wer zuletzt reagiert, trinkt.", "Until the next rule: whoever reads this is thumb master. When they put a thumb on the table, everyone follows. Last one drinks.", 2),
    ("Bis zur nächsten Regel: Wer „Bier“ sagt, trinkt. Bestellen ist erlaubt, wenn man es umschreibt.", "Until the next rule: say \"beer\" and you drink. Ordering is fine if you describe it.", 2),
    ("Bis zur nächsten Regel: Alle Sätze beginnen mit „Mit Verlaub“.", "Until the next rule: every sentence starts with \"With all due respect\".", 3),
    ("Bis zur nächsten Regel: Wer eine Frage stellt, trinkt einen Schluck.", "Until the next rule: ask a question and take a sip.", 3),
    ("Bis zur nächsten Regel: Wer das eigene Glas abstellt, muss es auf einen Bierdeckel stellen. Sonst ein Schluck.", "Until the next rule: put your glass down on a coaster only. Otherwise, a sip.", 2),
    ("Bis zur nächsten Regel: Die Person, die diese Karte vorliest, darf sich einen Spitznamen geben. Wer ihn nicht benutzt, trinkt.", "Until the next rule: whoever reads this picks a nickname for themselves. Anyone who doesn't use it drinks.", 2),
    ("Bis zur nächsten Regel: Wer sich an die Nase fasst, trinkt.", "Until the next rule: touch your nose and you drink.", 2),
    ("Bis zur nächsten Regel: Alle reden in der dritten Person über sich selbst.", "Until the next rule: everyone talks about themselves in the third person.", 3),
    ("Bis zur nächsten Regel: Wer „ich“ sagt, trinkt.", "Until the next rule: say \"I\" and you drink.", 4),
    ("Bis zur nächsten Regel: Bevor jemand trinkt, müssen alle anstoßen. Wer allein trinkt, trinkt doppelt.", "Until the next rule: everyone clinks before anyone drinks. Drink alone and it's double.", 3),
    ("Bis zur nächsten Regel: Die Person rechts von dir trinkt immer mit, wenn du trinkst.", "Until the next rule: the person on your right drinks whenever you do.", 3),
    ("Bis zur nächsten Regel: Wer eine Geschichte erzählt, muss sie mit „Und die Moral von der Geschicht'“ beenden.", "Until the next rule: every story must end with \"and the moral of the story is\".", 2),
    ("Bis zur nächsten Regel: Wer gähnt, trinkt einen Schluck.", "Until the next rule: yawn and take a sip.", 2),
    ("Bis zur nächsten Regel: Handys liegen umgedreht auf dem Tisch. Wer seins zuerst anfasst, trinkt drei Schlucke.", "Until the next rule: phones face down on the table. First to touch theirs takes three sips.", 3),
    ("Bis zur nächsten Regel: Wer ein englisches Wort benutzt, trinkt. „Okay“ zählt.", "Until the next rule: use a German word and you drink. \"Kindergarten\" counts.", 3),
    ("Bis zur nächsten Regel: Wer etwas erzählt, muss dabei aufstehen.", "Until the next rule: stand up whenever you tell a story.", 2),
    ("Bis zur nächsten Regel: Komplimente sind Pflicht. Wer trinkt, macht vorher jemandem ein Kompliment.", "Until the next rule: compliments are mandatory. Give someone one before you drink.", 2),
    ("Bis zur nächsten Regel: Wer über die Arbeit redet, trinkt.", "Until the next rule: talk about work and you drink.", 2),
    ("Bis zur nächsten Regel: Exes sind kein Thema. Wer trotzdem davon anfängt, trinkt zwei Schlucke.", "Until the next rule: exes are off-limits. Bring one up and take two sips.", 3),
    ("Bis zur nächsten Regel: Wer zu spät reagiert, wenn jemand „Prost“ ruft, trinkt doppelt.", "Until the next rule: when someone shouts \"cheers\", the slowest to raise a glass drinks double.", 3),
]

# Schätzen mit nachprüfbarer Antwort. (Frage de, en, Antwort de, en)
# Nur echte Schätzfragen: nichts, was man ausrechnen kann oder als Schulwissen sofort weiß
EST = [
    ("Wie viele Länder sind Mitglied der Vereinten Nationen?", "How many countries are members of the United Nations?", "193", "193"),
    ("Wie hoch ist der Mount Everest in Metern?", "How tall is Mount Everest in metres?", "8.849 Meter", "8,849 metres"),
    ("Wie viele Knochen hat ein erwachsener Mensch?", "How many bones does an adult human have?", "206", "206"),
    ("Wie viele Tasten hat ein Klavier?", "How many keys does a piano have?", "88", "88"),
    ("Wie hoch ist der Berliner Fernsehturm in Metern?", "How tall is the Berlin TV tower in metres?", "368 Meter", "368 metres"),
    ("Wie viele Herzen hat ein Oktopus?", "How many hearts does an octopus have?", "3", "3"),
    ("Wie viele Felder hat ein Monopoly-Brett?", "How many spaces are on a Monopoly board?", "40", "40"),
    ("Wie lang ist der Rhein in Kilometern?", "How long is the Rhine in kilometres?", "etwa 1.230 Kilometer", "about 1,230 kilometres"),
    ("Wie viele Stockwerke hat der Burj Khalifa?", "How many floors does the Burj Khalifa have?", "163", "163"),
    ("Wie viele Jahre dauerte der Hundertjährige Krieg wirklich?", "How many years did the Hundred Years' War actually last?", "116 Jahre", "116 years"),
    ("Wie viele Länder gibt es in Afrika?", "How many countries are there in Africa?", "54", "54"),
    ("Wie viele Einwohner hat Berlin?", "How many people live in Berlin?", "rund 3,9 Millionen", "about 3.9 million"),
    ("Wie weit ist es von Berlin nach München, Luftlinie in Kilometern?", "How far is it from Berlin to Munich as the crow flies, in kilometres?", "rund 500 Kilometer", "about 500 kilometres"),
    ("Wie hoch ist der Eiffelturm in Metern?", "How tall is the Eiffel Tower in metres?", "rund 330 Meter", "about 330 metres"),
    ("Wie viele Liter Bier trinkt man in Deutschland im Schnitt pro Kopf und Jahr?", "How many litres of beer does the average person in Germany drink per year?", "rund 90 Liter", "about 90 litres"),
    ("Wie viele Maß Bier wurden auf dem Oktoberfest 2023 ausgeschenkt?", "How many litre steins of beer were served at Oktoberfest 2023?", "rund 7 Millionen", "about 7 million"),
    ("Wie lang war die Berliner Mauer rund um West-Berlin in Kilometern?", "How long was the Berlin Wall around West Berlin in kilometres?", "rund 155 Kilometer", "about 155 kilometres"),
    ("Wie weit ist der Mond von der Erde entfernt, in Kilometern?", "How far is the Moon from Earth in kilometres?", "rund 384.000 Kilometer", "about 384,000 kilometres"),
    ("Wie viele Kilometer misst die Erde einmal um den Äquator?", "How many kilometres is it once around the equator?", "rund 40.000 Kilometer", "about 40,000 kilometres"),
    ("Wie viele U-Bahnhöfe hat Berlin?", "How many U-Bahn stations does Berlin have?", "175", "175"),
    ("Wie alt wurde Goethe?", "How old was Goethe when he died?", "82", "82"),
    ("Wie viele Kalorien hat ein halber Liter Pils?", "How many calories are in half a litre of lager?", "rund 210", "about 210"),
    ("Wie viele Folgen hat die Serie Friends?", "How many episodes does Friends have?", "236", "236"),
    ("Wie lang ist die Chinesische Mauer mit allen Abschnitten, in Kilometern?", "How long is the Great Wall of China including all sections, in kilometres?", "rund 21.000 Kilometer", "about 21,000 kilometres"),
    ("Wie lang wird ein Blauwal höchstens, in Metern?", "How long can a blue whale grow, in metres?", "rund 30 Meter", "about 30 metres"),
    ("Wie viele Sprachen werden auf der Welt gesprochen?", "How many languages are spoken in the world?", "rund 7.000", "about 7,000"),
    ("Wie viele Tore hat Miroslav Klose für die deutsche Nationalmannschaft geschossen?", "How many goals did Miroslav Klose score for Germany?", "71", "71"),
    ("Wie hoch ist die Zugspitze in Metern?", "How tall is the Zugspitze in metres?", "2.962 Meter", "2,962 metres"),
    ("Wie viele offizielle James-Bond-Filme gibt es?", "How many official James Bond films are there?", "25", "25"),
    ("Wie viele Brücken hat Berlin?", "How many bridges does Berlin have?", "rund 1.700", "about 1,700"),
]


def item(de, en, lvl, deep=1, payload=None):
    x = {"de": de, "en": en, "drunkLevel": lvl, "deepness": deep, "drink": True, "drinking": True, "manual_approval": 0}
    if payload:
        x["payload"] = payload
    return x


def rhymes():
    n_de = {1: "trinkt einen Schluck", 2: "trinkt zwei Schlucke", 3: "trinkt zwei Schlucke"}
    n_en = {1: "takes a sip", 2: "takes two sips", 3: "takes two sips"}
    return [item(f"Reimrunde: Reime auf „{de}“. Reihum nennt jede Person einen. Wer stockt oder wiederholt, {n_de[l]}.",
                 f"Rhyme round: rhymes for \"{en}\". Go round, everyone names one. Whoever hesitates or repeats {n_en[l]}.", 1 + l) for de, en, l in RHYMES]


def rules():
    return [item(f"Regel: {de}", f"Rule: {en}", l, 1) for de, en, l in RULES]


def est():
    out = []
    rde = "Alle in der Runde schätzen. Wer am nächsten dran liegt, verteilt einen Schluck. Wer am weitesten weg liegt, trinkt einen."
    ren = "Everyone guesses. The closest guess hands out one sip, the furthest drinks one."
    for qde, qen, ade, aen in EST:
        payload = {"type": "hiddenReveal", "sections": [
            {"id": "question", "text": {"de": f"{qde} {rde}", "en": f"{qen} {ren}"}, "hidden": False},
            {"id": "answer", "text": {"de": f"Antwort: {ade}. Wer am nächsten dran liegt, verteilt einen Schluck. Wer am weitesten weg liegt, trinkt einen.", "en": f"Answer: {aen}. Closest hands out one sip, furthest drinks one."},
             "hidden": True, "revealLabel": {"de": "Auflösung", "en": "Reveal answer"}}]}
        out.append(item(f"Schätzen: {qde} {rde}", f"Estimate: {qen} {ren}", 3, 1, payload))
    return out


def save(key, desc, items):
    p = os.path.join(ROOT, "src", "data", "picoloTexts", "datasets", f"{key}.json")
    with open(p, "w", encoding="utf-8", newline="\n") as f:
        json.dump({"_meta": {"description": desc}, "poolKey": key, "items": items}, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(key, len(items))


if __name__ == "__main__":
    save("rhyme", "Reimrunde. Neu am 23.12.2026", rhymes())
    save("rule", "Regeln mit klarer Dauer. Neu am 23.12.2026", rules())
    save("estimation", "Schätzen mit nachprüfbarer Antwort. Neu am 23.12.2026", est())
