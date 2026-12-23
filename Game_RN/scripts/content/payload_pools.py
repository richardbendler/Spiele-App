"""Schreibt die Picology-Stapel mit Sonderfunktionen neu.

targeted-drink    {{target}} = zufällige Person
neighbor-action   {{anchor}} mit den Sitznachbarn {{left}} und {{right}}
truth-dare-combo  Wahrheit oder Pflicht mit Knöpfen
timer-countdown   Timer, optional mit {{target}}
timer-counter     Timer mit +1-Zähler
team-battle       zwei Teams, die Namen stehen über dem Text
pantomime-teams   Pantomime in zwei Teams
"""
import json
from pathlib import Path

DIR = Path(__file__).resolve().parents[2] / "src/data/picoloTexts/datasets"


def item(title_de, title_en, payload, level=2, deep=1, drink=True, **extra):
    out = {"de": title_de, "en": title_en, "drunkLevel": level, "deepness": deep,
           "drink": drink, "drinking": drink}
    out.update(extra)
    out["payload"] = payload
    return out


TARGETED = [
    ("Trinkpartner", "Drinking partner", "{{target}} sucht sich eine Person aus. Ihr trinkt beide einen Schluck.", "{{target}} picks someone. You both drink one sip."),
    ("Drei Schlucke, drei Leute", "Three sips, three people", "{{target}} verteilt drei Schlucke an drei verschiedene Personen.", "{{target}} hands out three sips to three different people."),
    ("Letztes Foto", "Last photo", "{{target}} trinkt zwei Schlucke oder zeigt der Runde das letzte Foto in der Galerie.", "{{target}} drinks two sips or shows the group the last photo in their gallery."),
    ("Regel bestimmen", "Make a rule", "{{target}} bestimmt eine Regel für die nächsten drei Karten. Wer sie bricht, trinkt einen Schluck.", "{{target}} makes a rule for the next three cards. Whoever breaks it drinks one sip."),
    ("Bestes Wochenende", "Best weekend", "{{target}} trinkt zwei Schlucke oder erzählt, was am letzten Wochenende das Beste war.", "{{target}} drinks two sips or tells the best thing about last weekend."),
    ("Alle oder einer", "All or one", "{{target}} entscheidet: Entweder trinken alle einen Schluck oder {{target}} trinkt allein drei.", "{{target}} decides: either everyone drinks one sip or {{target}} drinks three alone."),
    ("Am längsten bekannt", "Known the longest", "{{target}} nennt die Person in der Runde, die {{target}} am längsten kennt. Beide trinken einen Schluck.", "{{target}} names the person here they have known the longest. Both drink one sip."),
    ("Trinkbuddy", "Drinking buddy", "{{target}} wählt einen Trinkbuddy. Bis zur übernächsten Karte trinkt ihr immer gemeinsam.", "{{target}} picks a drinking buddy. Until the card after next, you always drink together."),
    ("Letzte Nachricht", "Last message", "{{target}} trinkt zwei Schlucke oder liest die zuletzt verschickte Nachricht vor.", "{{target}} drinks two sips or reads out the last message they sent."),
    ("Trinkspruch", "Toast", "{{target}} bringt einen kurzen Trinkspruch aus. Danach trinken alle einen Schluck.", "{{target}} gives a short toast. Then everyone drinks one sip."),
    ("Rückwärts zählen", "Count backwards", "{{target}} zählt von 20 in Zweierschritten rückwärts. Bei einem Fehler trinkt {{target}} zwei Schlucke, sonst verteilt {{target}} zwei.", "{{target}} counts backwards from 20 in steps of two. One mistake and {{target}} drinks two sips, otherwise {{target}} hands out two."),
    ("Handyblick", "Phone check", "{{target}} verteilt zwei Schlucke an die Person, die zuletzt aufs eigene Handy geschaut hat.", "{{target}} hands out two sips to whoever last looked at their own phone."),
    ("Getanzt?", "Danced yet?", "{{target}} trinkt einen Schluck. Hat {{target}} heute schon getanzt, verteilt {{target}} stattdessen drei.", "{{target}} drinks one sip. If {{target}} has already danced tonight, they hand out three instead."),
    ("Kompliment", "Compliment", "{{target}} macht der Person gegenüber ein ehrliches Kompliment. Danach trinken beide einen Schluck.", "{{target}} gives the person opposite an honest compliment. Then both drink one sip."),
]

