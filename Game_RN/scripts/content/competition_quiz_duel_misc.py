# Picology: Wettkampf (competition), Quiz, Duell (duel), Sonstiges (misc).
# Aufruf: python scripts/content/competition_quiz_duel_misc.py
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

COMPETITION = [
    ("Wer zuerst fünf Lieder mit „Nacht“ im Titel nennt, gewinnt. Alle anderen trinken einen Schluck.", "First to name five songs with \"night\" in the title wins. Everyone else takes a sip.", 2),
    ("Alle schließen die Augen und stehen auf. Wer glaubt, dass genau 30 Sekunden vergangen sind, setzt sich. Wer am weitesten daneben liegt, trinkt zwei Schlucke. Eine Person mit offenen Augen stoppt die Zeit.", "Everyone closes their eyes and stands. Sit down when you think exactly 30 seconds have passed. Furthest off takes two sips. One person keeps time with eyes open.", 2),
    ("Wer kann das Alphabet am schnellsten rückwärts aufsagen? Die langsamste Person trinkt zwei Schlucke.", "Who can say the alphabet backwards fastest? The slowest takes two sips.", 2),
    ("Jede Person schreibt eine Zahl von 1 bis 10 auf. Wer dieselbe Zahl hat wie jemand anderes, trinkt.", "Everyone secretly writes a number from 1 to 10. Anyone who matches someone else drinks.", 2),
    ("Wer als Letztes einen Bierdeckel, eine Serviette oder etwas Rundes in der Hand hat, trinkt. Los!", "Last to hold up a coaster, napkin or something round drinks. Go!", 2),
    ("Stille Post: Die Person links von dir denkt sich einen Satz aus und flüstert ihn weiter. Kommt er falsch an, trinken alle.", "Telephone: the person on your left whispers a sentence around the table. If it arrives wrong, everyone drinks.", 2),
    ("Jede Person nennt den Namen ihres ersten Haustiers oder Kuscheltiers. Die Runde stimmt ab: Der beste Name verteilt drei Schlucke.", "Everyone names their first pet or soft toy. The group votes: the best name hands out three sips.", 2),
    ("Wer kann am längsten über das Getränk vor sich reden, ohne „äh“ zu sagen? Die Runde stoppt. Der Rekord verteilt drei Schlucke.", "Who can talk about their drink longest without saying \"um\"? The record holder hands out three sips.", 3),
    ("Jede Person erzählt einen Satz einer gemeinsamen Geschichte, die mit „Es war einmal in einer Kneipe …“ beginnt. Wer stockt, trinkt.", "Build a story one sentence each, starting with \"Once upon a time in a pub …\". Whoever stalls drinks.", 2),
    ("Wer findet am schnellsten das älteste Foto auf seinem Handy? Die Runde stimmt ab, welches das beste ist. Diese Person verteilt drei Schlucke.", "Who can find the oldest photo on their phone fastest? The group picks the best one; its owner hands out three sips.", 2),
    ("Alle zählen gemeinsam bis 20, immer nur eine Person sagt eine Zahl, ohne Absprache. Sagen zwei gleichzeitig eine Zahl, trinken beide und ihr fangt von vorne an.", "Count to 20 as a group, one number per person, no plan. If two people speak at once, both drink and you start again.", 3),
    ("Wer kann in 30 Sekunden die meisten Bundesländer mit Hauptstadt nennen? Die schlechteste Person trinkt zwei Schlucke.", "Who can name the most US states in 30 seconds? Worst score takes two sips.", 2),
    ("Jede Person imitiert eine bekannte Person. Wer am schnellsten erraten wird, verteilt zwei Schlucke.", "Everyone impersonates a famous person. Whoever is guessed fastest hands out two sips.", 2),
    ("Jede Person nennt ein Land, das noch nicht genannt wurde. Wer stockt oder sich wiederholt, trinkt.", "Everyone names a country not yet named. Whoever stalls or repeats drinks.", 2),
    ("Wer kann am längsten auf einem Bein stehen und dabei sein Getränk halten? Die erste Person, die absetzt, trinkt.", "Who can stand on one leg holding their drink the longest? First to put a foot down drinks.", 3),
    ("Schnick, Schnack, Schnuck im K.-o.-System. Die Siegerin oder der Sieger verteilt fünf Schlucke.", "Rock, paper, scissors knockout. The winner hands out five sips.", 2),
    ("Jede Person sagt ein Wort, das mit dem letzten Buchstaben des vorherigen Worts anfängt. Thema: Essen. Wer stockt, trinkt.", "Each person says a word starting with the last letter of the previous one. Theme: food. Whoever stalls drinks.", 2),
    ("Wer hat die meisten ungelesenen Nachrichten? Diese Person darf zwei Schlucke verteilen, weil sie offensichtlich beliebt ist.", "Who has the most unread messages? They hand out two sips because they're clearly popular.", 2),
    ("Wer hat den niedrigsten Akkustand? Diese Person trinkt zwei Schlucke.", "Whose phone battery is lowest? They take two sips.", 2),
    ("Wer zuerst ein Lied summt, das die Runde in fünf Sekunden errät, verteilt drei Schlucke.", "First to hum a song the group guesses within five seconds hands out three sips.", 2),
    ("Jede Person sagt, wie viele Minuten sie heute schon am Handy war, geschätzt. Dann wird nachgeschaut. Wer am weitesten danebenliegt, trinkt.", "Everyone guesses today's screen time, then checks. Furthest off drinks.", 2),
    ("Wer als Letztes die Hand auf den Kopf legt, trinkt. Jetzt.", "Last to put a hand on their head drinks. Now.", 2),
    ("Jede Person nennt eine Sache, die sie noch nie gemacht hat und die alle anderen schon gemacht haben. Wer das schafft, verteilt zwei Schlucke.", "Everyone names something they've never done that everyone else has. Anyone who manages it hands out two sips.", 3),
    ("Wer in 20 Sekunden die meisten Wörter findet, die sich auf „Durst“ reimen, gewinnt und verteilt zwei Schlucke.", "Whoever finds the most rhymes for \"drink\" in 20 seconds hands out two sips.", 2),
    ("Alle zeigen gleichzeitig mit Fingern eine Zahl von 0 bis 5. Ist die Summe gerade, trinken alle, die eine gerade Zahl gezeigt haben, sonst die anderen.", "Everyone shows 0 to 5 fingers at once. If the total is even, those who showed an even number drink; otherwise the others.", 3),
    ("Wer kann am glaubwürdigsten eine erfundene Geschichte erzählen? Die anderen raten, ob sie wahr ist. Wer sich irrt, trinkt.", "Who can tell the most believable made-up story? The others guess if it's true. Wrong guesses drink.", 3),
    ("Der Raum ist ein Museum. Jede Person beschreibt in einem Satz einen Gegenstand auf dem Tisch wie ein Kunstwerk. Der beste Satz verteilt drei Schlucke.", "The room is a gallery. Everyone describes an object on the table as a work of art in one sentence. Best sentence hands out three sips.", 2),
    ("Wer kann am längsten Blickkontakt mit der Person gegenüber halten, ohne zu lachen? Wer zuerst lacht, trinkt zwei Schlucke.", "Who can hold eye contact with the person opposite longest without laughing? First to laugh takes two sips.", 3),
    ("Alle legen ihr Handy in die Mitte. Wessen Handy als Erstes eine Nachricht bekommt, trinkt zwei Schlucke.", "Everyone puts their phone in the middle. Whoever gets a message first takes two sips.", 3),
    ("Wer in 30 Sekunden die meisten Cocktails nennt, verteilt zwei Schlucke. Wer am wenigsten nennt, trinkt sie.", "Most cocktails named in 30 seconds hands out two sips. The fewest drinks them.", 2),
    ("Jede Person sagt ihr Lebensmotto in drei Wörtern. Die Runde stimmt über das beste ab. Gewinner verteilt drei Schlucke.", "Everyone shares their life motto in three words. The group votes; the winner hands out three sips.", 2),
    ("Wer weiß, was die Person rechts von sich heute zu Mittag gegessen hat? Wer falsch liegt, trinkt.", "Who knows what the person on their right had for lunch? Wrong guesses drink.", 3),
    ("Wer kann am besten einen Bierdeckel von der Tischkante hochschnippen und fangen? Drei Versuche, die schlechteste Person trinkt.", "Who can flip a coaster off the table edge and catch it? Three tries, worst one drinks.", 3),
    ("Jede Person nennt ein Getränk aus einem anderen Land. Wer stockt oder sich wiederholt, trinkt.", "Everyone names a drink from another country. Whoever stalls or repeats drinks.", 2),
]

