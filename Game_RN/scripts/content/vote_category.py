# Picology: Abstimmung (vote-minority) und Kategorie (category).
# Aufruf: python scripts/content/vote_category.py
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Abstimmung: zwei Möglichkeiten, alle zeigen gleichzeitig, die Minderheit trinkt.
VOTES = [
    ("Strand oder Berge", "beach or mountains"),
    ("Frühaufsteher oder Nachteule", "early bird or night owl"),
    ("Pizza oder Döner nach dem Ausgehen", "pizza or kebab after a night out"),
    ("Bier oder Wein", "beer or wine"),
    ("Hund oder Katze", "dog or cat"),
    ("Stadt oder Land, fürs ganze Leben", "city or countryside, for life"),
    ("Serie am Stück oder eine Folge pro Woche", "binge a series or one episode a week"),
    ("Pünktlich oder fünf Minuten zu spät, mit Stil", "on time or five minutes late, with style"),
    ("Sprachnachricht oder Text", "voice message or text"),
    ("Kino oder Couch", "cinema or couch"),
    ("Camping oder Hotel", "camping or hotel"),
    ("Zu früh am Flughafen oder auf den letzten Drücker", "early at the airport or last minute"),
    ("Süß oder salzig", "sweet or savoury"),
    ("Konzert oder Festival", "gig or festival"),
    ("Brettspiel oder Kartenspiel", "board game or card game"),
    ("Kaffee oder Tee", "coffee or tea"),
    ("Sommer oder Winter", "summer or winter"),
    ("Kneipe oder Club", "pub or club"),
    ("Erst die gute oder erst die schlechte Nachricht", "the good news or the bad news first"),
    ("Hochzeit groß oder klein", "big wedding or small wedding"),
    ("Kinder: ja oder nein", "kids: yes or no"),
    ("Einmal Weltraum oder einmal Tiefsee", "once to space or once to the deep sea"),
    ("Zeitreise in die Vergangenheit oder in die Zukunft", "time travel to the past or the future"),
    ("Gedanken lesen oder unsichtbar sein", "read minds or be invisible"),
    ("Nie wieder Musik oder nie wieder Filme", "no more music ever or no more films ever"),
    ("Immer zu warm oder immer zu kalt", "always too hot or always too cold"),
    ("Ein Jahr ohne Handy oder ein Jahr ohne Alkohol", "a year without your phone or a year without alcohol"),
    ("Mit 25 Millionär oder mit 50 glücklich", "a millionaire at 25 or happy at 50"),
    ("Altbau oder Neubau", "old building or new build"),
    ("Fahrrad oder Bahn", "bike or train"),
    ("Ketchup oder Mayo", "ketchup or mayo"),
    ("Pommes rot-weiß oder pur", "chips with ketchup and mayo or plain"),
    ("Frühstück im Bett oder Brunch draußen", "breakfast in bed or brunch out"),
    ("Spontan verreisen oder alles durchplanen", "travel spontaneously or plan everything"),
    ("Tanzen oder an der Bar stehen", "dance or stand at the bar"),
    ("Karaoke: Ballade oder Partyhit", "karaoke: ballad or party anthem"),
    ("Dusche morgens oder abends", "shower in the morning or at night"),
    ("Erster Kuss beim ersten Date: ja oder nein", "first kiss on the first date: yes or no"),
    ("Exes im Freundeskreis: geht oder geht nicht", "an ex in the friend group: fine or not fine"),
    ("Handy beim Essen auf dem Tisch: okay oder nicht okay", "phone on the table at dinner: okay or not"),
    ("Socken im Bett: ja oder nein", "socks in bed: yes or no"),
    ("Ananas auf Pizza: ja oder nein", "pineapple on pizza: yes or no"),
    ("Weihnachten bei der Familie oder mit Freunden", "Christmas with family or with friends"),
    ("Geburtstag groß feiern oder still verbringen", "big birthday party or quiet birthday"),
    ("WG oder allein wohnen", "flatshare or living alone"),
    ("Hausarbeit: Spülen oder Bad putzen", "chores: washing up or cleaning the bathroom"),
    ("Rotwein oder Weißwein", "red wine or white wine"),
    ("Gin Tonic oder Aperol", "gin and tonic or spritz"),
    ("Schnaps nach dem Essen: ja oder nein", "schnapps after dinner: yes or no"),
    ("Die Rechnung teilen oder abwechselnd zahlen", "split the bill or take turns paying"),
    ("Liebe auf den ersten Blick: gibt es oder gibt es nicht", "love at first sight: real or not"),
    ("Lieber zehn Minuten Ruhm oder zehn Jahre Ruhe", "ten minutes of fame or ten years of peace"),
    ("Immer die Wahrheit hören oder manchmal geschont werden", "always hear the truth or be spared sometimes"),
    ("Drei Monate Weltreise oder ein Haus mit Garten", "three months travelling or a house with a garden"),
    ("Mit 80 Fallschirmspringen oder mit 80 Marathon", "skydiving at 80 or a marathon at 80"),
    ("Das letzte Stück Kuchen nehmen oder anbieten", "take the last slice of cake or offer it"),
    ("Film im Original oder synchronisiert", "films in the original language or dubbed"),
    ("Krimi oder Komödie", "crime or comedy"),
    ("Vinyl oder Streaming", "vinyl or streaming"),
    ("Taxi oder Nachtbus", "taxi or night bus"),
    ("Ausschlafen oder den Tag nutzen", "sleep in or make the most of the day"),
    ("Kater: Fettiges Frühstück oder gar nichts", "hangover: greasy breakfast or nothing"),
    ("Hochzeit ohne Handy oder mit allen Fotos", "a phone-free wedding or every photo allowed"),
    ("Am Wochenende arbeiten für doppeltes Gehalt: ja oder nein", "work weekends for double pay: yes or no"),
    ("Bücher: Papier oder E-Reader", "books: paper or e-reader"),
    ("Sauna: nackt oder lieber nicht", "sauna: naked or rather not"),
    ("Zelten im Regen oder Hotel ohne Fenster", "camping in the rain or a hotel room with no window"),
    ("Mit der Ex befreundet bleiben: geht oder geht nicht", "staying friends with an ex: possible or not"),
    ("Erst Vorspeise oder gleich Dessert", "starter first or straight to dessert"),
    ("Lieber Superkraft fliegen oder teleportieren", "superpower: flying or teleporting"),
]