NEIGHBOR = [
    ("Auf die Mitte", "To the middle", "{{left}} und {{right}} trinken einen Schluck auf {{anchor}}.", "{{left}} and {{right}} drink one sip to {{anchor}}."),
    ("Ehrlich gemeint?", "Honestly?", "{{anchor}} sagt {{left}} etwas Nettes. {{right}} entscheidet, ob es ehrlich klang. Wenn nicht, trinkt {{anchor}} einen Schluck.", "{{anchor}} says something nice to {{left}}. {{right}} decides if it sounded honest. If not, {{anchor}} drinks one sip."),
    ("Platztausch", "Swap seats", "{{anchor}} und {{right}} tauschen für die nächsten drei Karten die Plätze.", "{{anchor}} and {{right}} swap seats for the next three cards."),
    ("Frühstück", "Breakfast", "{{left}} rät, was {{anchor}} heute gefrühstückt hat. Falsch geraten: {{left}} trinkt einen Schluck. Richtig: {{anchor}} trinkt einen.", "{{left}} guesses what {{anchor}} had for breakfast today. Wrong: {{left}} drinks one sip. Right: {{anchor}} drinks one."),
    ("Schnick, Schnack, Schnuck", "Rock, paper, scissors", "{{anchor}} und {{left}} spielen Schnick, Schnack, Schnuck. Wer verliert, trinkt einen Schluck.", "{{anchor}} and {{left}} play rock, paper, scissors. The loser drinks one sip."),
    ("Ehrliche Frage", "Honest question", "{{right}} stellt {{anchor}} eine Frage, die ehrlich beantwortet wird. Wer kneift, trinkt zwei Schlucke.", "{{right}} asks {{anchor}} a question that must be answered honestly. Chickening out costs two sips."),
    ("Zu dritt", "The three of you", "{{left}}, {{anchor}} und {{right}} stoßen zusammen an und trinken einen Schluck.", "{{left}}, {{anchor}} and {{right}} clink glasses and drink one sip."),
    ("Mittrinken", "Drink along", "Bis zur übernächsten Karte trinkt {{anchor}} immer mit, wenn {{left}} trinkt.", "Until the card after next, {{anchor}} drinks whenever {{left}} drinks."),
    ("Lieblingsband", "Favourite band", "{{right}} rät die Lieblingsband von {{anchor}}. Liegt {{right}} daneben, trinkt {{right}} einen Schluck.", "{{right}} guesses {{anchor}}'s favourite band. If wrong, {{right}} drinks one sip."),
    ("Woher kennt ihr euch?", "How do you know each other?", "{{anchor}} erzählt in einem Satz, wie {{anchor}} und {{left}} sich kennengelernt haben. Widerspricht {{left}}, trinkt {{anchor}} einen Schluck.", "{{anchor}} tells in one sentence how {{anchor}} and {{left}} met. If {{left}} disagrees, {{anchor}} drinks one sip."),
    ("Daumenringen", "Thumb war", "Daumenringen: {{left}} gegen {{right}}, {{anchor}} entscheidet bei Streit. Wer verliert, trinkt einen Schluck.", "Thumb war: {{left}} vs. {{right}}, {{anchor}} referees. The loser drinks one sip."),
    ("Länder geschätzt", "Countries guessed", "{{left}} und {{right}} schätzen, in wie vielen Ländern {{anchor}} schon war. Wer weiter danebenliegt, trinkt einen Schluck.", "{{left}} and {{right}} guess how many countries {{anchor}} has been to. Whoever is further off drinks one sip."),
]

