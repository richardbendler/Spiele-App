# 100 Fragen. Erzeugt src/data/manyQuestionsTexts.js
# Das Handy geht verdeckt an die Person, auf die die Frage am besten passt.
# Deshalb: leicht frech, aber liebevoll, nichts, was jemanden bloßstellt.
# Aufruf: python scripts/content/many_questions.py
import json, os

ITEMS = [
    # A: Eigenschaften
    ("A", "Wer hat hier den besten Musikgeschmack, auch wenn es sonst niemand zugibt?", "Who here has the best taste in music, even if nobody admits it?"),
    ("A", "Wer würde sich in jedem Escape Room als Anführerin oder Anführer aufspielen?", "Who would boss everyone around in an escape room?"),
    ("A", "Wer ist die Person, die man nachts um drei anruft, wenn es brennt?", "Who's the person you call at 3 am when there's an emergency?"),
    ("A", "Wer erzählt die besten Geschichten, die zur Hälfte erfunden sind?", "Who tells the best stories that are half made up?"),
    ("A", "Wer kann am schlechtesten ein Geheimnis für sich behalten?", "Who's worst at keeping a secret?"),
    ("A", "Wer ist heimlich der größte Romantiker der Runde?", "Who's secretly the biggest romantic in the group?"),
    ("A", "Wer gewinnt jede Diskussion, sogar mit Unrecht?", "Who wins every argument, even when they're wrong?"),
    ("A", "Wer ist am wahrscheinlichsten mit dem Personal aller Bars der Stadt per Du?", "Who's most likely on first-name terms with every bartender in town?"),
    ("A", "Wer sieht immer aus, als käme die Person gerade aus dem Urlaub?", "Who always looks like they just got back from holiday?"),
    ("A", "Wer ist der heimliche Organisator dieser Freundschaft?", "Who's the secret organiser of this friendship?"),
    ("A", "Wer lacht am lautesten über die eigenen Witze?", "Who laughs loudest at their own jokes?"),
    ("A", "Wer ist am schwersten zu überraschen?", "Who's hardest to surprise?"),
    ("A", "Wer wird mit dem Alter immer lustiger?", "Who keeps getting funnier with age?"),
    ("A", "Wer hat die stärksten Meinungen über völlig unwichtige Dinge?", "Who has the strongest opinions about completely unimportant things?"),
    ("A", "Wer ist bei einem Umzug unersetzlich?", "Who's irreplaceable when you're moving house?"),
    ("A", "Mit wem verreist man am besten?", "Who's the best person to travel with?"),
    ("A", "Mit wem verreist man am schlechtesten, nimmt die Person aber trotzdem mit?", "Who's the worst travel companion, but you'd still bring them?"),
    ("A", "Wer hat das beste Pokerface?", "Who has the best poker face?"),
    ("A", "Wer hat das schlechteste Pokerface?", "Who has the worst poker face?"),
    ("A", "Wer wird auf einer Hochzeit garantiert als Letztes tanzen?", "Who'll definitely be the last one dancing at a wedding?"),
    ("A", "Wer gibt die besten Ratschläge und befolgt selbst keinen davon?", "Who gives the best advice and follows none of it?"),
    ("A", "Wer ist der größte Charmeur am Tisch?", "Who's the biggest charmer at the table?"),
    ("A", "Wer ist am ehrlichsten, auch wenn es wehtut?", "Who's the most honest, even when it hurts?"),
    ("A", "Wer würde als Erstes in einer Quizshow den Joker ziehen?", "Who'd use a lifeline first on a quiz show?"),
    ("A", "Wer ist der Mensch, ohne den diese Runde nur halb so gut wäre?", "Who's the person this group would only be half as good without?"),
    ("A", "Wer schafft es, selbst aus einem Supermarkteinkauf eine Geschichte zu machen?", "Who can turn even a trip to the supermarket into a story?"),
    ("A", "Wer verliert am schlechtesten?", "Who's the sorest loser?"),
    ("A", "Wer gewinnt am schlechtesten?", "Who's the worst winner?"),
    ("A", "Wer hat das beste Gespür für Menschen?", "Who's the best judge of character?"),
    ("A", "Wer ist am wahrscheinlichsten auf einem alten Schulfoto nicht wiederzuerkennen?", "Who'd be hardest to recognise in an old school photo?"),
    ("A", "Wer wäre der beste Bürgermeister dieser Stadt?", "Who'd make the best mayor of this town?"),
    ("A", "Wer ist am entspanntesten, wenn alles schiefgeht?", "Who's calmest when everything goes wrong?"),
    ("A", "Wer redet am meisten mit Tieren?", "Who talks to animals the most?"),
    ("A", "Wer wäre der beste Synchronsprecher für einen Zeichentrickfilm?", "Who'd be the best voice for a cartoon character?"),
    ("A", "Wer ist heimlich am ehrgeizigsten?", "Who's secretly the most ambitious?"),
    ("A", "Wer würde die beste Kneipe der Stadt führen?", "Who'd run the best pub in town?"),
    ("A", "Wer hat die beste Ausrede für alles parat?", "Who always has the best excuse ready?"),
    ("A", "Wer ist am ehesten gleichzeitig der Grund für und die Lösung von jedem Chaos?", "Who's both the cause of and the solution to every mess?"),
    ("A", "Wer ist der beste Zuhörer der Runde?", "Who's the best listener in the group?"),
    ("A", "Wer wäre in einem Krimi der Täter, den niemand verdächtigt?", "Who'd be the culprit in a crime novel that nobody suspects?"),

    # B: Gewohnheiten, Dinge, die man tut
    ("B", "Wer schickt die längsten Sprachnachrichten?", "Who sends the longest voice messages?"),
    ("B", "Wer liest Nachrichten und antwortet dann drei Tage nicht?", "Who reads messages and doesn't reply for three days?"),
    ("B", "Wer hat die meisten ungelesenen Mails?", "Who has the most unread emails?"),
    ("B", "Wer macht von jedem Essen ein Foto?", "Who photographs every meal?"),
    ("B", "Wer sagt am häufigsten „Ich bleib nicht lang“?", "Who says \"I won't stay long\" most often?"),
    ("B", "Wer bestellt im Restaurant immer dasselbe?", "Who always orders the same thing at a restaurant?"),
    ("B", "Wer hat die meisten Tabs im Browser offen?", "Who has the most browser tabs open?"),
    ("B", "Wer kommt immer zu spät, aber mit der besten Begründung?", "Who's always late but with the best excuse?"),
    ("B", "Wer schreibt im Gruppenchat am meisten und liest am wenigsten?", "Who writes the most in the group chat and reads the least?"),
    ("B", "Wer weiß immer, wo es den besten Döner gibt?", "Who always knows where to get the best kebab?"),
    ("B", "Wer hat zu Hause die meisten angefangenen Hobbys herumliegen?", "Who has the most half-started hobbies lying around at home?"),
    ("B", "Wer schaut beim Essen immer auf die Uhr, weil noch was ansteht?", "Who keeps checking the time at dinner because something's next?"),
    ("B", "Wer hat das unordentlichste Handy, mit über tausend Screenshots?", "Who has the messiest phone, with over a thousand screenshots?"),
    ("B", "Wer erzählt dieselbe Geschichte immer wieder, und sie wird jedes Mal besser?", "Who tells the same story over and over, and it gets better every time?"),
    ("B", "Wer packt für ein Wochenende einen Koffer für zwei Wochen?", "Who packs for two weeks when going away for a weekend?"),
    ("B", "Wer hat die beste Playlist für jede Lebenslage?", "Who has the perfect playlist for every situation?"),
    ("B", "Wer bucht Urlaub, ohne vorher jemanden zu fragen?", "Who books holidays without asking anyone first?"),
    ("B", "Wer bringt zu jeder Party etwas Selbstgemachtes mit?", "Who brings something homemade to every party?"),
    ("B", "Wer kennt die Regeln jedes Brettspiels auswendig und erklärt sie zu lang?", "Who knows the rules of every board game and explains them for too long?"),
    ("B", "Wer schläft auf jeder Zugfahrt sofort ein?", "Who falls asleep on every train ride?"),
    ("B", "Wer kauft die meisten Dinge, die danach nie benutzt werden?", "Who buys the most things they never use?"),
    ("B", "Wer macht im Urlaub einen Tagesplan mit Uhrzeiten?", "Who makes a schedule with times for every holiday day?"),
    ("B", "Wer kann sich nie entscheiden, was es zu trinken sein soll?", "Who can never decide what to drink?"),
    ("B", "Wer schafft es, in jeder Stadt jemanden zu kennen?", "Who somehow knows someone in every city?"),
    ("B", "Wer redet beim Film am meisten dazwischen?", "Who talks the most during films?"),
    ("B", "Wer bestellt den Döner, isst ihn aber nie auf?", "Who orders the kebab but never finishes it?"),
    ("B", "Wer verschwindet auf Partys, ohne Tschüss zu sagen?", "Who disappears from parties without saying goodbye?"),
    ("B", "Wer verabschiedet sich auf Partys eine Stunde lang?", "Who spends an hour saying goodbye at parties?"),
    ("B", "Wer liest im Urlaub immer zuerst die Speisekarte vom Hotel?", "Who reads the hotel menu first on every holiday?"),
    ("B", "Wer hat zu Hause mehr Pflanzen als Stühle?", "Who has more plants than chairs at home?"),
    ("B", "Wer wäscht die Wäsche erst, wenn wirklich nichts mehr da ist?", "Who only does laundry when there's truly nothing left?"),
    ("B", "Wer hat immer Kaugummi, Pflaster und ein Ladekabel dabei?", "Who always has gum, plasters and a charger on them?"),
    ("B", "Wer spricht mit dem Navi, als wäre es eine Person?", "Who talks to the satnav like it's a person?"),
    ("B", "Wer schaut Serien in doppelter Geschwindigkeit?", "Who watches shows at double speed?"),
    ("B", "Wer bringt die Gruppe dazu, nach Mitternacht noch woanders hinzugehen?", "Who gets the group to go somewhere else after midnight?"),
    ("B", "Wer hat das am schönsten eingerichtete Zuhause, ohne darüber zu reden?", "Who has the nicest home without ever talking about it?"),
    ("B", "Wer schreibt Einkaufslisten und vergisst sie dann zu Hause?", "Who writes shopping lists and leaves them at home?"),
    ("B", "Wer gibt im Restaurant am meisten Trinkgeld?", "Who tips the most at restaurants?"),
    ("B", "Wer hat noch den Klingelton von 2012?", "Who still has the ringtone from 2012?"),
    ("B", "Wer kennt sich mit Wein am besten aus, oder tut zumindest so?", "Who knows the most about wine, or at least pretends to?"),

    # C: Wer würde am ehesten
    ("C", "Wer würde am ehesten aus Versehen in einer Fernsehshow landen?", "Who'd most likely end up on a TV show by accident?"),
    ("C", "Wer würde am ehesten ein Café eröffnen und es lieben?", "Who'd most likely open a café and love it?"),
    ("C", "Wer würde am ehesten auswandern, ohne es vorher jemandem zu sagen?", "Who'd most likely emigrate without telling anyone first?"),
    ("C", "Wer würde am ehesten bei einem Pub-Quiz alle Sportfragen beantworten?", "Who'd most likely answer every sports question at a pub quiz?"),
    ("C", "Wer würde am ehesten als Erstes heiraten?", "Who'd most likely get married first?"),
    ("C", "Wer würde am ehesten eine Hochzeitsrede halten, die in die Geschichte eingeht?", "Who'd most likely give a legendary wedding speech?"),
    ("C", "Wer würde am ehesten einen Hund adoptieren, ohne es mit der Familie abzusprechen?", "Who'd most likely adopt a dog without checking with anyone?"),
    ("C", "Wer würde am ehesten mit 60 noch auf Festivals gehen?", "Who'd most likely still go to festivals at 60?"),
    ("C", "Wer würde am ehesten in einer Doku über Kneipen vorkommen?", "Who'd most likely appear in a documentary about pubs?"),
    ("C", "Wer würde am ehesten eine Woche in einem Kloster verbringen und es genießen?", "Who'd most likely spend a week in a monastery and enjoy it?"),
    ("C", "Wer würde am ehesten ein Buch schreiben, in dem wir alle vorkommen?", "Who'd most likely write a book with all of us in it?"),
    ("C", "Wer würde am ehesten das Gruppenfoto vergessen und dann beleidigt sein, weil das eigene Gesicht fehlt?", "Who'd most likely forget the group photo and then be upset they're not in it?"),
    ("C", "Wer würde am ehesten in einer Bar spontan mit der Band singen?", "Who'd most likely sing with the band at a bar?"),
    ("C", "Wer würde am ehesten den Job kündigen, um eine Weltreise zu machen?", "Who'd most likely quit their job to travel the world?"),
    ("C", "Wer würde am ehesten bei einer Gartenparty das Grillen an sich reißen?", "Who'd most likely take over the barbecue at a garden party?"),
    ("C", "Wer würde am ehesten auf einer Kreuzfahrt den Kapitän kennenlernen?", "Who'd most likely befriend the captain on a cruise?"),
    ("C", "Wer würde am ehesten einen Weltrekord aufstellen, in etwas Seltsamem?", "Who'd most likely set a world record in something weird?"),
    ("C", "Wer würde am ehesten ein Restaurant zurückgehen lassen, und zwar höflich?", "Who'd most likely send food back at a restaurant, politely?"),
    ("C", "Wer würde am ehesten einen Streit mit dem Navi verlieren?", "Who'd most likely lose an argument with the satnav?"),
    ("C", "Wer würde als Pate oder Patin am ehesten alle Kinder verwöhnen?", "Who'd most likely be the godparent who spoils all the kids?"),
    ("C", "Wer würde am ehesten heute noch eine Nachricht bereuen?", "Who'll most likely regret a message tonight?"),
    ("C", "Wer würde am ehesten eine Zeitreise in die 80er buchen?", "Who'd most likely book a time-travel trip to the 80s?"),
    ("C", "Wer würde am ehesten ein Haus auf dem Land kaufen und Hühner halten?", "Who'd most likely buy a country house and keep chickens?"),
    ("C", "Wer würde am ehesten ein Comeback mit der alten Schulband planen?", "Who'd most likely plan a comeback for their old school band?"),
    ("C", "Wer würde am ehesten aus Versehen zu einem fremden Klassentreffen gehen?", "Who'd most likely end up at the wrong class reunion?"),
    ("C", "Wer würde am ehesten in einer Bar nach dem Rezept des Cocktails fragen und es zu Hause nachmixen?", "Who'd most likely ask for a cocktail recipe and recreate it at home?"),
    ("C", "Wer würde am ehesten im Lotto gewinnen und es eine Woche lang niemandem sagen?", "Who'd most likely win the lottery and keep it quiet for a week?"),
    ("C", "Wer würde am ehesten ein Instrument mit 40 noch richtig gut lernen?", "Who'd most likely really learn an instrument at 40?"),
    ("C", "Wer würde am ehesten eine eigene Kneipe aufmachen und uns allen Freigetränke geben?", "Who'd most likely open a pub and give us all free drinks?"),
    ("C", "Wer würde am ehesten bei einer Stadtführung die Führung übernehmen?", "Who'd most likely take over a guided city tour?"),
    ("C", "Wer würde am ehesten noch heute Abend jemand Neues kennenlernen?", "Who'll most likely meet someone new tonight?"),
    ("C", "Wer würde am ehesten zu einem Kostümabend in voller Montur erscheinen, als Einziger?", "Who'd most likely show up in full costume at a fancy dress night, the only one?"),
    ("C", "Wer würde am ehesten einen Marathon laufen, nur um es einmal gemacht zu haben?", "Who'd most likely run a marathon just to say they did?"),
    ("C", "Wer würde am ehesten in zwanzig Jahren noch diese App spielen?", "Who'd most likely still be playing this app in twenty years?"),
    ("C", "Wer würde am ehesten einen Abend wie heute in einem Fotoalbum festhalten?", "Who'd most likely put a night like tonight in a photo album?"),
]

