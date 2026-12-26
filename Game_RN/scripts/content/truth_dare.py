# Wahrheit oder Pflicht (Flaschendrehen). Erzeugt src/data/spinTheBottleTruth.js und spinTheBottleDare.js
# Aufruf: python scripts/content/truth_dare.py
# Stufe 1-2: locker, 3: persönlich, 4-5: flirty und ehrlich, aber nicht derb.
import json, os

TRUTH = {
    1: [
        ("Welches Lied singst du im Auto, wenn niemand zuhört?", "Which song do you sing in the car when nobody's listening?"),
        ("Was ist dein absurdestes Talent?", "What's your most absurd talent?"),
        ("Welche Serie hast du öfter gesehen, als du zugeben möchtest?", "Which show have you rewatched more often than you'd admit?"),
        ("Was war dein erster Berufswunsch als Kind?", "What did you want to be when you were little?"),
        ("Welches Essen würdest du nie wieder anrühren, und warum?", "Which food will you never touch again, and why?"),
        ("Welche App öffnest du morgens als Erstes?", "Which app do you open first in the morning?"),
        ("Was ist das Nutzloseste, das du je gekauft hast?", "What's the most useless thing you've ever bought?"),
        ("Welchen Promi hältst du für völlig überschätzt?", "Which celebrity do you think is completely overrated?"),
        ("Was ist deine unpopulärste Meinung über Essen?", "What's your most unpopular food opinion?"),
        ("Wofür gibst du zu viel Geld aus?", "What do you spend too much money on?"),
        ("Welches Wort kannst du nicht ohne Fehler aussprechen?", "Which word can you never pronounce right?"),
        ("Was war dein peinlichster Haarschnitt?", "What was your worst haircut?"),
        ("Was ist das Erste, das du machen würdest, wenn du im Lotto gewinnst?", "What's the first thing you'd do if you won the lottery?"),
        ("Welcher Film hat dich als Kind traumatisiert?", "Which film traumatised you as a kid?"),
        ("Welche Regel aus deiner Kindheit hältst du heute noch ein?", "Which rule from your childhood do you still follow?"),
        ("Was war dein schlechtester Ferienjob?", "What was your worst summer job?"),
        ("Welches Gericht kochst du, wenn du jemanden beeindrucken willst?", "What do you cook when you want to impress someone?"),
        ("Bei welchem Thema könntest du stundenlang reden, obwohl es niemanden interessiert?", "What topic could you talk about for hours though nobody cares?"),
        ("Was ist der seltsamste Ort, an dem du je eingeschlafen bist?", "What's the strangest place you've ever fallen asleep?"),
        ("Welche Bar oder Kneipe würdest du hier allen empfehlen?", "Which bar would you recommend to everyone here?"),
        ("Welches Spiel hast du als Kind am meisten gespielt?", "Which game did you play most as a kid?"),
        ("Was ist dein Lieblingswort auf Deutsch?", "What's your favourite German word?"),
        ("Welchen Trend hast du mitgemacht und bereust ihn heute?", "Which trend did you follow that you now regret?"),
        ("Was ist der beste Rat, den du je von deinen Großeltern bekommen hast?", "What's the best advice your grandparents ever gave you?"),
        ("Was ist dein Lieblingsgeräusch?", "What's your favourite sound?"),
        ("Welcher Gegenstand in deiner Wohnung hat die beste Geschichte?", "Which object in your home has the best story?"),
        ("Wann hast du zuletzt etwas zum ersten Mal gemacht?", "When did you last do something for the first time?"),
        ("Was würdest du deinem 16-jährigen Ich sagen, in einem Satz?", "What would you tell your 16-year-old self, in one sentence?"),
        ("Was war dein bester Kauf des Jahres?", "What was your best purchase this year?"),
        ("Welchen Kinofilm hast du zuletzt abgebrochen?", "Which film did you last walk out of?"),
    ],
    2: [
        ("Was war der peinlichste Moment, als du dich verhört hast?", "What was your most embarrassing mishearing?"),
        ("Welche Ausrede benutzt du am häufigsten?", "Which excuse do you use most often?"),
        ("Was ist die dümmste Verletzung, die du dir je zugezogen hast?", "What's the stupidest injury you've ever had?"),
        ("Welche Nachricht in deinem Handy würdest du lieber niemandem zeigen?", "Which message on your phone would you rather nobody saw?"),
        ("Was hast du zuletzt gegoogelt?", "What did you last google?"),
        ("Wem hier würdest du deinen Wohnungsschlüssel geben, und wem auf keinen Fall?", "Who here would you give your house keys to, and who definitely not?"),
        ("Was war die schlechteste Entscheidung, die du nach Mitternacht getroffen hast?", "What's the worst decision you've made after midnight?"),
        ("Bei welcher Lüge wurdest du zuletzt erwischt?", "What lie were you last caught in?"),
        ("Was ist das Peinlichste in deinem Suchverlauf diese Woche?", "What's the most embarrassing thing in your search history this week?"),
        ("Welches Kompliment hat dir am meisten bedeutet?", "Which compliment meant the most to you?"),
        ("Was war das schlimmste Date, auf dem du je warst?", "What's the worst date you've ever been on?"),
        ("Was ist die verrückteste Sache, die du für eine Wette getan hast?", "What's the craziest thing you've done for a bet?"),
        ("Wen aus deiner Schulzeit würdest du gern wiedersehen?", "Who from school would you like to see again?"),
        ("Welchen Job würdest du für kein Geld der Welt machen?", "Which job would you never do, for any money?"),
        ("Was ist das Kindischste, das du noch immer machst?", "What's the most childish thing you still do?"),
        ("Wann hast du zuletzt geweint, und warum?", "When did you last cry, and why?"),
        ("Was war dein schlimmster Kater, und was war der Auslöser?", "What was your worst hangover, and what caused it?"),
        ("Wer hier würde in einer Zombie-Apokalypse am längsten überleben?", "Who here would survive a zombie apocalypse the longest?"),
        ("Welche Eigenschaft hast du von deinen Eltern, die du lieber nicht hättest?", "Which trait did you get from your parents that you'd rather not have?"),
        ("Was ist der größte Streit, den du je um etwas völlig Unwichtiges hattest?", "What's the biggest fight you've had over something trivial?"),
        ("Welches Geheimnis aus deiner Kindheit kennen deine Eltern bis heute nicht?", "Which childhood secret do your parents still not know?"),
        ("Wofür hast du dich zuletzt so richtig fremdgeschämt?", "What did you last feel second-hand embarrassment for?"),
        ("Was ist die unangenehmste Situation in deiner Nachbarschaft, die du erlebt hast?", "What's the most awkward situation you've had with a neighbour?"),
        ("Welches Profilbild von dir findest du heimlich am besten?", "Which of your profile pictures do you secretly like best?"),
        ("Wer hier schreibt die besten Nachrichten?", "Who here writes the best messages?"),
        ("Was würdest du machen, wenn du einen Tag unsichtbar wärst?", "What would you do if you were invisible for a day?"),
        ("Welchen Rat hast du ignoriert und es bereut?", "Which piece of advice did you ignore and regret?"),
        ("Welche Gewohnheit von dir würde eine neue Mitbewohnerin oder einen neuen Mitbewohner am meisten nerven?", "Which of your habits would annoy a new flatmate the most?"),
        ("Was ist deine größte Angst, die eigentlich albern ist?", "What's your biggest fear that's actually silly?"),
        ("Wann hast du zuletzt so getan, als würdest du jemanden nicht sehen?", "When did you last pretend not to see someone?"),
    ],
    3: [
        ("Was bereust du aus dem letzten Jahr am meisten?", "What do you regret most from the past year?"),
        ("Worauf bist du stolz, ohne dass es jemand weiß?", "What are you proud of that nobody knows about?"),
        ("Welche Freundschaft vermisst du?", "Which friendship do you miss?"),
        ("Was hat dich zuletzt richtig wütend gemacht?", "What last made you really angry?"),
        ("Wovor hast du gerade am meisten Angst im Leben?", "What scares you most in life right now?"),
        ("Welche Entscheidung würdest du rückgängig machen, wenn du könntest?", "Which decision would you undo if you could?"),
        ("Was denken die Leute oft über dich, das nicht stimmt?", "What do people often assume about you that isn't true?"),
        ("Was war der beste Tag deines Lebens bisher?", "What's been the best day of your life so far?"),
        ("Wem schuldest du noch eine Entschuldigung?", "Who do you still owe an apology?"),
        ("Was willst du in fünf Jahren anders machen als heute?", "What do you want to be doing differently in five years?"),
        ("Was ist das Mutigste, das du je getan hast?", "What's the bravest thing you've ever done?"),
        ("Welche Lüge erzählst du dir selbst am häufigsten?", "What lie do you tell yourself most often?"),
        ("Wer hier kennt dich am besten, und woran merkst du das?", "Who here knows you best, and how can you tell?"),
        ("Wann hast du dich zuletzt richtig einsam gefühlt?", "When did you last feel really lonely?"),
        ("Was hast du von deiner letzten Beziehung gelernt?", "What did you learn from your last relationship?"),
        ("Welchen Traum hast du aufgegeben?", "Which dream have you given up on?"),
        ("Was wünschst du dir von dieser Runde, das du nie sagst?", "What do you wish for from this group that you never say?"),
        ("Was hat dich an dir selbst zuletzt überrascht?", "What last surprised you about yourself?"),
        ("Welcher Mensch hat dein Leben am meisten verändert?", "Which person has changed your life the most?"),
        ("Wofür würdest du alles stehen und liegen lassen?", "What would you drop everything for?"),
        ("Welche Kritik an dir war berechtigt, obwohl sie wehgetan hat?", "Which criticism of you was fair, even though it hurt?"),
        ("Was ist etwas, das du dir noch nicht verziehen hast?", "What's something you haven't forgiven yourself for?"),
        ("Wem hier würdest du ein Geheimnis anvertrauen, das sonst niemand kennt?", "Who here would you trust with a secret nobody else knows?"),
        ("Was ist dein größter Fehler im Job gewesen?", "What's the biggest mistake you've made at work?"),
        ("Was macht dich wirklich glücklich, ganz ehrlich?", "What actually makes you happy, honestly?"),
        ("Bei welchem Thema änderst du nie deine Meinung?", "What topic will you never change your mind on?"),
        ("Welche Erinnerung an diese Runde ist dir am liebsten?", "What's your favourite memory with this group?"),
        ("Was hat dich zuletzt an jemandem enttäuscht?", "What last disappointed you about someone?"),
        ("Welche Sache würdest du gern können, traust dich aber nicht anzufangen?", "What would you love to be able to do but are too scared to start?"),
        ("Was ist das Netteste, das jemand Fremdes je für dich getan hat?", "What's the kindest thing a stranger has ever done for you?"),
    ],
    4: [
        ("Wer war dein erster Schwarm, und hat die Person es je erfahren?", "Who was your first crush, and did they ever find out?"),
        ("Was ist dir an einer Person als Erstes wichtig: Humor, Aussehen oder Stimme?", "What matters to you first in a person: humour, looks or voice?"),
        ("Was war dein peinlichster Flirtversuch?", "What was your most embarrassing attempt at flirting?"),
        ("Hattest du schon mal Gefühle für jemanden aus deinem Freundeskreis?", "Have you ever had feelings for someone in your friend group?"),
        ("Was ist ein absolutes No-Go bei einem ersten Date?", "What's an absolute no-go on a first date?"),
        ("Wer hier hätte die besten Chancen bei dir, wenn ihr euch woanders kennengelernt hättet?", "Who here would have the best chance with you if you'd met somewhere else?"),
        ("Was war dein schönstes erstes Date?", "What was your best first date?"),
        ("Welche Eigenschaft findest du unwiderstehlich?", "Which trait do you find irresistible?"),
        ("Wann hast du zuletzt jemanden angeschrieben, bei dem du es besser gelassen hättest?", "When did you last message someone you shouldn't have?"),
        ("Was ist die romantischste Sache, die du je gemacht hast?", "What's the most romantic thing you've ever done?"),
        ("Was ist dein heimlicher Typ, der gar nicht zu deinem offiziellen Typ passt?", "What's your secret type that doesn't match your official one?"),
        ("Hast du schon mal jemanden geküsst, nur weil die Stimmung so war?", "Have you ever kissed someone just because of the mood?"),
        ("Was war der Moment, in dem du dich zuletzt verliebt hast?", "When was the moment you last fell for someone?"),
        ("Welche Dating-App-Geschichte erzählst du am liebsten?", "What's your favourite dating app story?"),
        ("Wem hier würdest du am ehesten ein Date mit jemandem aus deinem Umfeld anvertrauen?", "Who here would you trust to set you up on a date?"),
        ("Was hat dich an einem Date am meisten abgeschreckt?", "What's put you off most on a date?"),
        ("Wie lange hat deine kürzeste Beziehung gedauert, und warum?", "How long did your shortest relationship last, and why?"),
        ("Was würdest du gern öfter hören, von wem auch immer?", "What would you like to hear more often, from whoever?"),
        ("Welcher Ex taucht noch in deinen Gedanken auf?", "Which ex still pops into your head?"),
        ("Wann bist du zuletzt rot geworden, und weswegen?", "When did you last blush, and why?"),
        ("Was ist das Mutigste, das du je für eine Person getan hast, die du mochtest?", "What's the bravest thing you've done for someone you liked?"),
        ("Was macht für dich einen guten Kuss aus?", "What makes a good kiss for you?"),
        ("Was ist die verrückteste Sache, die du je für die Liebe getan hast?", "What's the craziest thing you've done for love?"),
        ("Hast du schon mal jemandem einen Korb gegeben und es später bereut?", "Have you ever turned someone down and regretted it later?"),
        ("Welche Nachricht von jemandem hat dich zuletzt nervös gemacht?", "Which message from someone last made you nervous?"),
    ],
    5: [
        ("Wer in dieser Runde hat die schönsten Augen?", "Who in this group has the most beautiful eyes?"),
        ("Hast du schon einmal von jemandem hier geträumt? Erzähl, so viel du magst.", "Have you ever dreamt about someone here? Tell as much as you like."),
        ("Mit wem hier würdest du am ehesten einen Roadtrip zu zweit machen?", "Who here would you most like to go on a road trip with, just the two of you?"),
        ("Was hast du an jemandem hier schon immer attraktiv gefunden?", "What have you always found attractive about someone here?"),
        ("Wer hier würde am besten küssen, nach deiner Einschätzung?", "Who here do you think would be the best kisser?"),
        ("Welches Kompliment würdest du einer Person hier gern machen, hast dich aber nie getraut?", "What compliment would you like to give someone here but never dared?"),
        ("Was ist die mutigste Nachricht, die du je verschickt hast?", "What's the boldest message you've ever sent?"),
        ("Hast du schon mal mit jemandem hier geflirtet, ohne dass es bemerkt wurde?", "Have you ever flirted with someone here without them noticing?"),
        ("Was war dein wildester Abend, von dem du erzählen kannst?", "What was your wildest night that you can actually talk about?"),
        ("Was ist das Romantischste, das du dir für dich selbst wünschst?", "What's the most romantic thing you wish for yourself?"),
        ("Bei wem hier würdest du nervös werden, wenn du zu einem Date eingeladen wirst?", "Who here would make you nervous if they asked you out?"),
        ("Was war der beste Kuss deines Lebens, und wo war das?", "What was the best kiss of your life, and where?"),
        ("Was würdest du heute Abend noch machen, wenn es keine Konsequenzen gäbe?", "What would you still do tonight if there were no consequences?"),
        ("Welche Person hier würdest du mitnehmen, wenn du spontan für ein Wochenende verreist?", "Who here would you take on a spontaneous weekend away?"),
        ("Was ist dein größtes Geheimnis über dein Liebesleben, das du heute erzählen würdest?", "What's the biggest secret about your love life you'd share tonight?"),
    ],
}