QUIZ = [
    ("Geografie", "Welcher Fluss fließt durch Wien, Budapest und Belgrad?", "Donau", "Which river flows through Vienna, Budapest and Belgrade?", "The Danube"),
    ("Geografie", "Was ist die Hauptstadt von Australien?", "Canberra", "What is the capital of Australia?", "Canberra"),
    ("Geografie", "Welches Land hat die meisten Zeitzonen, Überseegebiete eingerechnet?", "Frankreich", "Which country has the most time zones, including overseas territories?", "France"),
    ("Geografie", "Welcher ist der längste Fluss Deutschlands, gemessen am Lauf in Deutschland?", "Rhein", "Which river has the longest course within Germany?", "The Rhine"),
    ("Geografie", "Was ist die Hauptstadt von Kanada?", "Ottawa", "What is the capital of Canada?", "Ottawa"),
    ("Geografie", "In welchem Land liegt Timbuktu?", "Mali", "In which country is Timbuktu?", "Mali"),
    ("Geografie", "Wie heißt der höchste Berg Afrikas?", "Kilimandscharo", "What is Africa's highest mountain?", "Kilimanjaro"),
    ("Geschichte", "In welchem Jahr wurde die Bundesrepublik Deutschland gegründet?", "1949", "In which year was the Federal Republic of Germany founded?", "1949"),
    ("Geschichte", "Wer war die erste Frau, die einen Nobelpreis bekam?", "Marie Curie", "Who was the first woman to win a Nobel Prize?", "Marie Curie"),
    ("Geschichte", "In welcher Stadt wurde Mozart geboren?", "Salzburg", "In which city was Mozart born?", "Salzburg"),
    ("Geschichte", "In welchem Jahr sank die Titanic?", "1912", "In which year did the Titanic sink?", "1912"),
    ("Geschichte", "Welches Land schenkte den USA die Freiheitsstatue?", "Frankreich", "Which country gave the USA the Statue of Liberty?", "France"),
    ("Geschichte", "Wie hieß der erste Bundeskanzler der Bundesrepublik?", "Konrad Adenauer", "Who was West Germany's first chancellor?", "Konrad Adenauer"),
    ("Wissenschaft", "Welches Element hat das chemische Symbol Au?", "Gold", "Which element has the chemical symbol Au?", "Gold"),
    ("Wissenschaft", "Welcher Planet ist der Sonne am nächsten?", "Merkur", "Which planet is closest to the sun?", "Mercury"),
    ("Wissenschaft", "Welches ist das größte Organ des menschlichen Körpers?", "Die Haut", "What is the largest organ of the human body?", "The skin"),
    ("Wissenschaft", "Welches Gas atmen Pflanzen bei der Photosynthese hauptsächlich ein?", "Kohlendioxid", "Which gas do plants mainly take in during photosynthesis?", "Carbon dioxide"),
    ("Wissenschaft", "Wie heißt der größte Mond des Saturn?", "Titan", "What is Saturn's largest moon?", "Titan"),
    ("Essen und Trinken", "Aus welcher Pflanze wird Tequila gemacht?", "Agave", "Which plant is tequila made from?", "Agave"),
    ("Essen und Trinken", "Was ist die Grundzutat von Hummus?", "Kichererbsen", "What is the main ingredient of hummus?", "Chickpeas"),
    ("Essen und Trinken", "Welcher Käse gehört traditionell auf eine Pizza Margherita?", "Mozzarella", "Which cheese traditionally goes on a pizza margherita?", "Mozzarella"),
    ("Essen und Trinken", "Nach welcher Stadt ist das Pils benannt?", "Pilsen (Plzeň) in Tschechien", "Which city is pilsner named after?", "Pilsen (Plzeň), Czech Republic"),
    ("Essen und Trinken", "Welche Spirituose ist die Basis für einen Mojito?", "Rum", "Which spirit is the base of a mojito?", "Rum"),
    ("Essen und Trinken", "Aus welcher Frucht wird Calvados gebrannt?", "Äpfel", "Which fruit is Calvados distilled from?", "Apples"),
    ("Musik", "Wie hieß die Band von Freddie Mercury?", "Queen", "What was Freddie Mercury's band called?", "Queen"),
    ("Musik", "Aus welchem Land kommt ABBA?", "Schweden", "Which country is ABBA from?", "Sweden"),
    ("Musik", "Wie viele Saiten hat eine normale Gitarre?", "Sechs", "How many strings does a standard guitar have?", "Six"),
    ("Musik", "Welcher Komponist schrieb die „Ode an die Freude“ in seiner 9. Sinfonie?", "Beethoven", "Which composer set \"Ode to Joy\" in his 9th Symphony?", "Beethoven"),
    ("Musik", "Aus welcher Stadt stammen die Beatles?", "Liverpool", "Which city are the Beatles from?", "Liverpool"),
    ("Film und Serie", "Wie heißt der Kaffeeladen, in dem die Clique in „Friends“ sitzt?", "Central Perk", "What's the coffee shop in Friends called?", "Central Perk"),
    ("Film und Serie", "Wie heißt der Zauberer-Lehrer mit dem langen weißen Bart in Harry Potter?", "Albus Dumbledore", "What's the name of the bearded headmaster in Harry Potter?", "Albus Dumbledore"),
    ("Film und Serie", "Welcher Film gewann 2020 als erster nicht englischsprachiger Film den Oscar als bester Film?", "Parasite", "Which film was the first non-English-language Best Picture winner in 2020?", "Parasite"),
    ("Film und Serie", "In welcher Stadt spielt die Serie „Breaking Bad“?", "Albuquerque", "In which city is Breaking Bad set?", "Albuquerque"),
    ("Film und Serie", "Wie heißt das Schiff in „Fluch der Karibik“, das Jack Sparrow segelt?", "Black Pearl", "What's Jack Sparrow's ship called?", "The Black Pearl"),
    ("Sport", "Wie viele Ringe hat das olympische Symbol?", "Fünf", "How many rings are in the Olympic symbol?", "Five"),
    ("Sport", "Wie oft wurde Deutschland bei den Männern Fußballweltmeister?", "Viermal", "How many times have Germany's men won the World Cup?", "Four"),
    ("Sport", "In welcher Sportart gibt es einen „Albatros“?", "Golf", "In which sport is there an \"albatross\"?", "Golf"),
    ("Sport", "Wie viele Punkte gibt ein Touchdown im American Football?", "Sechs", "How many points is a touchdown worth?", "Six"),
    ("Sport", "In welcher Stadt finden jedes Jahr die Wimbledon-Championships statt?", "London", "In which city is Wimbledon held?", "London"),
    ("Sprache", "Wie viele Buchstaben hat das Wort „Donaudampfschifffahrt“?", "21", "How many letters are in \"Donaudampfschifffahrt\"?", "21"),
    ("Sprache", "In welcher Sprache sagt man „Skål“ zum Anstoßen?", "In den skandinavischen Sprachen", "In which languages do you say \"skål\" when toasting?", "The Scandinavian languages"),
    ("Sprache", "Was heißt „Prost“ auf Japanisch?", "Kanpai", "How do you say cheers in Japanese?", "Kanpai"),
    ("Kneipe", "Wie viel Liter sind in einem typischen Kölsch-Glas, der Stange?", "0,2 Liter", "How much does a typical Kölsch glass hold?", "0.2 litres"),
    ("Kneipe", "In welchem Jahr wurde das bayerische Reinheitsgebot erlassen?", "1516", "In which year was the Bavarian beer purity law issued?", "1516"),
    ("Kneipe", "Welche drei Zutaten erlaubte das ursprüngliche Reinheitsgebot?", "Gerste, Hopfen, Wasser", "Which three ingredients did the original purity law allow?", "Barley, hops, water"),
]