TRUTH_DARE = [
    ("Notfallkontakt", "Emergency contact",
     "Wahrheit: Wen würdest du nachts um drei anrufen, wenn du Hilfe brauchst?", "Truth: who would you call at 3 a.m. if you needed help?",
     "Pflicht: Schick dieser Person jetzt eine kurze Sprachnachricht, dass du an sie denkst.", "Dare: send that person a short voice message right now saying you're thinking of them.", 3, 2),
    ("Partymoment", "Party moment",
     "Wahrheit: Was war dein peinlichster Moment auf einer Party?", "Truth: what was your most embarrassing moment at a party?",
     "Pflicht: Tanz 30 Sekunden zu einem Lied, das die Runde aussucht.", "Dare: dance for 30 seconds to a song the group picks.", 3, 2),
    ("Fehlkauf", "Bad buy",
     "Wahrheit: Was ist das Teuerste, das du gekauft und nie benutzt hast?", "Truth: what is the most expensive thing you bought and never used?",
     "Pflicht: Zeig der Runde die letzten drei Dinge, die du online bestellt hast.", "Dare: show the group the last three things you ordered online.", 3, 2),
    ("Unbekannte Person", "Stranger here",
     "Wahrheit: Wen in der Runde kennst du am wenigsten, und was würdest du gern über diese Person wissen?", "Truth: who here do you know least, and what would you like to know about them?",
     "Pflicht: Stell dieser Person jetzt drei Fragen.", "Dare: ask that person three questions right now.", 2, 2),
    ("Zuletzt geweint", "Last cried",
     "Wahrheit: Wann hast du zuletzt geweint und warum?", "Truth: when did you last cry and why?",
     "Pflicht: Erzähl einen Witz. Lacht niemand, trinkst du zwei Schlucke.", "Dare: tell a joke. If nobody laughs, drink two sips.", 3, 3),
    ("Elternlüge", "Lie to your parents",
     "Wahrheit: Was ist die größte Lüge, die du deinen Eltern erzählt hast?", "Truth: what is the biggest lie you have told your parents?",
     "Pflicht: Schick deinen Eltern jetzt eine Nachricht, dass du sie lieb hast.", "Dare: text your parents right now that you love them.", 3, 2),
    ("Suchverlauf", "Search history",
     "Wahrheit: Mit welcher Person von früher hättest du gern wieder Kontakt?", "Truth: who from your past would you like to be back in touch with?",
     "Pflicht: Zeig der Runde deine letzte Google-Suche.", "Dare: show the group your last Google search.", 3, 2),
    ("Hintergrundbild", "Wallpaper",
     "Wahrheit: Welche Gewohnheit würdest du sofort ablegen, wenn du könntest?", "Truth: which habit would you drop immediately if you could?",
     "Pflicht: Die Runde sucht ein neues Hintergrundbild für dein Handy aus. Es bleibt bis morgen.", "Dare: the group picks a new wallpaper for your phone. It stays until tomorrow.", 3, 2),
    ("Schlechtestes Date", "Worst date",
     "Wahrheit: Was war dein schlechtestes Date?", "Truth: what was your worst date?",
     "Pflicht: Imitier 20 Sekunden lang eine Person aus der Runde. Die anderen raten, wer es ist.", "Dare: impersonate someone in the group for 20 seconds. The others guess who.", 3, 3),
    ("Gerücht", "Rumour",
     "Wahrheit: Welches Gerücht über dich stimmt eigentlich?", "Truth: which rumour about you is actually true?",
     "Pflicht: Lies die letzte Nachricht vor, die du verschickt hast.", "Dare: read out the last message you sent.", 4, 3),
    ("Heimliche Vorliebe", "Guilty pleasure",
     "Wahrheit: Was magst du heimlich, obwohl du es nie zugeben würdest?", "Truth: what do you secretly like but would never admit?",
     "Pflicht: Sing den Refrain eines Liedes, das die Runde aussucht.", "Dare: sing the chorus of a song the group picks.", 3, 2),
    ("Gruppenselfie", "Group selfie",
     "Wahrheit: Wer in der Runde bewahrt im Notfall am ehesten die Ruhe, und wer am wenigsten?", "Truth: who here would stay calmest in an emergency, and who least?",
     "Pflicht: Mach ein Selfie mit der ganzen Runde und schick es in einen Gruppenchat deiner Wahl.", "Dare: take a selfie with the whole group and send it to a group chat of your choice.", 3, 2),
]