DARE = {
    1: [
        ("Halte eine 30-Sekunden-Rede auf das Getränk vor dir, als wäre es ein Nobelpreisträger.", "Give a 30-second speech honouring the drink in front of you like a Nobel laureate."),
        ("Erklär der Runde in einer Minute das Spiel, das ihr gerade spielt, als wärst du Sportkommentator.", "Explain the game you're playing in one minute, like a sports commentator."),
        ("Bestell die nächste Runde und mach der Bedienung dabei ein ehrliches Kompliment.", "Order the next round with a genuine compliment for the bartender."),
        ("Erzähl einen Witz. Lacht niemand, trinkst du einen Schluck.", "Tell a joke. If nobody laughs, take a sip."),
        ("Fang drei Minuten lang jede Aussage mit „Laut einer Studie …“ an.", "For three minutes, start every statement with \"According to a study …\"."),
        ("Lass die Runde einen Gegenstand auf dem Tisch auswählen. Verkauf ihn in 30 Sekunden.", "Let the group pick an object on the table. Sell it to them in 30 seconds."),
        ("Sprich bis zur nächsten Runde wie ein Nachrichtensprecher.", "Speak like a news anchor until your next turn."),
        ("Nenn in 20 Sekunden zehn Biersorten.", "Name ten types of beer in 20 seconds."),
        ("Sag das Alphabet rückwärts, so weit du kommst. Ab dem ersten Fehler trinkst du.", "Say the alphabet backwards as far as you can. First mistake, you drink."),
        ("Sing den Refrain des letzten Lieds, das du gehört hast.", "Sing the chorus of the last song you listened to."),
        ("Zeig der Runde dein letztes Foto in der Galerie, ohne Kommentar.", "Show the group the last photo in your camera roll, without comment."),
        ("Erzähl eine wahre Geschichte und eine erfundene. Die Runde rät, welche stimmt.", "Tell one true story and one made-up one. The group guesses which is real."),
        ("Mach eine Minute lang Werbung für deinen Wohnort, als wäre er das schönste Urlaubsziel der Welt.", "Spend one minute advertising your town like it's the world's best holiday spot."),
        ("Imitier eine Person aus der Runde. Die anderen raten, wer es ist.", "Impersonate someone in the group. The others guess who."),
        ("Lies die letzte Nachricht vor, die du bekommen hast, wenn sie harmlos ist. Sonst die vorletzte.", "Read out the last message you got if it's harmless. Otherwise the one before."),
        ("Bring die Runde in 30 Sekunden zum Lachen, ohne zu sprechen.", "Make the group laugh in 30 seconds without speaking."),
        ("Erfinde einen Trinkspruch für diesen Abend und bring ihn aus.", "Make up a toast for tonight and give it."),
        ("Erzähl die Handlung deines Lieblingsfilms in fünf Sätzen. Die Runde muss ihn erraten.", "Tell the plot of your favourite film in five sentences. The group has to guess it."),
        ("Nenn alle Personen hier mit ihrem vollständigen Namen. Für jeden Fehler ein Schluck.", "Name everyone here by their full name. One sip per mistake."),
        ("Mach zehn Kniebeugen und erklär dabei, warum Sport wichtig ist.", "Do ten squats while explaining why exercise matters."),
        ("Bau aus Bierdeckeln, Servietten oder was gerade da ist einen Turm, so hoch wie möglich, in einer Minute.", "Build the tallest tower you can in one minute from coasters, napkins or whatever's around."),
        ("Erzähl eine Minute lang über ein Thema, das die Runde dir nennt, ohne „äh“ zu sagen.", "Talk for one minute on a topic the group picks, without saying \"um\"."),
        ("Schreib einen Vierzeiler über die Person links von dir und trag ihn vor.", "Write a four-line poem about the person on your left and perform it."),
        ("Nenn fünf Länder, die mit demselben Buchstaben anfangen, den die Runde dir gibt.", "Name five countries starting with a letter the group picks."),
        ("Summ ein Lied. Die Runde hat fünf Töne Zeit, es zu erraten.", "Hum a song. The group gets five notes to guess it."),
    ],
    2: [
        ("Lass die Person rechts von dir eine Nachricht an deinen Gruppenchat formulieren. Du schickst sie ab.", "Let the person to your right write a message to one of your group chats. You send it."),
        ("Ruf jemanden an und sing ihm „Happy Birthday“, egal wann er Geburtstag hat.", "Call someone and sing them happy birthday, whenever their birthday is."),
        ("Lass die Runde dein nächstes Getränk aussuchen.", "Let the group choose your next drink."),
        ("Frag am Nebentisch, was dort gerade das Gesprächsthema ist.", "Ask the next table what they're talking about."),
        ("Mach ein Selfie mit dem Barpersonal oder der Bedienung, wenn sie einverstanden sind.", "Take a selfie with the bar staff, if they're happy to."),
        ("Zeig der Runde deine Bildschirmzeit von letzter Woche.", "Show the group your screen time from last week."),
        ("Lass jemanden aus der Runde dein Hintergrundbild für den Rest des Abends aussuchen.", "Let someone in the group choose your phone wallpaper for the rest of the night."),
        ("Erzähl die peinlichste Geschichte, die du über dich selbst kennst, in einer Minute.", "Tell the most embarrassing story you know about yourself in one minute."),
        ("Tausch für die nächsten drei Runden das Getränk mit der Person gegenüber.", "Swap drinks with the person opposite for the next three rounds."),
        ("Schreib deiner Mutter oder deinem Vater, dass du sie lieb hast. Ohne Erklärung.", "Text your mum or dad that you love them. No explanation."),
        ("Mach ein Kompliment an jede Person in der Runde, jedes anders.", "Give every person in the group a different compliment."),
        ("Sprich bis zur nächsten Runde nur in Fragen.", "Only speak in questions until your next turn."),
        ("Lass die Runde dir einen Spitznamen geben, der bis zum Ende des Abends gilt.", "Let the group give you a nickname that sticks for the rest of the night."),
        ("Erfinde mit der Person links von dir in einer Minute einen Bandnamen und das erste Lied. Singt den Refrain.", "With the person on your left, invent a band name and first song in one minute. Sing the chorus."),
        ("Erklär einem Gegenstand auf dem Tisch, warum ihr euch trennen müsst.", "Break up with an object on the table. Explain why."),
        ("Halte bis zu deiner nächsten Runde dein Getränk nur mit der schwächeren Hand.", "Hold your drink only with your weaker hand until your next turn."),
        ("Lies die letzten drei Emojis vor, die du verwendet hast, und erklär sie.", "Read out the last three emojis you used and explain them."),
        ("Mach eine Sprachnachricht an eine Person deiner Wahl, in der du nur über das Wetter sprichst, sehr dramatisch.", "Send someone a voice message about the weather, very dramatically."),
        ("Lass die Runde drei Wörter bestimmen, die du in den nächsten zehn Minuten unauffällig einbauen musst.", "Let the group choose three words you have to slip into conversation in the next ten minutes."),
        ("Mach mit der Person gegenüber eine Minute Daumenringen. Wer verliert, trinkt.", "Thumb-wrestle the person opposite for one minute. Loser drinks."),
        ("Gib der Runde eine Führung durch dein Handy: die drei seltsamsten Apps.", "Give the group a tour of your three strangest apps."),
        ("Erzähl, was du heute gegessen hast, als wärst du Restaurantkritiker.", "Describe what you ate today like a restaurant critic."),
        ("Bestell an der Bar ein Getränk in einem erfundenen Akzent und bleib dabei, bis du bezahlt hast.", "Order a drink at the bar in a made-up accent and keep it up until you've paid."),
        ("Lass die Person links von dir eine Frage an dich stellen, die du ehrlich beantworten musst.", "The person on your left asks you one question you have to answer honestly."),
        ("Mach 30 Sekunden lang eine Tanzbewegung, die die Runde dir vorgibt.", "Do a dance move the group picks for 30 seconds."),
    ],
    3: [
        ("Zeig der Runde die letzte Suchanfrage in deinem Browser.", "Show the group your last browser search."),
        ("Lass jemanden aus der Runde 30 Sekunden durch deine Fotos scrollen, du darfst einen Ordner sperren.", "Let someone scroll through your photos for 30 seconds. You can lock one album."),
        ("Ruf eine Person an, mit der du länger nicht gesprochen hast, und frag, wie es ihr geht.", "Call someone you haven't spoken to in a while and ask how they're doing."),
        ("Erzähl der Runde, was du an jeder einzelnen Person hier schätzt.", "Tell everyone here one thing you appreciate about them."),
        ("Lass die Runde einen Post für deine Story formulieren. Du stellst ihn für eine Stunde online.", "Let the group write a story post for you. It stays up for an hour."),
        ("Schreib deinem letzten Chat-Kontakt „Ich hab über unser Gespräch nachgedacht. Du hattest recht.“", "Text your most recent chat \"I've been thinking about our conversation. You were right.\""),
        ("Lass dir von der Runde eine Frisur machen, die du bis zur nächsten Runde trägst.", "Let the group style your hair. Keep it until your next turn."),
        ("Erzähl die Geschichte deines letzten Dates, mit allen Details, die du verraten magst.", "Tell the story of your last date, with as many details as you're willing to share."),
        ("Lass die Person rechts von dir eine Nachricht aus deinem Handy an einen Kontakt ihrer Wahl schicken, sie darf nichts Gemeines schreiben.", "Let the person on your right send a message from your phone to a contact of their choice. Nothing mean."),
        ("Bitte eine fremde Person in der Bar um einen ehrlichen Rat für dein Leben.", "Ask a stranger in the bar for honest life advice."),
        ("Erzähl, welchen Menschen hier du zuerst kennengelernt hast und was dein erster Eindruck war.", "Tell who here you met first and what your first impression was."),
        ("Zeig der Runde den letzten Screenshot auf deinem Handy und erklär ihn.", "Show the group your last screenshot and explain it."),
        ("Lass die Runde dich drei Dinge fragen. Eins davon darfst du ablehnen.", "Let the group ask you three things. You can refuse one."),
        ("Halte eine Lobrede auf die Person, die dir gegenübersitzt, eine Minute lang, ganz ernst.", "Give a one-minute, completely serious tribute to the person opposite you."),
        ("Lies die erste Nachricht vor, die du mit einer Person hier je geschrieben hast.", "Read out the first message you ever sent to someone here."),
        ("Tausch mit der Person links von dir für eine Runde die Jacke oder einen Schal.", "Swap your jacket or scarf with the person on your left for a round."),
        ("Erzähl, welche Entscheidung du gerade vor dir herschiebst. Die Runde gibt dir einen Rat.", "Share a decision you're putting off. The group gives you advice."),
        ("Lass die Runde ein Lied auswählen, das du laut mitsingst, ganz egal wo ihr seid.", "Let the group pick a song you sing along to out loud, wherever you are."),
        ("Erzähl die Geschichte hinter deiner ältesten Narbe oder deinem ältesten Foto im Handy.", "Tell the story behind your oldest scar or the oldest photo on your phone."),
        ("Lass die Runde einen deiner Kontakte auswählen. Schreib ihm ein ehrliches Kompliment.", "Let the group pick one of your contacts. Send them a sincere compliment."),
    ],
    4: [
        ("Erzähl der Person deiner Wahl, was dir an ihr bei eurem ersten Treffen aufgefallen ist.", "Tell someone of your choice what you noticed about them when you first met."),
        ("Zeig der Runde das Profil, mit dem du zuletzt auf einer Dating-App geschrieben hast, oder trink drei Schlucke.", "Show the group the last profile you chatted with on a dating app, or take three sips."),
        ("Schau einer Person deiner Wahl 30 Sekunden in die Augen, ohne zu lachen.", "Look into someone's eyes for 30 seconds without laughing."),
        ("Lies deine letzte Nachricht an deinen Schwarm oder deine Beziehung vor, oder trink drei Schlucke.", "Read your last message to your crush or partner, or take three sips."),
        ("Sag der Person links von dir, welche Eigenschaft an ihr du anziehend findest.", "Tell the person on your left which of their traits you find attractive."),
        ("Beschreib dein perfektes Date so detailliert, dass die Runde es nachplanen könnte.", "Describe your perfect date in enough detail for the group to plan it."),
        ("Lass die Runde entscheiden, wem du ein ehrliches Kompliment über das Aussehen machst.", "Let the group decide who gets an honest compliment on their looks from you."),
        ("Mach der Person gegenüber einen Heiratsantrag, so ernst du kannst. Sie darf ablehnen.", "Propose to the person opposite as seriously as you can. They may say no."),
        ("Erzähl die Geschichte deines ersten Kusses.", "Tell the story of your first kiss."),
        ("Lass eine Person deiner Wahl dein Getränk für dich auswählen und bestellen, ohne dass du widersprechen darfst.", "Let someone of your choice order your next drink. No objections."),
        ("Flüster der Person rechts von dir ein Geheimnis. Sie entscheidet, ob es gut genug war.", "Whisper a secret to the person on your right. They decide if it was good enough."),
        ("Schreib einem Ex „Hoffe, dir geht es gut“ oder trink vier Schlucke.", "Text an ex \"Hope you're doing well\" or take four sips."),
        ("Nenn die drei Leute, mit denen du hier am liebsten einen Abend allein verbringen würdest, in Reihenfolge.", "Name the three people here you'd most like to spend an evening alone with, in order."),
        ("Lass jemanden aus der Runde dir eine Frage über dein Liebesleben stellen. Antworte ehrlich.", "Let someone ask you a question about your love life. Answer honestly."),
        ("Tanze eine Minute langsam mit einer Person deiner Wahl, wenn sie mag.", "Slow dance with someone of your choice for a minute, if they want to."),
    ],
    5: [
        ("Gib einer Person deiner Wahl einen Kuss auf die Wange, wenn sie einverstanden ist.", "Kiss someone of your choice on the cheek, if they're okay with it."),
        ("Sag einer Person hier, was du schon lange über sie sagen wolltest.", "Tell someone here something you've long wanted to say to them."),
        ("Lass die Runde entscheiden, mit wem du ein Selfie machst, Wange an Wange.", "Let the group decide who you take a cheek-to-cheek selfie with."),
        ("Erzähl die beste Geschichte aus deinem Liebesleben, die du je erzählt hast.", "Tell the best story from your love life you've ever told."),
        ("Halte für eine Minute die Hand einer Person deiner Wahl und erzähl ihr dabei, was du an ihr magst.", "Hold someone's hand for a minute and tell them what you like about them."),
        ("Ruf deinen Schwarm an und frag nach einem Treffen, oder trink fünf Schlucke.", "Call your crush and ask to meet, or take five sips."),
        ("Lass eine Person deiner Wahl dir eine Nachricht diktieren, die du an jemanden schickst, den sie aussucht.", "Let someone dictate a message you send to a person they pick."),
        ("Setz dich für die nächste Runde auf den Schoß einer Person deiner Wahl, wenn sie mag.", "Sit on someone's lap for the next round, if they're happy with it."),
        ("Lass die Runde einen Flirtspruch aussuchen. Probier ihn an jemandem aus der Runde aus.", "Let the group pick a pick-up line. Try it on someone in the group."),
        ("Erzähl der Runde, wer hier dich am meisten überrascht hat, seit ihr euch kennt.", "Tell the group who here has surprised you most since you met."),
    ],
}