DUEL = [
    ("Blickduell: Wer zuerst lacht oder wegschaut, trinkt zwei Schlucke.", "Staring contest: first to laugh or look away takes two sips.", 2),
    ("Schnick, Schnack, Schnuck, best of three. Wer verliert, trinkt zwei Schlucke.", "Rock, paper, scissors, best of three. Loser takes two sips.", 2),
    ("Daumenringen. Wer verliert, trinkt zwei Schlucke.", "Thumb wrestling. Loser takes two sips.", 2),
    ("Nennt abwechselnd Automarken. Wer stockt oder sich wiederholt, trinkt.", "Take turns naming car brands. Whoever stalls or repeats drinks.", 2),
    ("Zungenbrecher: „Fischers Fritz fischt frische Fische“, dreimal schnell. Wer sich zuerst verhaspelt, trinkt.", "Tongue twister: \"She sells seashells by the seashore\", three times fast. First to slip drinks.", 2),
    ("Wer kann länger ohne zu blinzeln? Die Runde schaut zu. Wer blinzelt, trinkt.", "Who can go longer without blinking? Whoever blinks drinks.", 2),
    ("Nennt abwechselnd Filme mit Tom Hanks. Wer stockt, trinkt.", "Take turns naming Tom Hanks films. Whoever stalls drinks.", 2),
    ("Jede Person hat 30 Sekunden, um die Runde von einem absurden Fakt zu überzeugen, den sie gerade erfindet. Die Runde stimmt ab. Wer verliert, trinkt.", "Each has 30 seconds to convince the group of an absurd fact they make up. The group votes; loser drinks.", 3),
    ("Armdrücken. Wer verliert, trinkt zwei Schlucke. Wer nicht will, trinkt einen und gibt auf.", "Arm wrestling. Loser takes two sips. Don't want to? Take one and forfeit.", 3),
    ("Wer zuerst eine Münze, einen Bierdeckel oder einen Stift auf den Tisch legt, gewinnt. Die andere Person trinkt.", "First to put a coin, coaster or pen on the table wins. The other drinks.", 2),
    ("Nennt abwechselnd Hauptstädte. Wer stockt oder eine falsche nennt, trinkt.", "Take turns naming capital cities. Whoever stalls or gets one wrong drinks.", 2),
    ("Eine Minute Werbung für das Getränk der anderen Person. Die Runde stimmt ab, wer besser verkauft hat. Wer verliert, trinkt.", "One-minute advert for the other person's drink. The group votes; the worse salesperson drinks.", 2),
    ("Beide erzählen den gleichen Witz, erst die eine, dann die andere Person. Die lustigere Version verteilt zwei Schlucke.", "Both tell the same joke, one after the other. The funnier version hands out two sips.", 2),
    ("Wer weiß mehr über die andere Person? Jede stellt drei Fragen über sich. Wer weniger richtig hat, trinkt.", "Who knows the other better? Each asks three questions about themselves. Fewer correct answers drinks.", 3),
    ("Nennt abwechselnd Biersorten. Wer stockt, trinkt.", "Take turns naming beer styles. Whoever stalls drinks.", 2),
    ("Wer kann länger auf einem Bein stehen, mit geschlossenen Augen? Wer wackelt und absetzt, trinkt.", "Who can stand longer on one leg with eyes closed? First to put a foot down drinks.", 2),
    ("Schreibt beide denselben Satz mit der falschen Hand auf. Die Runde wählt die schlechtere Schrift. Diese Person trinkt.", "Both write the same sentence with the wrong hand. The group picks the worse handwriting; that person drinks.", 2),
    ("Wer zuerst das Lied errät, das die Runde summt, gewinnt. Die andere Person trinkt.", "First to guess the song the group hums wins. The other drinks.", 2),
    ("Improvisiert eine Szene: Kundschaft und Kellnerin oder Kellner, der etwas schiefgeht. Die Runde stimmt ab, wer besser war. Wer verliert, trinkt.", "Improvise a scene: customer and waiter, and something goes wrong. The group votes; the weaker performer drinks.", 3),
    ("Nennt abwechselnd Wörter, die mit „Bier“ beginnen. Wer stockt, trinkt.", "Take turns naming words that contain \"beer\". Whoever stalls drinks.", 2),
    ("Wer hat das ältere Foto auf dem Handy? Wer das neuere hat, trinkt.", "Who has the older photo on their phone? The newer one drinks.", 2),
    ("Wer kann länger ein Pokerface halten, während die Runde versucht, euch zum Lachen zu bringen? Wer lacht, trinkt drei Schlucke.", "Who can keep a straight face longer while the group tries to make you laugh? First to laugh takes three sips.", 3),
    ("Jede Person sagt der anderen ein ehrliches Kompliment. Die Runde entscheidet, welches schöner war. Das schönere Kompliment verteilt zwei Schlucke.", "Each gives the other an honest compliment. The group picks the nicer one; it hands out two sips.", 3),
    ("Nennt abwechselnd Länder mit B. Wer stockt, trinkt.", "Take turns naming countries starting with B. Whoever stalls drinks.", 2),
    ("Wer kann schneller die Namen aller Personen in der Runde rückwärts aufsagen, von rechts nach links? Wer langsamer ist, trinkt.", "Who can name everyone in the group fastest, right to left? The slower one drinks.", 2),
    ("Beide erzählen, was sie heute als Allererstes gemacht haben. Die langweiligere Antwort trinkt.", "Both say the very first thing they did today. The more boring answer drinks.", 2),
    ("Wer ist näher dran: Wie viele Personen sind gerade in diesem Raum? Wer weiter weg ist, trinkt.", "Who's closer: how many people are in this room right now? Further off drinks.", 2),
    ("Beide machen ihr bestes Model-Gesicht für ein Foto. Die Runde stimmt ab. Wer verliert, trinkt.", "Both pull their best model face for a photo. The group votes; loser drinks.", 2),
    ("Nennt abwechselnd Gerichte aus Italien. Wer stockt, trinkt.", "Take turns naming Italian dishes. Whoever stalls drinks.", 2),
]