# (Titel de, Titel en, Text de, Text en, Sekunden, mit Zielperson)
COUNTDOWN = [
    ("Hauptstädte in Asien", "Asian capitals", "{{target}} nennt fünf Hauptstädte in Asien, bevor die Zeit abläuft. Geschafft: {{target}} verteilt zwei Schlucke. Sonst trinkt {{target}} zwei.", "{{target}} names five Asian capitals before time runs out. Done: {{target}} hands out two sips. Otherwise {{target}} drinks two.", 30, True),
    ("Automarken", "Car brands", "{{target}} nennt zehn Automarken, bevor die Zeit abläuft. Geschafft: {{target}} verteilt zwei Schlucke. Sonst trinkt {{target}} zwei.", "{{target}} names ten car brands before time runs out. Done: {{target}} hands out two sips. Otherwise {{target}} drinks two.", 20, True),
    ("Turmbau", "Tower", "Baut gemeinsam einen Turm aus allem, was auf dem Tisch liegt. Steht er, wenn die Zeit abläuft, verteilt jede Person einen Schluck. Fällt er, trinken alle einen.", "Build a tower together from everything on the table. If it is standing when time runs out, everyone hands out one sip. If it falls, everyone drinks one.", 45, False),
    ("Gemeinsamkeit", "Common ground", "Findet etwas, das alle in der Runde gemeinsam haben, außer dass ihr hier sitzt. Schafft ihr es rechtzeitig, verteilt jede Person einen Schluck. Sonst trinken alle einen.", "Find something everyone here has in common, apart from sitting here. If you manage it in time, everyone hands out one sip. Otherwise everyone drinks one.", 60, False),
    ("Begriff erklären", "Explain a word", "Die Runde gibt {{target}} leise einen Begriff vor. {{target}} erklärt ihn, ohne ihn zu nennen. Errät ihn jemand rechtzeitig, verteilen beide einen Schluck. Sonst trinkt {{target}} einen.", "The group quietly gives {{target}} a word. {{target}} explains it without saying it. If someone guesses it in time, both hand out one sip. Otherwise {{target}} drinks one.", 30, True),
    ("Dreierschritte", "Steps of three", "{{target}} zählt von 100 in Dreierschritten rückwärts. Bei einem Fehler oder wenn die Zeit abläuft, trinkt {{target}} zwei Schlucke.", "{{target}} counts backwards from 100 in steps of three. A mistake or running out of time costs {{target}} two sips.", 20, True),
    ("Geburtstagsreihe", "Birthday line", "Stellt euch ohne zu sprechen in einer Reihe auf, sortiert nach Geburtstag im Jahr. Steht ihr richtig, bevor die Zeit abläuft, verteilt jede Person einen Schluck. Sonst trinken alle einen.", "Line up without talking, sorted by birthday in the year. If you are in the right order before time runs out, everyone hands out one sip. Otherwise everyone drinks one.", 45, False),
    ("Tier-Alphabet", "Animal alphabet", "{{target}} nennt zu jedem Buchstaben von A bis J ein Tier. Geschafft: {{target}} verteilt zwei Schlucke. Sonst trinkt {{target}} zwei.", "{{target}} names an animal for every letter from A to J. Done: {{target}} hands out two sips. Otherwise {{target}} drinks two.", 30, True),
    ("Europa", "Europe", "Nennt gemeinsam 20 Länder in Europa, bevor die Zeit abläuft. Sonst trinken alle einen Schluck.", "Name 20 European countries together before time runs out. Otherwise everyone drinks one sip.", 45, False),
]