from more_content import TRUTH_MORE, DARE_MORE  # noqa: E402

# Neue Karten bekommen eigene Nummern ab base + 500, damit die alten Nummern gleich bleiben
# (das Gerät merkt sich gespielte Karten über die Nummer).
EXTRA_OFFSET = 500


def write(name, var, data, base, header, extra=None):
    root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    p = os.path.join(root, "src", "data", name)
    lines = [header, f"export const {var} = ["]
    qid = base
    for level in sorted(data):
        lines.append(f"  // --- Stufe {level} ---")
        for de, en in data[level]:
            qid += 1
            lines.append("  " + json.dumps({"question_id": qid, "content": de, "content_en": en, "intensity": level}, ensure_ascii=False) + ",")
    n = qid - base
    xid = base + EXTRA_OFFSET
    for level in sorted(extra or {}):
        lines.append(f"  // --- Stufe {level}, ergänzt am 26.12.2026 ---")
        for de, en in extra[level]:
            xid += 1
            n += 1
            lines.append("  " + json.dumps({"question_id": xid, "content": de, "content_en": en, "intensity": level}, ensure_ascii=False) + ",")
    lines.append("];")
    with open(p, "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(lines) + "\n")
    return n


HEADER = """// {what} für Flaschendrehen. Erzeugt von scripts/content/truth_dare.py, dort bearbeiten.
// intensity 1-5: 1-2 locker, 3 persönlich, 4-5 flirty und ehrlich, aber nicht derb.
// Der Regler im Spiel bestimmt, bis zu welcher Stufe Karten kommen."""

if __name__ == "__main__":
    a = write("spinTheBottleTruth.js", "spinTheBottleTruthTexts", TRUTH, 20000, HEADER.format(what="Wahrheitsfragen"), TRUTH_MORE)
    b = write("spinTheBottleDare.js", "spinTheBottleDareTexts", DARE, 21000, HEADER.format(what="Pflichtaufgaben"), DARE_MORE)
    print(a, "Wahrheit,", b, "Pflicht")