# Kategorie: reihum etwas nennen, wer stockt oder wiederholt, trinkt.
CATS = [
    # leicht (1)
    ("Biersorten", "types of beer", 1), ("Cocktails", "cocktails", 1), ("Dinge, die man in einer Kneipe findet", "things you find in a pub", 1),
    ("Brettspiele", "board games", 1), ("Kartenspiele", "card games", 1), ("Hauptstädte in Europa", "European capitals", 1),
    ("Automarken", "car brands", 1), ("Pizzabeläge", "pizza toppings", 1), ("Käsesorten", "types of cheese", 1),
    ("Gewürze", "spices", 1), ("Obstsorten", "fruits", 1), ("Gemüsesorten", "vegetables", 1),
    ("Dinge im Kühlschrank", "things in a fridge", 1), ("Sportarten mit Ball", "sports with a ball", 1), ("Fußballvereine", "football clubs", 1),
    ("Bands", "bands", 1), ("Disney-Filme", "Disney films", 1), ("Sitcoms", "sitcoms", 1),
    ("Superhelden", "superheroes", 1), ("Bundesländer", "German federal states", 1), ("Inseln", "islands", 1),
    ("Länder in Afrika", "African countries", 1), ("Länder in Südamerika", "South American countries", 1), ("Musikinstrumente", "musical instruments", 1),
    ("Tiere im Zoo", "zoo animals", 1), ("Hunderassen", "dog breeds", 1), ("Dinge am Strand", "things at the beach", 1),
    ("Dinge im Badezimmer", "things in a bathroom", 1), ("Werkzeuge", "tools", 1), ("Süßigkeiten", "sweets", 1),
    ("Frühstücksdinge", "breakfast foods", 1), ("Schuhmarken", "shoe brands", 1), ("Social-Media-Apps", "social media apps", 1),
    ("Farben", "colours", 1), ("Berufe", "jobs", 1), ("Kleidungsstücke", "items of clothing", 1),
    ("Sportarten im Winter", "winter sports", 1), ("Olympische Disziplinen", "Olympic events", 1), ("Märchen", "fairy tales", 1),
    ("Kinderspiele", "children's games", 1), ("Haushaltsgeräte", "household appliances", 1), ("Fahrzeuge", "vehicles", 1),
    ("Wörter, die mit „Bier“ anfangen", "words that start with \"beer\"", 1), ("Dinge, die man auf einer Hochzeit sieht", "things you see at a wedding", 1),
    ("Gründe, zu spät zu kommen", "reasons for being late", 1), ("Dinge, die man am Flughafen hört", "things you hear at an airport", 1),
    # mittel (2)
    ("Rapperinnen und Rapper aus Deutschland", "German rappers", 2), ("Schauspielerinnen und Schauspieler mit Oscar", "Oscar-winning actors", 2),
    ("Filme mit Zahlen im Titel", "films with numbers in the title", 2), ("Lieder mit Farben im Titel", "songs with colours in the title", 2),
    ("Lieder mit einem Namen im Titel", "songs with a name in the title", 2), ("Weltwunder und berühmte Bauwerke", "wonders of the world and famous buildings", 2),
    ("Dinge, die man nach drei Bier für eine gute Idee hält", "things that seem like a good idea after three beers", 2),
    ("Ausreden, um früher zu gehen", "excuses to leave early", 2), ("Dinge, die man im Urlaub vergisst einzupacken", "things you forget to pack on holiday", 2),
    ("Sätze, die Eltern immer sagen", "things parents always say", 2), ("Dinge, die man im Büro hört", "things you hear in an office", 2),
    ("Gerichte aus Italien", "Italian dishes", 2), ("Gerichte aus Asien", "Asian dishes", 2), ("Weinsorten und Rebsorten", "wine and grape varieties", 2),
    ("Spirituosen", "spirits", 2), ("Biermarken", "beer brands", 2), ("Dinge, die man auf Kleinanzeigen kaufen kann", "things you can buy on classifieds apps", 2),
    ("Netflix-Serien", "streaming series", 2), ("Videospiele", "video games", 2), ("Romane, die verfilmt wurden", "novels that became films", 2),
    ("Deutsche Städte über 100.000 Einwohner", "German cities with over 100,000 people", 2), ("Flüsse", "rivers", 2), ("Berge", "mountains", 2),
    ("Dinge, die in einer Handtasche sein könnten", "things that might be in a handbag", 2), ("Wörter mit drei gleichen Buchstaben", "words with three of the same letter", 2),
    ("Dinge, die man um drei Uhr nachts isst", "things you eat at 3 am", 2), ("Gründe, eine Beziehung zu beenden", "reasons to end a relationship", 2),
    ("Dinge, die man auf einem ersten Date nicht sagen sollte", "things you shouldn't say on a first date", 2),
    ("Berühmte Duos", "famous duos", 2), ("Figuren aus Harry Potter", "Harry Potter characters", 2), ("Bösewichte aus Filmen", "film villains", 2),
    ("Tanzstile", "dance styles", 2), ("Dinge, die man im Baumarkt kaufen kann", "things you can buy at a hardware store", 2),
    ("Wörter, die sich auf „Bar“ reimen", "words that rhyme with \"bar\"", 2), ("Dinge, die man in der Bahn erlebt", "things that happen on trains", 2),
    ("Biergartengerichte", "beer garden dishes", 2),
    ("Dinge, die man bereut, sobald man sie getan hat", "things you regret as soon as you've done them", 2),
    # schwer (3)
    ("Länder, die mit A anfangen", "countries starting with A", 3), ("Wörter mit „ei“ in der Mitte", "words with \"ei\" in the middle", 3),
    ("Lieder von ABBA", "ABBA songs", 3), ("Lieder der Beatles", "Beatles songs", 3), ("Filme von Quentin Tarantino", "Quentin Tarantino films", 3),
    ("Bundeskanzlerinnen und Bundeskanzler", "German chancellors", 3), ("Chemische Elemente", "chemical elements", 3), ("Sternbilder", "constellations", 3),
    ("Tiere, die mit S anfangen", "animals starting with S", 3), ("Romane mit einer Stadt im Titel", "novels with a city in the title", 3),
    ("Wörter, die auf „-ung“ enden", "words ending in \"-tion\"", 3), ("Dinge, die man in einem Museum nicht darf", "things you're not allowed to do in a museum", 3),
    ("Fußballweltmeister", "World Cup winning countries", 3), ("Formel-1-Fahrer*innen", "Formula 1 drivers", 3), ("Programmiersprachen", "programming languages", 3),
    ("Fremdwörter aus dem Französischen", "French loanwords", 3), ("Wörter mit nur einem Vokal", "words with only one vowel", 3),
    ("Biere aus Belgien", "Belgian beers", 3), ("Cocktails mit Rum", "rum cocktails", 3), ("Stadtteile dieser Stadt", "neighbourhoods of this city", 3),
]