# (Titel de, Titel en, Text de, Text en, Sekunden, mit Zielperson)
COUNTER = [
    ("Wörter mit Sch", "Words with Sh", "{{target}} nennt Wörter, die mit „Sch“ anfangen. Die Runde tippt für jedes auf +1. Unter zehn trinkt {{target}} zwei Schlucke.", "{{target}} names words starting with “sh”. The group taps +1 for each. Fewer than ten and {{target}} drinks two sips.", 30, True),
    ("Kniebeugen", "Squats", "Wie viele Kniebeugen schafft {{target}}? Für jede fünfte verteilt {{target}} einen Schluck.", "How many squats can {{target}} do? For every fifth one, {{target}} hands out one sip.", 30, True),
    ("Reime auf Bier", "Rhymes on beer", "{{target}} reimt auf „Bier“. Die Runde tippt für jeden Reim auf +1. Unter fünf trinkt {{target}} zwei Schlucke.", "{{target}} rhymes on “beer”. The group taps +1 for each rhyme. Fewer than five and {{target}} drinks two sips.", 20, True),
    ("Biermarken", "Beer brands", "{{target}} zählt Biermarken auf. Ab acht verteilt {{target}} drei Schlucke, sonst trinkt {{target}} einen.", "{{target}} lists beer brands. Eight or more and {{target}} hands out three sips, otherwise {{target}} drinks one.", 30, True),
    ("Länder reihum", "Countries in turn", "Reihum nennt jede Person ein Land. Tippt für jedes auf +1. Schafft ihr 25, verteilt jede Person einen Schluck. Sonst trinken alle einen.", "Take turns naming a country. Tap +1 for each. Reach 25 and everyone hands out one sip. Otherwise everyone drinks one.", 45, False),
    ("Vierbeiner", "Four legs", "{{target}} nennt Tiere mit vier Beinen. Unter zehn trinkt {{target}} zwei Schlucke.", "{{target}} names animals with four legs. Fewer than ten and {{target}} drinks two sips.", 30, True),
    ("Bierdeckel-Staffel", "Coaster relay", "Gebt einen Bierdeckel reihum weiter, nur auf dem Handrücken. Tippt bei jeder Übergabe auf +1. Unter zehn trinken alle einen Schluck.", "Pass a coaster around on the backs of your hands only. Tap +1 for each handover. Fewer than ten and everyone drinks one sip.", 30, False),
    ("Vornamen mit M", "Names with M", "{{target}} nennt Vornamen mit M. Ab zehn verteilt {{target}} zwei Schlucke, sonst trinkt {{target}} einen.", "{{target}} names first names starting with M. Ten or more and {{target}} hands out two sips, otherwise {{target}} drinks one.", 30, True),
]

TEAM = [
    ("Hauptstädte", "Capitals", "Team A und Team B nennen abwechselnd Hauptstädte. Wer stockt oder etwas wiederholt, verliert. Das Verliererteam trinkt zwei Schlucke.", "Team A and Team B take turns naming capitals. Whoever hesitates or repeats loses. The losing team drinks two sips."),
    ("Stille Post", "Telephone", "Jedes Team gibt dem anderen einen Satz vor, der leise durch die eigenen Reihen geflüstert wird. Wer am Ende näher am Original ist, gewinnt. Das Verliererteam trinkt zwei Schlucke.", "Each team gives the other a sentence to whisper down its line. Whoever ends closer to the original wins. The losing team drinks two sips."),
    ("Quizrunde", "Quiz round", "Die Teams stellen sich abwechselnd eine Quizfrage, drei Runden lang. Wer weniger richtig hat, trinkt zwei Schlucke.", "The teams take turns asking each other a quiz question, three rounds. Whoever gets fewer right drinks two sips."),
    ("Refrain", "Chorus", "Das andere Team nennt ein Lied, ihr singt gemeinsam den Refrain. Drei Lieder pro Team, abwechselnd. Wer öfter scheitert, trinkt zwei Schlucke.", "The other team names a song, you sing the chorus together. Three songs per team, taking turns. Whoever fails more often drinks two sips."),
    ("Nach Größe", "By height", "Beide Teams stellen sich ohne zu sprechen nach Körpergröße auf. Das schnellere Team gewinnt. Das Verliererteam trinkt zwei Schlucke.", "Both teams line up by height without talking. The faster team wins. The losing team drinks two sips."),
    ("Cocktails", "Cocktails", "Die Teams nennen abwechselnd Cocktails. Wer stockt, verliert. Das Verliererteam trinkt zwei Schlucke.", "The teams take turns naming cocktails. Whoever hesitates loses. The losing team drinks two sips."),
    ("Gemeinsamkeiten", "Things in common", "Jedes Team findet in einer Minute drei Dinge, die alle im Team gemeinsam haben. Wer es nicht schafft, trinkt zwei Schlucke.", "Each team has one minute to find three things everyone on the team has in common. Any team that fails drinks two sips."),
    ("Reimkette", "Rhyme chain", "Team A sagt ein Wort, Team B reimt darauf, dann wieder Team A und so weiter. Wer stockt, verliert. Das Verliererteam trinkt zwei Schlucke.", "Team A says a word, Team B rhymes on it, then Team A again and so on. Whoever hesitates loses. The losing team drinks two sips."),
    ("Daumenring-Staffel", "Thumb war relay", "Daumenringen: Je eine Person aus jedem Team tritt gegeneinander an, dann die nächsten. Das Team mit weniger Siegen trinkt zwei Schlucke.", "Thumb wars: one person from each team faces off, then the next pair. The team with fewer wins drinks two sips."),
]

