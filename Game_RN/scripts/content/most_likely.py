# Wer würde am ehesten …? Quelle für src/data/picoloTexts/datasets/most-likely.json
# Aufruf: python scripts/content/most_likely.py
# Jede Zeile: (deutsch, englisch, Trinklevel 1-10, Vertrautheit 0-10)
import json, os

ITEMS = [
    # Alltag, Arbeit, Erwachsensein
    ("die Steuererklärung am letzten Tag um 23:58 abschicken", "file their tax return at 11:58 pm on the last day", 2, 1),
    ("aus Versehen bei der Arbeit „Hab dich lieb“ unter eine Mail schreiben", "accidentally sign off a work email with \"love you\"", 2, 1),
    ("in einem Meeting nicken, obwohl seit zehn Minuten nicht mehr zugehört wurde", "nod along in a meeting after not listening for ten minutes", 2, 1),
    ("den Job kündigen, um eine Bar aufzumachen", "quit their job to open a bar", 3, 1),
    ("mit 40 noch in einer WG wohnen und es lieben", "still live in a shared flat at 40 and love it", 2, 1),
    ("einen Sauerteig-Starter haben, der einen Namen hat", "own a sourdough starter that has a name", 2, 1),
    ("eine Excel-Tabelle für den Gruppenurlaub anlegen, ungefragt", "make a spreadsheet for the group holiday, unprompted", 2, 1),
    ("die Kündigung schon geschrieben im Entwürfe-Ordner liegen haben", "have a resignation letter sitting in their drafts folder", 3, 2),
    ("im Baumarkt die Zeit vergessen", "lose track of time in a hardware store", 2, 1),
    ("das Ladekabel aller anderen haben, aber nie das eigene", "have everyone's charger except their own", 2, 1),
    ("eine Pflanze nach drei Tagen umbringen und eine neue kaufen, ohne es jemandem zu sagen", "kill a plant in three days and secretly replace it", 2, 1),
    ("am Wochenende um 7 Uhr freiwillig joggen gehen", "go for a run at 7 am on a weekend, voluntarily", 2, 1),
    ("auf einer Hochzeit die Rede halten, die alle zum Weinen bringt", "give the wedding speech that makes everyone cry", 2, 2),
    ("auf einer Hochzeit die Rede halten, nach der niemand mehr etwas sagt", "give the wedding speech that leaves the room in silence", 3, 2),
    ("die eigene Lieblingsbar wechseln, weil das Barpersonal gewechselt hat", "switch their favourite bar because the bartender left", 2, 1),
    ("sich für einen Kurs anmelden und nach der zweiten Stunde nie wieder hingehen", "sign up for a course and never go back after week two", 2, 1),
    ("den Kaffee so trinken, dass der Barista Fragen stellt", "order coffee so complicated the barista asks follow-up questions", 2, 1),
    ("sich ein Hobby anschaffen, das vor allem aus teurer Ausrüstung besteht", "pick up a hobby that's mostly expensive gear", 2, 1),
    ("eine Woche lang ohne Handy leben und allen davon erzählen", "spend a week without a phone and tell everyone about it", 2, 1),
    ("im Urlaub schon am zweiten Tag Mails checken", "check work emails on day two of a holiday", 2, 1),
    ("zu einem Vorstellungsgespräch zu spät kommen und trotzdem genommen werden", "show up late to a job interview and still get the job", 2, 1),
    ("jemanden um Rat fragen und dann genau das Gegenteil machen", "ask for advice and then do the exact opposite", 2, 2),
    ("die Wohnung nur aufräumen, wenn Besuch kommt", "only tidy their place when guests are coming", 2, 1),
    ("mit der Hausverwaltung befreundet sein", "end up friends with their landlord", 2, 1),
    ("einen Streit mit einem Lieferdienst gewinnen", "win an argument with a delivery service", 2, 1),
    ("auf Kleinanzeigen mehr verhandeln als nötig, aus Prinzip", "haggle on a classifieds app far more than needed, on principle", 2, 1),
    ("eine Rentenversicherung abschließen und sich darüber freuen", "sign up for a pension plan and be genuinely excited", 2, 1),
    ("einen Fünfjahresplan haben, der funktioniert", "have a five-year plan that actually works out", 2, 2),
    ("ein Schild für den Briefkasten selbst designen", "design their own nameplate for the letterbox", 2, 1),
    ("die ganze Nachbarschaft mit Namen kennen", "know every single neighbour by name", 2, 1),

    # Abend, Bar, Ausgehen
    ("„nur auf eins“ sagen und als Letztes gehen", "say \"just one drink\" and be the last to leave", 3, 1),
    ("hinter der Theke schon mit Vornamen bekannt sein", "be on first-name terms with the bartender", 3, 1),
    ("die Rechnung so lange auseinanderrechnen, bis es auf den Cent stimmt", "split the bill down to the last cent", 2, 1),
    ("um 2 Uhr nachts noch einen Döner organisieren, für alle", "organise kebabs for everyone at 2 am", 3, 1),
    ("in einer Karaoke-Bar „Bohemian Rhapsody“ alleine durchziehen", "do the whole of Bohemian Rhapsody solo at karaoke", 3, 1),
    ("beim Pub-Quiz eine Frage mit völliger Überzeugung falsch beantworten", "answer a pub quiz question wrong with total confidence", 2, 1),
    ("eine fremde Geburtstagsfeier in der Bar mitfeiern", "end up celebrating a stranger's birthday at the bar", 3, 1),
    ("die Leute an der Tür in ein Gespräch über ihr Leben verwickeln", "get the bouncer talking about their life story", 3, 1),
    ("die Runde zu einem Ortswechsel überreden, der sich als Fehler herausstellt", "talk the group into moving to a place that turns out to be a mistake", 3, 1),
    ("die eigene Jacke in einer Bar vergessen und nie wieder abholen", "leave their jacket at a bar and never pick it up", 3, 1),
    ("um Mitternacht anfangen, über Philosophie zu reden", "start talking philosophy at midnight", 3, 2),
    ("als Erstes auf der Tanzfläche stehen, ganz nüchtern", "be first on the dance floor, completely sober", 2, 1),
    ("eine Runde Kurze bestellen, die niemand wollte", "order a round of shots nobody asked for", 4, 1),
    ("am nächsten Morgen die Bilder sehen und sich an nichts erinnern", "see the photos the next morning and remember none of it", 4, 2),
    ("um 4 Uhr früh vorschlagen, noch irgendwo hinzugehen", "suggest going somewhere else at 4 am", 4, 1),
    ("beim Weggehen „Ich bleib heute nicht lang“ sagen und es tatsächlich durchziehen", "say \"I won't stay long\" and actually mean it", 2, 1),
    ("nach einer Taxifahrt mehr über die Person am Steuer wissen als über das eigene Team", "know the taxi driver better than their colleagues by the end of the ride", 3, 1),
    ("mit dem DJ über die Musik diskutieren", "argue with the DJ about the music", 3, 1),
    ("eine Bar nur wegen der Toiletten weiterempfehlen", "recommend a bar purely because of its bathrooms", 2, 1),
    ("beim Anstoßen allen fest in die Augen schauen, ausnahmslos", "make eye contact with every single person when clinking glasses", 2, 1),

    # Beziehungen, Dating, Freundschaft
    ("jemanden aus einer Dating-App heiraten", "marry someone they met on a dating app", 3, 3),
    ("nach einem Date eine detaillierte Bewertung in den Gruppenchat schreiben", "post a detailed review of a date in the group chat", 3, 3),
    ("mit dem oder der Ex befreundet bleiben, und zwar richtig", "actually stay good friends with an ex", 3, 3),
    ("beim ersten Date über die eigene Steuer reden", "talk about their taxes on a first date", 2, 2),
    ("eine Beziehung über drei Zeitzonen hinweg führen", "make a relationship work across three time zones", 3, 3),
    ("sich auf einer Hochzeit verlieben", "fall in love at someone else's wedding", 3, 3),
    ("bei einem Date die Rechnung schon heimlich bezahlt haben", "have secretly paid the bill before the date even ends", 2, 2),
    ("ein Profilbild verwenden, das fünf Jahre alt ist", "use a profile picture that's five years old", 3, 2),
    ("für jemanden aus dem Freundeskreis die große Liebe finden", "find someone in the friend group their life partner", 2, 2),
    ("eine Freundschaft mit einer einzigen langen Sprachnachricht retten", "save a friendship with one very long voice message", 2, 3),
    ("Sprachnachrichten mit über fünf Minuten verschicken", "send voice messages longer than five minutes", 2, 1),
    ("die Geburtstage des ganzen Freundeskreises im Kopf haben, ohne Kalender", "remember everyone's birthday without a calendar", 2, 1),
    ("am Valentinstag bewusst nichts machen und darüber einen Vortrag halten", "skip Valentine's Day on purpose and give a talk about why", 2, 2),
    ("eine Hochzeit so planen, dass alle Gäste eine Aufgabe haben", "plan a wedding where every guest gets a job", 2, 2),
    ("als Erstes aus dieser Runde Kinder bekommen", "be the first of this group to have kids", 3, 3),
    ("in zehn Jahren noch genau so mit allen hier befreundet sein", "still be friends with everyone here in ten years", 2, 3),
    ("nach einem Streit als Erstes einlenken", "be the first to make up after a fight", 2, 3),
    ("eine Nachricht stundenlang formulieren und dann nur „ok“ schicken", "spend hours drafting a message and then just send \"ok\"", 2, 2),
    ("auf dem Handy des oder der Ex noch als Favorit gespeichert sein", "still be a favourite contact in their ex's phone", 3, 3),
    ("sich nach drei Wochen schon die gemeinsame Wohnung anschauen", "go flat-hunting together after three weeks of dating", 3, 3),

    # Charakter, Eigenheiten
    ("eine Diskussion mit einem gerade erfundenen Fakt gewinnen", "win an argument with a fact they just made up", 3, 1),
    ("Wikipedia-Artikel bis 3 Uhr nachts lesen, über Dinge, die niemanden interessieren", "read Wikipedia until 3 am about things nobody cares about", 2, 1),
    ("im Kino laut lachen, wenn sonst niemand lacht", "laugh out loud in the cinema when nobody else does", 2, 1),
    ("eine Serie dreimal schauen, statt eine neue anzufangen", "rewatch a series three times instead of starting a new one", 2, 1),
    ("ein Brettspiel so ernst nehmen, dass die Freundschaft kurz wackelt", "take a board game so seriously a friendship briefly wobbles", 2, 2),
    ("im Restaurant immer dasselbe bestellen und es verteidigen", "always order the same dish and defend it", 2, 1),
    ("eine Meinung zu Schriftarten haben", "have strong opinions about fonts", 2, 1),
    ("Spoiler verraten, aus Versehen und mit voller Absicht zugleich", "drop a spoiler both by accident and completely on purpose", 2, 1),
    ("eine Reklamation schreiben, die so gut ist, dass sie jemand einrahmt", "write a complaint so good someone frames it", 2, 1),
    ("das Ende eines Films vorhersagen und recht behalten", "predict a film's ending and be right", 2, 1),
    ("eine Liste mit Listen haben", "keep a list of lists", 2, 1),
    ("eine Sprache nur für einen Urlaub lernen und sie danach nie wieder benutzen", "learn a language for one holiday and never use it again", 2, 1),
    ("sich im eigenen Viertel verlaufen", "get lost in their own neighbourhood", 2, 1),
    ("jemanden zu einem Spaziergang überreden, der fünf Stunden dauert", "talk someone into a walk that lasts five hours", 2, 1),
    ("in einer Gruppe das Kommando übernehmen, ohne dass es jemand beschlossen hat", "take charge of a group without anyone deciding they should", 2, 2),
    ("beim Umzug helfen und am Ende die meisten Kisten getragen haben", "help with a move and end up carrying the most boxes", 2, 1),
    ("einen Insider-Witz so oft bringen, bis er wirklich lustig wird", "repeat an in-joke until it actually becomes funny", 2, 1),
    ("eine Wette über etwas völlig Unwichtiges abschließen und ein Jahr lang daran erinnern", "make a bet about something trivial and bring it up for a year", 2, 1),
    ("am Flughafen drei Stunden zu früh sein", "arrive at the airport three hours early", 2, 1),
    ("den Zug knapp verpassen, jedes Mal", "miss the train by seconds, every time", 2, 1),
    ("einem fremden Hund länger Hallo sagen als dem Menschen am anderen Ende der Leine", "spend longer greeting a stranger's dog than its owner", 2, 1),
    ("aus einem Mückenstich ein Drama machen", "turn a mosquito bite into a drama", 2, 1),
    ("eine Rezension für einen Imbiss schreiben, die länger ist als die Speisekarte", "write a review of a snack bar longer than the menu", 2, 1),
    ("sich ernsthaft über den Fahrplan der Bahn freuen", "get genuinely excited about a train timetable", 2, 1),
    ("bei einer Stadtführung mehr wissen als die Führerin", "know more than the guide on a city tour", 2, 1),

    # Abenteuer, Größenwahn
    ("einen Roadtrip ohne Ziel starten und in einem anderen Land aufwachen", "start an aimless road trip and wake up in another country", 3, 1),
    ("in einer Quizshow bis zur letzten Frage kommen und dann alles verzocken", "make it to the final question on a quiz show and lose it all", 2, 1),
    ("einen Marathon laufen, nach drei Wochen Training", "run a marathon after three weeks of training", 2, 1),
    ("auf einer Bühne stehen, ohne vorher gefragt worden zu sein", "end up on stage without being invited", 3, 1),
    ("eine Weltreise buchen und dann vergessen, Urlaub einzureichen", "book a trip round the world and forget to request time off", 2, 1),
    ("ein eigenes Bier brauen und alle damit zwangsbeglücken", "brew their own beer and make everyone try it", 2, 1),
    ("spontan in einen See springen, egal welche Jahreszeit", "jump into a lake on a whim, whatever the season", 3, 1),
    ("in einer Doku über etwas völlig Abwegiges vorkommen", "appear in a documentary about something completely obscure", 2, 1),
    ("einen kleinen Bauernhof kaufen und ernsthaft Ziegen halten", "buy a small farm and seriously keep goats", 2, 1),
    ("bei einer Auktion aus Versehen mitbieten und gewinnen", "accidentally bid at an auction and win", 2, 1),
    ("mit 70 noch tätowiert werden, zum ersten Mal", "get their first tattoo at 70", 2, 1),
    ("auf einem Kreuzfahrtschiff anheuern, als Alleinunterhalter", "sign on to a cruise ship as the entertainment", 2, 1),
    ("einen Weltrekord in einer Disziplin aufstellen, die es noch nicht gibt", "set a world record in a category that doesn't exist yet", 2, 1),
    ("mit einer Spendenaktion die eigene Stammkneipe retten", "save a local pub with a crowdfunding campaign", 2, 1),
    ("ein Buch schreiben, in dem jemand aus dieser Runde vorkommt", "write a book with someone from this group in it", 2, 2),

    # Ehrlich, etwas persönlicher
    ("heimlich ein Tagebuch führen", "secretly keep a diary", 2, 3),
    ("bei traurigen Werbespots weinen", "cry at sad adverts", 2, 3),
    ("eine wichtige Entscheidung per Münzwurf treffen und es nie jemandem sagen", "make a big decision with a coin toss and never tell anyone", 2, 3),
    ("in einer Krise als Einziges ruhig bleiben", "be the only calm one in a crisis", 2, 3),
    ("jemanden aus dieser Runde nachts um drei abholen, ohne Fragen zu stellen", "pick someone here up at 3 am, no questions asked", 2, 3),
    ("zu einem Problem zuerst einen Witz machen und erst später darüber reden", "joke about a problem first and only talk about it later", 2, 4),
    ("eine Entschuldigung schreiben, die man nie abgeschickt hat", "have written an apology they never sent", 2, 4),
    ("sich über ein Geschenk mehr freuen als über das eigene Geburtstagsfest", "be happier about one gift than the whole birthday party", 2, 3),
    ("einen Lebensplan haben, der niemandem hier bekannt ist", "have a life plan that nobody here knows about", 2, 4),
    ("nach zehn Jahren noch wissen, wer heute Abend was getrunken hat", "remember in ten years who drank what tonight", 2, 2),
    ("insgeheim die beste Stimme in der Runde haben", "secretly have the best singing voice in the group", 2, 2),
    ("so tun, als kenne man einen Film, den man nie gesehen hat", "pretend to have seen a film they haven't", 2, 2),
    ("sich an die Namen aller Exes von allen hier erinnern", "remember the names of everyone's exes here", 3, 4),
    ("im Streit recht haben und es trotzdem auf sich beruhen lassen", "be right in an argument and still let it go", 2, 3),
    ("eine Freundschaft beenden, weil jemand unfreundlich zum Personal war", "end a friendship because someone was rude to a waiter", 2, 3),

    # Absurd, aber vorstellbar
    ("einen Streit mit einem Sprachassistenten anfangen", "start an argument with a voice assistant", 2, 1),
    ("den Hund von nebenan besser erziehen als die Leute, denen er gehört", "train the neighbours' dog better than they do", 2, 1),
    ("eine Spinne aus der Wohnung tragen und ihr einen Namen geben", "carry a spider outside and name it", 2, 1),
    ("eine Tupperdose zehn Jahre lang zurückfordern", "keep asking for a lunchbox back for ten years", 2, 1),
    ("mit einer Taube ein Gespräch anfangen", "strike up a conversation with a pigeon", 2, 1),
    ("aus Höflichkeit ein verhasstes Gericht essen und dafür noch mal Nachschlag bekommen", "eat a dish they hate to be polite and get served seconds", 2, 1),
    ("im Supermarkt die Schlange nach der kürzesten Wartezeit berechnen", "calculate which supermarket queue is fastest", 2, 1),
    ("beim Wandern einen Stein mitnehmen und ihn jahrelang aufbewahren", "take a stone home from a hike and keep it for years", 2, 1),
    ("eine Wetter-App nach drei Tagen Regen löschen, aus Protest", "delete a weather app in protest after three rainy days", 2, 1),
    ("eine Bewerbung für die Raumfahrt abschicken, nur um zu sehen, was passiert", "apply to be an astronaut just to see what happens", 2, 1),
    ("die Bedienungsanleitung komplett lesen, bevor überhaupt etwas aufgebaut wird", "read the full manual before assembling anything", 2, 1),
    ("ein Gruppenfoto organisieren und selbst nicht drauf sein", "organise the group photo and not be in it", 2, 1),
    ("bei einem Escape Room nach zehn Minuten nach Tipps fragen", "ask for hints ten minutes into an escape room", 2, 1),
    ("bei einem Picknick an alles gedacht haben, sogar an Salz", "bring everything to a picnic, even salt", 2, 1),
    ("nach einem Abend mit diesen Leuten einen Podcast starten wollen", "want to start a podcast after a night out with this group", 2, 1),
]

from more_content import ML_MORE  # noqa: E402
ITEMS = ITEMS + ML_MORE

N_SIPS = {2: 2, 3: 2, 4: 3, 5: 3}


def build():
    out = []
    for de, en, drunk, deep in ITEMS:
        n = N_SIPS.get(drunk, 2)
        out.append({
            "de": f"Wer würde am ehesten {de}? Wer die meisten Stimmen hat, trinkt {n} Schlucke.",
            "en": f"Who is most likely to {en}? Whoever gets the most votes drinks {n} sips.",
            "drunkLevel": drunk,
            "deepness": deep,
            "drink": True,
            "drinking": True,
            "manual_approval": 0,
        })
    return {"_meta": {"description": "Wer würde am ehesten …? Neu geschrieben am 23.12.2026"}, "poolKey": "most-likely", "items": out}


if __name__ == "__main__":
    root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    p = os.path.join(root, "src", "data", "picoloTexts", "datasets", "most-likely.json")
    data = build()
    with open(p, "w", encoding="utf-8", newline="\n") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(len(data["items"]), "Karten")