MISC = [
    ("Alle stoßen auf die Person an, die heute den weitesten Weg hierher hatte. Diese Person verteilt zwei Schlucke.", "Everyone toasts the person who travelled furthest to be here. They hand out two sips.", 2),
    ("Wer heute schon Sport gemacht hat, verteilt zwei Schlucke. Alle anderen bewundern das kurz.", "Anyone who exercised today hands out two sips. Everyone else briefly admires them.", 2),
    ("Wer zuletzt Geburtstag hatte, sucht das nächste Lied in der Bar aus oder bestimmt, was als Nächstes bestellt wird.", "Whoever had the most recent birthday picks the next song or the next order.", 2),
    ("Alle, die ein Getränk mit Strohhalm haben, trinken einen Schluck. Ohne Strohhalm.", "Anyone with a straw in their drink takes a sip. Without the straw.", 2),
    ("Wer heute etwas Schwarzes trägt, trinkt einen Schluck. Wer ganz in Schwarz ist, zwei.", "Anyone wearing something black takes a sip. All black? Two.", 2),
    ("Wer heute schon mit seinen Eltern telefoniert hat, verteilt einen Schluck.", "Anyone who's spoken to their parents today hands out a sip.", 2),
    ("Alle zeigen ihren aktuellen Handy-Hintergrund. Der seltsamste trinkt zwei Schlucke.", "Everyone shows their phone wallpaper. The strangest one takes two sips.", 2),
    ("Wer am nächsten an dieser Bar wohnt, trinkt zwei Schlucke. Wer am weitesten weg wohnt, verteilt sie.", "Whoever lives closest to this bar takes two sips. Whoever lives furthest hands them out.", 2),
    ("Alle, die noch nie in dieser Bar waren, trinken auf ihren ersten Besuch.", "Everyone who's never been to this bar drinks to their first visit.", 2),
    ("Wer das älteste Getränk vor sich stehen hat, trinkt es aus oder zwei Schlucke, je nachdem, was weniger ist.", "Whoever's drink has been sitting longest finishes it or takes two sips, whichever is less.", 3),
    ("Wer als Letztes bei der Runde angekommen ist, bestimmt eine Person, die zwei Schlucke trinkt.", "Whoever arrived last picks someone to take two sips.", 2),
    ("Alle, die heute schon einmal „Ich bin so müde“ gesagt haben, trinken.", "Anyone who's said \"I'm so tired\" today drinks.", 2),
    ("Wer heute mit dem Fahrrad gekommen ist, verteilt zwei Schlucke. Wer mit dem Auto da ist, trinkt nichts und bekommt Applaus.", "Anyone who came by bike hands out two sips. Anyone driving drinks nothing and gets a round of applause.", 2),
    ("Alle legen eine Hand auf den Tisch. Die Person mit den kältesten Händen trinkt einen Schluck.", "Everyone puts a hand on the table. Coldest hands take a sip.", 2),
    ("Wer ein Tattoo hat, verteilt pro Tattoo einen Schluck, höchstens drei.", "Anyone with a tattoo hands out one sip per tattoo, up to three.", 3),
    ("Alle, die gerade Single sind, stoßen miteinander an.", "Everyone who's single right now clinks glasses together.", 3),
    ("Wer diese Woche schon in einer anderen Kneipe war, trinkt einen Schluck.", "Anyone who's been to another pub this week takes a sip.", 2),
    ("Alle zählen gleichzeitig ihre offenen Browser-Tabs. Die meisten Tabs trinken zwei Schlucke.", "Everyone counts their open browser tabs. The most tabs take two sips.", 2),
    ("Wer heute am frühesten aufgestanden ist, verteilt drei Schlucke.", "Whoever got up earliest today hands out three sips.", 2),
    ("Alle, die Geschwister haben, trinken einen Schluck. Einzelkinder verteilen je einen.", "Everyone with siblings takes a sip. Only children hand one out each.", 2),
    ("Wer mit Brille hier sitzt, trinkt einen Schluck. Kontaktlinsen zählen nur, wenn ihr es zugebt.", "Anyone wearing glasses takes a sip. Contacts count only if you admit it.", 2),
    ("Jede Person sagt, was sie heute am liebsten noch essen würde. Wer das gleiche sagt wie jemand anderes, trinkt.", "Everyone says what they'd most like to eat tonight. Anyone who matches someone else drinks.", 2),
    ("Die Person mit den meisten Ringen, Ketten oder Armbändern verteilt zwei Schlucke.", "The person wearing the most rings, necklaces or bracelets hands out two sips.", 2),
    ("Wer heute schon über das Wetter geredet hat, trinkt.", "Anyone who's talked about the weather today drinks.", 2),
    ("Alle, die im Winter geboren sind, trinken einen Schluck auf die Sommerkinder.", "Everyone born in winter drinks to the summer babies.", 2),
    ("Wer heute schon einmal geflucht hat, trinkt. Ehrlich bleiben.", "Anyone who has sworn today drinks. Be honest.", 2),
    ("Die Person mit dem kürzesten Vornamen verteilt zwei Schlucke.", "The person with the shortest first name hands out two sips.", 2),
    ("Alle, die schon einmal in einem anderen Land gelebt haben, trinken einen Schluck und nennen das Land.", "Everyone who's lived in another country takes a sip and names it.", 2),
    ("Wer ein Haustier hat, zeigt ein Foto davon. Das süßeste Tier verteilt zwei Schlucke.", "Pet owners show a photo. The cutest animal hands out two sips.", 2),
    ("Alle, die morgen arbeiten müssen, trinken einen Schluck Wasser. Die anderen einen Schluck von ihrem Getränk.", "Everyone working tomorrow takes a sip of water. Everyone else, a sip of their drink.", 2),
]