# Stufen für die Regler vor dem Spiel (Nummer = Position in ITEMS, ab 1). Nicht genannt = 1.
# spice: wie frech oder partylastig (Regler "Stimmung" und "wie wild")
# depth: wie gut man sich kennen muss, um ehrlich zu antworten (Regler "wie gut kennt ihr euch")
SPICE = {
    **{i: 3 for i in (5, 6, 8, 20, 22, 42, 45, 48, 63, 67, 75, 85, 89, 93, 101, 106, 109, 111)},
    **{i: 2 for i in (7, 11, 14, 17, 19, 27, 28, 37, 38, 40, 41, 47, 49, 53, 61, 65, 66, 71, 77, 92, 99, 105, 112)},
}
DEPTH = {
    **{i: 3 for i in (3, 6, 10, 21, 23, 25, 29, 35, 39, 40, 76, 83, 85, 87, 91, 101, 107)},
    **{i: 2 for i in (5, 7, 12, 13, 17, 22, 27, 28, 30, 32, 37, 38, 42, 49, 51, 54, 55, 57, 61, 62, 67, 71, 86, 94, 104, 111)},
}

from more_content import MQ_MORE  # noqa: E402
MORE_START = len(ITEMS)
ITEMS = ITEMS + [(t, de, en) for t, de, en, _s, _d in MQ_MORE]
for _i, (_t, _de, _en, _s, _d) in enumerate(MQ_MORE):
    if _s > 1:
        SPICE[MORE_START + _i + 1] = _s
    if _d > 1:
        DEPTH[MORE_START + _i + 1] = _d


if __name__ == "__main__":
    root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    p = os.path.join(root, "src", "data", "manyQuestionsTexts.js")
    lines = [f"// {len(ITEMS)} Fragen. Erzeugt von scripts/content/many_questions.py, dort bearbeiten.",
             "// question_type: A Eigenschaft, B Gewohnheit, C Wer würde am ehesten. spice/depth: Stufen für die Regler.",
             "export const manyQuestionsSampleTexts = ["]
    for i, (t, de, en) in enumerate(ITEMS):
        lines.append("  " + json.dumps({"question_id": 30000 + i + 1, "question_type": t, "spice": SPICE.get(i + 1, 1), "depth": DEPTH.get(i + 1, 1), "content": de, "content_en": en}, ensure_ascii=False) + ",")
    lines.append("];")
    with open(p, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(lines) + "\n")
    print(len(ITEMS), "Fragen")
