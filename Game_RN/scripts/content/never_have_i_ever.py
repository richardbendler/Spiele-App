# Ich hab noch nie … Quelle für src/data/picoloTexts/datasets/never-have-i-ever.json
# Aufruf: python scripts/content/never_have_i_ever.py
# Jede Zeile: (deutsch, englisch, Trinklevel 1-10, Vertrautheit 0-10)
import json, os

ITEMS = [
    # Leicht, Alltag
    ("Ich hab noch nie eine Serie nur wegen des Vorspanns angefangen.", "Never have I ever started a show just because of its opening credits.", 2, 1),
    ("Ich hab noch nie ein Geschenk weiterverschenkt.", "Never have I ever regifted a present.", 2, 1),
    ("Ich hab noch nie so getan, als würde ich telefonieren, um niemanden grüßen zu müssen.", "Never have I ever faked a phone call to avoid saying hello to someone.", 2, 1),
    ("Ich hab noch nie eine Sprachnachricht dreimal neu aufgenommen.", "Never have I ever re-recorded a voice message three times.", 2, 1),
    ("Ich hab noch nie einen Film im Kino verschlafen.", "Never have I ever slept through a film at the cinema.", 2, 1),
    ("Ich hab noch nie einen Kuchen gekauft und behauptet, ich hätte ihn selbst gebacken.", "Never have I ever bought a cake and claimed I baked it.", 2, 1),
    ("Ich hab noch nie in einem Videocall die Kamera aus gemacht, um nebenbei zu essen.", "Never have I ever turned my camera off in a video call to eat.", 2, 1),
    ("Ich hab noch nie jemanden gegoogelt, bevor ich ihn getroffen habe.", "Never have I ever googled someone before meeting them.", 2, 2),
    ("Ich hab noch nie mein eigenes Geburtstagsgeschenk ausgesucht und mich trotzdem überrascht gestellt.", "Never have I ever picked my own birthday present and still acted surprised.", 2, 1),
    ("Ich hab noch nie einen Zug verpasst, weil ich noch einen Kaffee wollte.", "Never have I ever missed a train because I wanted one more coffee.", 2, 1),
    ("Ich hab noch nie in der Arbeit so getan, als wäre mein Internet weg.", "Never have I ever pretended my internet was down at work.", 2, 1),
    ("Ich hab noch nie eine Pflanze sterben lassen und sie heimlich ersetzt.", "Never have I ever let a plant die and secretly replaced it.", 2, 1),
    ("Ich hab noch nie ein Buch nur wegen des Covers gekauft.", "Never have I ever bought a book just for its cover.", 2, 1),
    ("Ich hab noch nie einen Kurs gebucht und bin nach dem zweiten Termin nie wieder hingegangen.", "Never have I ever signed up for a course and quit after the second session.", 2, 1),
    ("Ich hab noch nie eine Bewertung im Internet geschrieben, nur um mich aufzuregen.", "Never have I ever written an online review just to vent.", 2, 1),
    ("Ich hab noch nie mehr als drei Stunden im Möbelhaus verbracht.", "Never have I ever spent more than three hours in a furniture store.", 2, 1),
    ("Ich hab noch nie mitten in der Nacht etwas online bestellt, das ich nicht brauchte.", "Never have I ever ordered something I didn't need in the middle of the night.", 2, 1),
    ("Ich hab noch nie eine Wette verloren und mich vor dem Einsatz gedrückt.", "Never have I ever lost a bet and dodged paying up.", 2, 1),
    ("Ich hab noch nie beim Brettspiel absichtlich verloren, damit endlich Schluss ist.", "Never have I ever lost a board game on purpose just to end it.", 2, 1),
    ("Ich hab noch nie eine Mail mit „wie besprochen“ angefangen, obwohl nie etwas besprochen wurde.", "Never have I ever started an email with \"as discussed\" when nothing was discussed.", 2, 1),
    ("Ich hab noch nie die Bedienungsanleitung erst gelesen, nachdem alles kaputt war.", "Never have I ever read the manual only after breaking the thing.", 2, 1),
    ("Ich hab noch nie ein Paket für die Nachbarschaft angenommen und es tagelang vergessen.", "Never have I ever taken in a parcel for a neighbour and forgotten it for days.", 2, 1),
    ("Ich hab noch nie ein Gericht auf der Speisekarte bestellt, weil ich es nicht aussprechen konnte und auf etwas anderes gezeigt habe.", "Never have I ever pointed at a different dish because I couldn't pronounce the one I wanted.", 2, 1),
    ("Ich hab noch nie einen Spoiler verraten und es bereut.", "Never have I ever given away a spoiler and regretted it.", 2, 1),
    ("Ich hab noch nie mitten im Gespräch vergessen, wie mein Gegenüber heißt.", "Never have I ever forgotten someone's name mid-conversation.", 2, 1),
    ("Ich hab noch nie eine Ausrede erfunden, um früher von einer Party zu gehen.", "Never have I ever made up an excuse to leave a party early.", 2, 1),
    ("Ich hab noch nie in einem Restaurant gesagt, dass alles super war, obwohl es nicht so war.", "Never have I ever told a waiter everything was great when it wasn't.", 2, 1),
    ("Ich hab noch nie jemandem zum falschen Geburtstag gratuliert.", "Never have I ever wished someone happy birthday on the wrong day.", 2, 1),
    ("Ich hab noch nie meine eigene Stimme in einer Sprachnachricht gehasst.", "Never have I ever hated my own voice in a voice message.", 2, 1),
    ("Ich hab noch nie einen Streit über ein Wort gewonnen, indem ich im Duden nachgeschaut habe.", "Never have I ever won an argument by looking a word up in the dictionary.", 2, 1),
    ("Ich hab noch nie einen Gruppenchat stummgeschaltet und es nie wieder rückgängig gemacht.", "Never have I ever muted a group chat and never unmuted it.", 2, 1),
    ("Ich hab noch nie eine App gelöscht und am nächsten Tag wieder installiert.", "Never have I ever deleted an app and reinstalled it the next day.", 2, 1),
    ("Ich hab noch nie in der Bahn eine Station zu weit geschlafen.", "Never have I ever slept past my stop on the train.", 2, 1),
    ("Ich hab noch nie meinen Hausschlüssel vergessen und den Schlüsseldienst gerufen.", "Never have I ever locked myself out and had to call a locksmith.", 2, 1),
    ("Ich hab noch nie ein Rezept improvisiert, das besser war als das Original.", "Never have I ever improvised a recipe that beat the original.", 2, 1),
    ("Ich hab noch nie einen ganzen Tag im Schlafanzug verbracht und es für produktiv gehalten.", "Never have I ever spent a whole day in pyjamas and called it productive.", 2, 1),
    ("Ich hab noch nie aus Versehen die Kamera beim Videocall angelassen.", "Never have I ever accidentally left my camera on in a video call.", 2, 1),
    ("Ich hab noch nie einer fremden Person zugewinkt, weil ich sie für jemand Bekanntes gehalten habe.", "Never have I ever waved at a stranger thinking they were someone I knew.", 2, 1),
    ("Ich hab noch nie eine Nachricht an die falsche Person geschickt.", "Never have I ever sent a message to the wrong person.", 2, 1),
    ("Ich hab noch nie in einer fremden Stadt ein Lokal nur nach dem Namen ausgesucht.", "Never have I ever picked a restaurant abroad just for its name.", 2, 1),

    # Ausgehen, Bar, Abend
    ("Ich hab noch nie eine Bar betreten und sie sofort wieder verlassen.", "Never have I ever walked into a bar and walked straight back out.", 3, 1),
    ("Ich hab noch nie meine Jacke in einer Bar vergessen.", "Never have I ever left my jacket at a bar.", 3, 1),
    ("Ich hab noch nie am nächsten Morgen ein Foto gesehen, an das ich mich nicht erinnern konnte.", "Never have I ever seen a photo the next morning that I didn't remember.", 4, 2),
    ("Ich hab noch nie um 3 Uhr nachts einen Döner bestellt und ihn nicht aufgegessen.", "Never have I ever ordered a kebab at 3 am and not finished it.", 3, 1),
    ("Ich hab noch nie auf einer Party die Musik übernommen, ohne gefragt zu werden.", "Never have I ever taken over the music at a party without asking.", 3, 1),
    ("Ich hab noch nie beim Karaoke einen Song ausgesucht, dessen Text ich nicht kannte.", "Never have I ever picked a karaoke song I didn't know the words to.", 3, 1),
    ("Ich hab noch nie mit jemandem hinter der Theke über mein Liebesleben geredet.", "Never have I ever talked to a bartender about my love life.", 3, 2),
    ("Ich hab noch nie „nur auf ein Getränk“ gesagt und es tatsächlich bei einem belassen.", "Never have I ever said \"just one drink\" and actually stuck to one.", 3, 1),
    ("Ich hab noch nie eine Runde für Leute ausgegeben, die ich gerade erst kennengelernt habe.", "Never have I ever bought a round for people I'd only just met.", 3, 1),
    ("Ich hab noch nie auf dem Heimweg eine wildfremde Person zu meiner neuen besten Bekanntschaft erklärt.", "Never have I ever declared a total stranger my best friend on the way home.", 4, 1),
    ("Ich hab noch nie in einer Bar eine Geschichte erzählt, die nicht ganz stimmte.", "Never have I ever told a story at a bar that wasn't quite true.", 3, 2),
    ("Ich hab noch nie einen Kater mit einem Konterbier behandelt.", "Never have I ever treated a hangover with another beer.", 4, 1),
    ("Ich hab noch nie den Sonnenaufgang gesehen, weil ich noch gar nicht im Bett war.", "Never have I ever seen the sunrise because I hadn't gone to bed yet.", 4, 1),
    ("Ich hab noch nie in einer Bar jemandem einen falschen Namen genannt.", "Never have I ever given someone a fake name at a bar.", 3, 2),
    ("Ich hab noch nie getanzt, obwohl niemand sonst getanzt hat.", "Never have I ever danced when nobody else was dancing.", 3, 1),
    ("Ich hab noch nie beim Pub-Quiz geschummelt.", "Never have I ever cheated at a pub quiz.", 3, 1),
    ("Ich hab noch nie den letzten Zug verpasst und bin zu Fuß nach Hause gelaufen.", "Never have I ever missed the last train and walked home.", 3, 1),
    ("Ich hab noch nie in einer Bar mein Handy verloren.", "Never have I ever lost my phone at a bar.", 3, 1),
    ("Ich hab noch nie mitten in der Nacht eine Nachricht geschrieben, die ich am Morgen gelöscht habe.", "Never have I ever sent a late-night message I deleted in the morning.", 4, 3),
    ("Ich hab noch nie einen Abend mit völlig Fremden verbracht und war danach mit ihnen befreundet.", "Never have I ever spent a night out with strangers and become friends with them.", 3, 1),

    # Arbeit, Erwachsenenleben
    ("Ich hab noch nie in einem Bewerbungsgespräch eine Stärke erfunden.", "Never have I ever made up a strength in a job interview.", 2, 2),
    ("Ich hab noch nie eine Mail an den ganzen Verteiler geschickt, die nur für eine Person gedacht war.", "Never have I ever hit reply-all on an email meant for one person.", 2, 1),
    ("Ich hab noch nie mit offenen Augen in einem Meeting geschlafen.", "Never have I ever slept in a meeting with my eyes open.", 2, 1),
    ("Ich hab noch nie gekündigt, ohne einen neuen Job zu haben.", "Never have I ever quit a job without another one lined up.", 2, 2),
    ("Ich hab noch nie meinen Lebenslauf etwas aufgehübscht.", "Never have I ever polished up my CV a bit too much.", 2, 2),
    ("Ich hab noch nie meinem Chef oder meiner Chefin nach Feierabend geschrieben und es sofort bereut.", "Never have I ever texted my boss after hours and instantly regretted it.", 2, 2),
    ("Ich hab noch nie einen Krankheitstag genommen, obwohl ich gesund war.", "Never have I ever called in sick when I wasn't.", 2, 2),
    ("Ich hab noch nie auf der Weihnachtsfeier etwas gesagt, das am Montag Thema war.", "Never have I ever said something at the office party that was still a topic on Monday.", 3, 2),
    ("Ich hab noch nie eine Frist verpasst und behauptet, die Mail sei nicht angekommen.", "Never have I ever missed a deadline and blamed it on an email that \"never arrived\".", 2, 2),
    ("Ich hab noch nie auf der Arbeitstoilette geweint.", "Never have I ever cried at work, in the bathroom.", 2, 4),
    ("Ich hab noch nie meine Steuererklärung zu spät abgegeben.", "Never have I ever filed my taxes late.", 2, 1),
    ("Ich hab noch nie einen Strafzettel nicht bezahlt, bis die Mahnung kam.", "Never have I ever ignored a parking ticket until the reminder came.", 2, 1),
    ("Ich hab noch nie ein Möbelstück aufgebaut und am Ende Schrauben übrig gehabt.", "Never have I ever assembled furniture and had screws left over.", 2, 1),
    ("Ich hab noch nie meine Eltern um Geld gebeten, nachdem ich ausgezogen bin.", "Never have I ever asked my parents for money after moving out.", 2, 3),
    ("Ich hab noch nie meine Wäsche nach Hause zu meinen Eltern gebracht.", "Never have I ever taken my laundry to my parents' place.", 2, 2),
    ("Ich hab noch nie einen Termin verschlafen, der mir wirklich wichtig war.", "Never have I ever slept through an appointment that really mattered.", 2, 2),

    # Reisen
    ("Ich hab noch nie einen Flug verpasst.", "Never have I ever missed a flight.", 2, 1),
    ("Ich hab noch nie im Urlaub so getan, als wäre ich Einheimischer.", "Never have I ever pretended to be a local on holiday.", 2, 1),
    ("Ich hab noch nie einen Urlaub nur wegen des Essens geplant.", "Never have I ever planned a trip purely around the food.", 2, 1),
    ("Ich hab noch nie im Ausland einen Satz gesagt, der etwas völlig anderes bedeutete.", "Never have I ever said something abroad that meant something completely different.", 2, 1),
    ("Ich hab noch nie in einem Hostel-Zimmer mit mehr als zehn Leuten geschlafen.", "Never have I ever slept in a hostel dorm with more than ten people.", 2, 1),
    ("Ich hab noch nie einen Urlaubsflirt gehabt.", "Never have I ever had a holiday fling.", 4, 4),
    ("Ich hab noch nie alleine eine Reise gemacht.", "Never have I ever travelled alone.", 2, 2),
    ("Ich hab noch nie am Flughafen übernachtet.", "Never have I ever spent the night at an airport.", 2, 1),
    ("Ich hab noch nie ein Souvenir gekauft und es zu Hause sofort bereut.", "Never have I ever bought a souvenir and regretted it as soon as I got home.", 2, 1),
    ("Ich hab noch nie auf einer Reise mein Gepäck verloren.", "Never have I ever had my luggage lost on a trip.", 2, 1),

    # Beziehungen, Dating, Freundschaft
    ("Ich hab noch nie jemanden geghostet.", "Never have I ever ghosted someone.", 3, 3),
    ("Ich hab noch nie ein Date mit einem vorgetäuschten Anruf beendet.", "Never have I ever ended a date early with a fake phone call.", 3, 3),
    ("Ich hab noch nie das Profil einer Ex-Beziehung angeschaut, um zu sehen, mit wem die Person jetzt zusammen ist.", "Never have I ever checked an ex's profile to see who they're with now.", 3, 3),
    ("Ich hab noch nie auf einer Dating-App jemanden gematcht, den ich aus dem echten Leben kenne.", "Never have I ever matched with someone I know in real life on a dating app.", 3, 3),
    ("Ich hab noch nie aus Versehen ein uraltes Foto von jemandem geliked.", "Never have I ever accidentally liked someone's ancient photo.", 3, 3),
    ("Ich hab noch nie jemanden geküsst, den ich am selben Abend kennengelernt habe.", "Never have I ever kissed someone I met that same night.", 4, 4),
    ("Ich hab noch nie per Nachricht Schluss gemacht.", "Never have I ever broken up with someone by text.", 3, 4),
    ("Ich hab noch nie eine Beziehung nur wegen des Hundes länger geführt.", "Never have I ever stayed in a relationship longer because of the dog.", 3, 3),
    ("Ich hab noch nie ein Date mit jemandem gehabt, den mir meine Eltern empfohlen haben.", "Never have I ever gone on a date my parents set up.", 3, 3),
    ("Ich hab noch nie einen Liebesbrief auf Papier geschrieben.", "Never have I ever written a love letter on paper.", 2, 4),
    ("Ich hab noch nie die neue Liebe von jemandem aus meinem Freundeskreis nicht leiden können und es verschwiegen.", "Never have I ever disliked a friend's partner and kept quiet about it.", 3, 4),
    ("Ich hab noch nie eine Freundschaft wegen einer Kleinigkeit beendet.", "Never have I ever ended a friendship over something small.", 2, 4),
    ("Ich hab noch nie jemandem meine Gefühle gestanden, der sie nicht erwidert hat.", "Never have I ever confessed feelings to someone who didn't feel the same.", 3, 5),
    ("Ich hab noch nie etwas mit jemandem aus dem Freundeskreis eines Ex angefangen.", "Never have I ever got together with someone from an ex's friend group.", 4, 5),
    ("Ich hab noch nie zwei Dates an einem Tag gehabt.", "Never have I ever had two dates on the same day.", 4, 4),
    ("Ich hab noch nie in einer Fernbeziehung gelebt.", "Never have I ever been in a long-distance relationship.", 2, 3),
    ("Ich hab noch nie mit einem Ex wieder etwas angefangen und es bereut.", "Never have I ever got back with an ex and regretted it.", 4, 5),
    ("Ich hab noch nie heimlich die Nachrichten von jemand anderem gelesen.", "Never have I ever secretly read someone else's messages.", 4, 5),
    ("Ich war noch nie in jemanden aus dieser Runde verknallt.", "Never have I ever had a crush on someone in this group.", 5, 6),
    ("Ich hab noch nie bei einem Date viel zu lange über meinen Ex geredet.", "Never have I ever talked about my ex way too long on a date.", 3, 3),
    ("Ich hab noch nie jemanden mit nach Hause genommen und dann den Namen nicht mehr gewusst.", "Never have I ever brought someone home and then blanked on their name.", 5, 6),
    ("Ich hab noch nie mit jemandem geflirtet, nur um ein Getränk ausgegeben zu bekommen.", "Never have I ever flirted with someone just to get a free drink.", 4, 4),
    ("Ich hab noch nie nach Mitternacht einem Ex geschrieben.", "Never have I ever texted an ex after midnight.", 4, 5),
    ("Ich hab noch nie eine Beziehung geheim gehalten.", "Never have I ever kept a relationship secret.", 4, 5),
    ("Ich hab noch nie jemanden geküsst, um jemand anderen eifersüchtig zu machen.", "Never have I ever kissed someone to make someone else jealous.", 5, 6),
    ("Ich hab noch nie etwas mit einer Arbeitskollegin oder einem Arbeitskollegen gehabt.", "Never have I ever had a fling with a colleague.", 5, 6),
    ("Ich hab noch nie auf einer Hochzeit mit jemandem rumgeknutscht.", "Never have I ever made out with someone at a wedding.", 5, 6),
    ("Ich hab noch nie ein Date gehabt, das am nächsten Morgen beim Frühstück geendet hat.", "Never have I ever had a date that ended at breakfast the next morning.", 6, 7),
    ("Ich hab noch nie eine Freundschaft plus gehabt.", "Never have I ever had a friends-with-benefits arrangement.", 6, 7),
    ("Ich hab noch nie eine eindeutige Nachricht an die falsche Person geschickt.", "Never have I ever sent a flirty message to the wrong person.", 6, 7),
    ("Ich hab noch nie in einer Beziehung behauptet, mein Handy sei leer, um nicht antworten zu müssen.", "Never have I ever claimed my phone was dead to avoid replying to a partner.", 4, 5),
    ("Ich hab noch nie jemanden geküsst, der vergeben war.", "Never have I ever kissed someone who was taken.", 6, 7),
    ("Ich hab noch nie heimlich bei jemandem übernachtet, ohne meiner WG Bescheid zu sagen.", "Never have I ever stayed over somewhere without telling my flatmates.", 5, 6),

    # Ehrlich, persönlich
    ("Ich hab noch nie so getan, als hätte ich ein Buch gelesen, um mitreden zu können.", "Never have I ever pretended to have read a book to join a conversation.", 2, 2),
    ("Ich hab noch nie gelogen, um aus einem Treffen mit dieser Runde rauszukommen.", "Never have I ever lied to get out of hanging out with this group.", 3, 4),
    ("Ich hab noch nie über jemanden aus dieser Runde gelästert.", "Never have I ever gossiped about someone in this group.", 4, 5),
    ("Ich hab noch nie ein Geheimnis weitererzählt, das mir anvertraut wurde.", "Never have I ever passed on a secret someone trusted me with.", 4, 5),
    ("Ich hab noch nie eine wichtige Entscheidung per Münzwurf getroffen.", "Never have I ever made a big decision with a coin toss.", 2, 2),
    ("Ich hab noch nie bei einem Film geweint, den alle anderen lustig fanden.", "Never have I ever cried at a film everyone else found funny.", 2, 3),
    ("Ich hatte noch nie als erwachsener Mensch Angst im Dunkeln.", "Never have I ever been afraid of the dark as an adult.", 2, 4),
    ("Ich hab noch nie heimlich ein Tagebuch geführt.", "Never have I ever secretly kept a diary.", 2, 3),
    ("Ich hab noch nie eine Entschuldigung geschrieben, die ich nie abgeschickt habe.", "Never have I ever written an apology I never sent.", 2, 4),
    ("Ich hab noch nie vor dem Spiegel eine Rede für einen Streit geprobt.", "Never have I ever rehearsed an argument in front of the mirror.", 2, 3),
    ("Ich hab noch nie im Streit recht gehabt und mich trotzdem entschuldigt.", "Never have I ever apologised in a fight even though I was right.", 2, 3),
    ("Ich hab noch nie eine Freundschaft vermisst, die ich selbst beendet habe.", "Never have I ever missed a friendship I ended myself.", 2, 5),
    ("Ich hab noch nie jemanden beneidet, der hier am Tisch sitzt.", "Never have I ever been jealous of someone at this table.", 3, 5),
    ("Ich hab noch nie einen Plan für mein Leben gehabt, den hier niemand kennt.", "Never have I ever had a life plan nobody here knows about.", 2, 5),
    ("Ich hab noch nie jemanden nach Jahren um Verzeihung gebeten.", "Never have I ever asked someone for forgiveness years later.", 2, 5),
    ("Ich hab noch nie einen Rat aus dieser Runde befolgt und es bereut.", "Never have I ever taken advice from this group and regretted it.", 3, 4),
    ("Ich hab noch nie heimlich unvorteilhafte Fotos von mir vom Handy einer anderen Person gelöscht.", "Never have I ever deleted unflattering photos of me from someone else's phone.", 3, 4),
    ("Ich hab noch nie gelogen, wie viele Leute ich schon geküsst habe.", "Never have I ever lied about how many people I've kissed.", 5, 6),
    ("Ich hab noch nie meine Meinung zu etwas Wichtigem komplett geändert, wegen eines einzigen Gesprächs.", "Never have I ever completely changed my mind on something big because of one conversation.", 2, 4),
    ("Ich hab noch nie einen Menschen vermisst, den ich nur einen Abend lang gekannt habe.", "Never have I ever missed someone I only knew for one night.", 3, 5),
]

from more_content import NHIE_MORE  # noqa: E402
ITEMS = ITEMS + NHIE_MORE


def build():
    out = []
    for de, en, drunk, deep in ITEMS:
        out.append({
            "de": de,
            "en": en,
            "drunkLevel": drunk,
            "deepness": deep,
            "drinking": True,
            "manual_approval": 0,
        })
    return {"_meta": {"description": "Ich hab noch nie … Neu geschrieben am 23.12.2026"}, "poolKey": "never-have-i-ever", "items": out}


if __name__ == "__main__":
    root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    p = os.path.join(root, "src", "data", "picoloTexts", "datasets", "never-have-i-ever.json")
    data = build()
    with open(p, "w", encoding="utf-8", newline="\n") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(len(data["items"]), "Karten")