def item(de, en, lvl, deep=1):
    return {"de": de, "en": en, "drunkLevel": lvl, "deepness": deep, "drink": True, "drinking": True, "manual_approval": 0}


def save(key, desc, items):
    p = os.path.join(ROOT, "src", "data", "picoloTexts", "datasets", f"{key}.json")
    with open(p, "w", encoding="utf-8", newline="\n") as f:
        json.dump({"_meta": {"description": desc}, "poolKey": key, "items": items}, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(key, len(items))


if __name__ == "__main__":
    save("competition", "Wettkampf für die ganze Runde. Neu am 23.12.2026",
         [item(f"Challenge: {de}", f"Challenge: {en}", l) for de, en, l in COMPETITION])
    save("quiz", "Quiz mit geprüften Antworten. Neu am 23.12.2026",
         [item(f"Quiz: {cat} – {q} (Antwort: {a}) Wer falsch liegt, trinkt.", f"Quiz: {q} (Answer: {ae}) Wrong answers drink.", 2)
          for cat, q, a, qe, ae in QUIZ])
    save("duel", "Duell zu zweit. Neu am 23.12.2026",
         [item(f"1v1: {de}", f"1v1: {en}", l) for de, en, l in DUEL])
    save("misc", "Sonstiges für die ganze Runde. Neu am 23.12.2026",
         [item(de, en, l) for de, en, l in MISC])