MIME_THEMES = [
    ("Filme", "films"), ("Berufe", "jobs"), ("Sportarten", "sports"), ("Tiere", "animals"),
    ("Lieder", "songs"), ("Serien", "TV series"), ("bekannte Personen", "famous people"), ("Sehenswürdigkeiten", "famous sights"),
]


def write(key, items):
    path = DIR / f"{key}.json"
    data = json.loads(path.read_text(encoding="utf-8"))
    data["items"] = items
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{key}: {len(items)}")


write("targeted-drink", [
    item(td, te, {"type": "targetedAction", "target": {"mode": "single"}, "template": {"de": d, "en": e}})
    for td, te, d, e in TARGETED
])
write("neighbor-action", [
    item(f"Nebenan: {td}", f"Neighbours: {te}", {"type": "targetedAction", "target": {"mode": "neighbor"}, "template": {"de": d, "en": e}})
    for td, te, d, e in NEIGHBOR
])
write("truth-dare-combo", [
    item(f"Wahrheit oder Pflicht: {td}", f"Truth or dare: {te}", {
        "type": "truthOrDare",
        "preface": {"de": "{{target}}, du bist dran. Wahrheit oder Pflicht?", "en": "{{target}}, you're up. Truth or dare?"},
        "truth": {"de": tde, "en": ten},
        "dare": {"de": dde, "en": den},
    }, level=lvl, deep=deep, tags=["interactive"])
    for td, te, tde, ten, dde, den, lvl, deep in TRUTH_DARE
])
write("timer-countdown", [
    item(f"Gegen die Zeit: {td}", f"Against the clock: {te}", {
        "type": "timer", "durationSeconds": sec, **({"targetMode": "single"} if target else {}),
        "text": {"de": d, "en": e},
        "successText": {"de": "Zeit vorbei! Geschafft oder nicht?", "en": "Time's up! Did you make it?"},
    })
    for td, te, d, e, sec, target in COUNTDOWN
])
write("timer-counter", [
    item(f"Mitzählen: {td}", f"Count it: {te}", {
        "type": "timer", "durationSeconds": sec, "mode": "counter", **({"targetMode": "single"} if target else {}),
        "text": {"de": d, "en": e},
        "counterHint": {"de": "Tippt für jeden Treffer auf +1.", "en": "Tap +1 for every hit."},
        "successText": {"de": "Zeit vorbei! Schaut auf den Zähler.", "en": "Time's up! Check the counter."},
    })
    for td, te, d, e, sec, target in COUNTER
])
write("team-battle", [
    item(f"Teamduell: {td}", f"Team duel: {te}", {"type": "teamChallenge", "challengeText": {"de": d, "en": e}})
    for td, te, d, e in TEAM
])
write("pantomime-teams", [
    item(f"Pantomime im Team: {td}", f"Team charades: {te}", {"type": "teamChallenge", "challengeText": {
        "de": f"Pantomime, Thema {td}: Jedes Team hat eine Minute. Das andere Team flüstert einer Person einen Begriff zu, die ihn ohne Worte darstellt. Ihr ratet, so viele ihr schafft. Das Team mit weniger erratenen Begriffen trinkt zwei Schlucke.",
        "en": f"Charades, theme {te}: each team gets one minute. The other team whispers a word to one person, who acts it out without speaking. Guess as many as you can. The team with fewer guessed words drinks two sips.",
    }})
    for td, te in MIME_THEMES
])