DRINK_DE = {1: "trinkt einen Schluck", 2: "trinkt zwei Schlucke", 3: "trinkt zwei Schlucke"}
DRINK_EN = {1: "takes a sip", 2: "takes two sips", 3: "takes two sips"}


def votes():
    out = []
    for i, (de, en) in enumerate(VOTES):
        n = 2 if i % 3 else 3
        out.append({"de": f"Abstimmung: {de}? Auf drei: Daumen hoch für das Erste, Daumen runter für das Zweite. Die Minderheit trinkt {n} Schlucke.",
                    "en": f"Vote: {en}? On three: thumbs up for the first, thumbs down for the second. The minority drinks {n} sips.",
                    "drunkLevel": 3 if n == 3 else 2, "deepness": 2, "drink": True, "drinking": True, "manual_approval": 0})
    return out


def cats():
    out = []
    for de, en, lvl in CATS:
        out.append({"de": f"Kategorie: Nennt reihum {de}. Wer stockt oder etwas wiederholt, {DRINK_DE[lvl]}.",
                    "en": f"Category: Take turns naming {en}. Whoever hesitates or repeats {DRINK_EN[lvl]}.",
                    "drunkLevel": 2 + lvl, "deepness": 1, "drink": True, "drinking": True, "manual_approval": 0})
    return out


def save(key, desc, items):
    p = os.path.join(ROOT, "src", "data", "picoloTexts", "datasets", f"{key}.json")
    with open(p, "w", encoding="utf-8", newline="\n") as f:
        json.dump({"_meta": {"description": desc}, "poolKey": key, "items": items}, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(key, len(items))


if __name__ == "__main__":
    save("vote-minority", "Abstimmung mit zwei Möglichkeiten, die Minderheit trinkt. Neu am 23.12.2026", votes())
    save("category", "Kategorie reihum. Neu am 23.12.2026", cats())
