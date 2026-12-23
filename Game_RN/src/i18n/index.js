import { useCallback, useContext } from 'react';
import { VariablesContext } from '../../VariablesContext';

const translations = {
  de: {
    common: {
      rules: 'Regeln',
      close: 'Schließen',
      remove: 'Entfernen',
      startGame: 'Spiel starten',
      comingSoon: 'Bald verfügbar',
      loading: 'Lädt...',
      players: 'Spieler*innen',
    },
    addPlayer: {
      screenTitle: 'Wer spielt mit?',
      inputTitle: 'Namen eingeben',
      inputSubtitle: 'Bitte gib die Namen aller Mitspielenden ein!',
      placeholder: 'Name eingeben',
      addButton: 'Hinzufügen',
      listHint:
        'Tragt alle ein, die mitspielen. Wer auf „Ohne“ steht, bekommt keine Trinkaufgaben.',
      listHeader: 'Mitspielende',
      emptyList: 'Noch niemand dabei.',
      settingsTitle: 'Eure Runde',
      settingsHint: 'Damit die Karten zu eurer Runde passen. Ihr könnt das jederzeit wieder ändern.',
      sliderCurrent: 'Wie ist die Stimmung gerade?',
      sliderCurrentLabel: 'Gerade:',
      sliderDesired: 'Wie wild soll der Abend werden?',
      sliderDesiredLabel: 'Ziel:',
      sliderFamiliarity: 'Wie gut kennt ihr euch schon?',
      sliderFamiliarityLabel: 'Vibe:',
      startButton: 'Los geht’s',
      clearAll: 'Alle entfernen',
      alertTitle: 'Zu wenig Spieler',
      alertMessage: 'Für dieses Spiel braucht ihr mindestens zwei Personen.',
      limitReached: 'Mehr als 12 Personen gehen nicht.',
    },
    scales: {
      drunkenness: [
        'Ganz entspannt',
        'Gerade angekommen',
        'Langsam warm',
        'Gute Laune',
        'Schon gut drauf',
        'Richtig in Fahrt',
        'Partystimmung',
        'Ausgelassen',
        'Volle Party',
        'Wilder geht es nicht',
      ],
      familiarity: [
        'Gerade kennengelernt',
        'Nur flüchtig bekannt',
        'Schon ein paar Gespräche',
        'Kennen uns ganz gut',
        'Regelmäßig unterwegs',
        'Enge Freund*innen',
        'Sehr vertraut',
        'Beste Freund*innen',
        'Fast Familie',
        'Unzertrennlich',
      ],
    },
    nameContainer: {
      drinks: 'Alkohol',
      noDrinks: 'Ohne',
      remove: 'Entfernen',
    },
    theOne: {
      infoTitle: 'Picology',
      info:
        'Bestimmt eine Moderatorin oder einen Moderator. Diese Person behält das Handy, liest jede Aufgabe vor und tippt auf Weiter. Die Karten passen sich eurer Stimmung an und wie gut ihr euch kennt.',
      noEligiblePrompt:
        'Es gibt aktuell keine Aufgaben, die zu euren Einstellungen passen. Passt die Filter an oder fügt neue Aufgaben hinzu.',
      revealHint: 'Tippe, um die Karte aufzudecken.',
    },
    infoModal: {
      close: 'Schließen',
    },
    startMenu: {
      playButton: 'Spielen',
      disclaimer: 'Achtung: Alkohol ist erst ab 18 Jahren erlaubt. Trink verantwortungsvoll und kenn deine Grenzen.',
    },
    mainMenu: {
      modalTitle: 'Spiel starten',
      comingSoon: 'Bald verfügbar',
      games: {
        theOne: {
          title: 'Picology',
          parameters: 'Trinklevel: ★★★☆☆ (3/5)\\nKennenlernen: ★★★☆☆ (3/5)',
          description:
            'Unser Klassiker: Macht einfach, was auf dem Bildschirm steht. Ein bunter Mix aus Wahrheit oder Pflicht, „Wer würde am ehesten“, Kategorien, Mini-Spielen und Regeln für die Runde, passend zu eurer Stimmung.',
        },
        skala: {
          title: 'Skala',
          parameters: 'Trinklevel: ★★☆☆☆ (2/5)\\nKennenlernen: ★★★☆☆ (3/5)',
          description:
            'Wo würdest du Monopoly auf einer Skala von „entspannt“ bis „stressig“ einordnen? Spielt in Teams gegeneinander und findet euren gemeinsamen Nenner!',
        },
        kingscup: {
          title: 'Kingscup',
          parameters: 'Trinklevel: ★★★★☆ (4/5)\\nKennenlernen: ★★☆☆☆ (2/5)',
          description:
            'Der Kartenklassiker ohne echte Karten. Jede Karte hat ihre eigene Aktion, ihr deckt reihum auf.',
        },
        schöneberg: {
          title: 'Schöneberg',
          parameters: 'Trinklevel: ★★★☆☆ (3/5)\\nKennenlernen: ★☆☆☆☆ (1/5)',
          description:
            'Höher, niedriger oder gleich? Legt Karten an die Reihen an. Ein Fehler leert die Reihe, und du trinkst so viele Schlucke, wie Karten drin lagen.',
        },
        mäxchen: {
          title: 'Mäxchen',
          parameters: 'Trinklevel: ★★★☆☆ (3/5)\\nKennenlernen: ★☆☆☆☆ (1/5)',
          description:
            'Der klassische Würfelbluff. Lest die Regeln im Spiel und legt direkt los.',
        },
        spinTheBottle: {
          title: 'Flaschendrehen',
          parameters: 'Trinklevel: ★★☆☆☆ (2/5)\\nKennenlernen: ★★★★☆ (4/5)',
          description: 'Das klassische Flaschendrehen neu gemischt mit Wahrheit oder Pflicht.',
        },
        top10: {
          title: 'Top 10',
          parameters: 'Trinklevel: ★★☆☆☆ (2/5)\\nKennenlernen: ★★★☆☆ (3/5)',
          description:
            'Sortiert euch nach abgefahrenen Kategorien. Aber eine Person kennt die richtige Reihenfolge bereits.',
        },
        whoWould: {
          title: 'Wer würde am ehesten?',
          parameters: 'Trinklevel: ★★☆☆☆ (2/5)\\nKennenlernen: ★★★☆☆ (3/5)',
          description:
            'Lest die Frage vor, zählt bis drei und zeigt alle gleichzeitig auf die Person, die am ehesten passt. Wer die meisten Finger auf sich hat, trinkt.',
        },
        neverHaveIEver: {
          title: 'Ich hab noch nie',
          parameters: 'Trinklevel: ★★★☆☆ (3/5)\\nKennenlernen: ★★★★☆ (4/5)',
          description: 'Zieh eine Aussage und wer es schon gemacht hat, trinkt. Einfache, schnelle Runden für zwischendurch.',
        },
        sixBySix: {
          title: 'Six by Six',
          parameters: 'Trinklevel: ★★★★☆ (4/5)\\nKennenlernen: ★☆☆☆☆ (1/5)',
          description:
            '36 verdeckte Karten, reihum aufdecken: Trinkkarte oder frei. Bei Rot bist du nochmal dran, bei Schwarz die nächste Person.',
        },
        activity: {
          title: 'Activity',
          parameters: 'Trinklevel: ★☆☆☆☆ (1/5)\\nKennenlernen: ★★☆☆☆ (2/5)',
          description:
            'Erklären, zeichnen, Pantomime: Activity für eure Runde, ganz ohne Kartenstapel.',
        },
        horseRace: {
          title: 'Pferderennen',
          parameters: 'Trinklevel: ★★★☆☆ (3/5)\\nKennenlernen: ★☆☆☆☆ (1/5)',
          description: 'Setzt Schlucke auf euer Ass und deckt Karten auf, bis das erste Pferd im Ziel ist. Wer richtig getippt hat, verteilt doppelt.',
        },
        kopfpoker: {
          title: 'Kopfpoker',
          parameters: 'Trinklevel: ★★☆☆☆ (2/5)\\nKennenlernen: ★★★☆☆ (3/5)',
          description: 'Der Klassiker mit Karten auf der Stirn. Bald verfügbar.',
        },
        partyBoard: {
          title: 'Bar-Odyssee',
          parameters: 'Trinklevel: ★★★☆☆ (3/5)\\nKennenlernen: ★★★☆☆ (3/5)',
          description: 'Rundenbasiertes Brettspiel: echte Gruppen-Challenges entscheiden die Reihenfolge, dann würfelt ihr auf einen Rundkurs mit Trink-, Duell-, Wahrheit-oder-Pflicht- und Picology-Feldern. Wer zuerst 5 Sterne sammelt, gewinnt.',
        },
        secretMission: {
          title: 'Geheime Mission',
          parameters: 'Trinklevel: ★☆☆☆☆ (1/5)\\nKennenlernen: ★★★☆☆ (3/5)',
          description: 'Jede Person zieht verdeckt eine Mission für den Abend. Sie zählt nur, wenn niemand etwas merkt. Um was ihr spielt, legt ihr vorher fest.'
        },
        drinkCounter: {
          title: 'Getränkezähler',
          parameters: 'Praktisches Extra',
          description: 'Behalte deine eigenen Getränke im Blick und trage sie mit einem Tipp ein. Die Promille-Schätzung ist nur grob und sagt nichts darüber, ob du fahren darfst.',
        },
      },
    },
    spinTheBottleGame: {
      initialPrompt: 'Handy in die Mitte legen und die Flasche drehen. Wischen oder einfach antippen.',
      infoHeader: 'Flaschendrehen!',
      rules:
        'Legt das Handy in die Mitte des Tisches und setzt euch im Kreis drumherum. Wer dran ist, dreht die Flasche, mit Wischen oder einfach Antippen. Auf wen der Flaschenhals zeigt, macht die Aufgabe, die unten erscheint: Schlucke trinken, eine Wahrheitsfrage ehrlich beantworten oder eine Pflichtaufgabe erledigen. Wer kneift, trinkt zwei Schlucke. Danach dreht die Person, auf die die Flasche gezeigt hat.',
      sipsLabel: 'Schlucke!',
      truthLabel: 'Wahrheit!',
      dareLabel: 'Pflicht!',
    },
    manyQuestions: {
      infoTitle: '100 Fragen',
      end: 'Ihr seid am Ende der Fragen angekommen!',
      next: 'Nächste Aussage',
      rules:
        'Eine Person startet und liest die Frage leise für sich. Danach gibt sie das Handy verdeckt an die Person weiter, auf die die Aussage am ehesten zutrifft. Die gewählte Person kann überlegen, ob die Aussage auf eine andere Person besser passt. Sobald eine Person akzeptiert oder zum zweiten Mal das Handy hat, muss sie vorlesen und trinken. Danach macht diese Person mit der nächsten Aussage weiter.',
    },
    picoloGame: {
      nextButton: 'Nächste Karte',
      infoTitle: 'Picology',
      revealHint: 'Tippe auf die Karte, um sie aufzudecken.',
    },
    whoWould: {
      infoTitle: 'Wer würde am ehesten?',
      info:
        'Lest die Aussage laut vor. Zählt gemeinsam bis drei und zeigt gleichzeitig auf die Person, auf die sie am ehesten zutrifft. Wer die meisten Stimmen hat, trinkt so viele Schlucke, wie auf der Karte stehen. Wechselt reihum, wer vorliest.',
      next: 'Nächste Aussage',
      end: 'Ihr habt alle Aussagen durch!',
      restart: 'Neue Runde mischen',
    },
    neverHaveIEver: {
      infoTitle: 'Ich hab noch nie',
      info:
        'Lest die Aussage laut vor. Wer es schon einmal gemacht hat, trinkt. Tippt auf Weiter, um die nächste Aussage zu sehen.',
      next: 'Nächste Aussage',
      end: 'Ihr habt alle Aussagen durch!',
      restart: 'Neue Runde mischen',
    },
    feedback: {
      prompt: 'Wie findest du diese Frage?',
      positive: 'Danke für dein Feedback!',
      negative: 'Danke für dein Feedback!',
      like: 'Like',
      dislike: 'Dislike',
    },
  },
  en: {
    common: {
      rules: 'Rules',
      close: 'Close',
      remove: 'Remove',
      startGame: 'Start game',
      comingSoon: 'Coming soon',
      loading: 'Loading...',
      players: 'Players',
    },
    addPlayer: {
      screenTitle: 'Who is playing?',
      inputTitle: 'Enter names',
      inputSubtitle: 'Please enter the names of everyone who is playing!',
      placeholder: 'Type a name',
      addButton: 'Add',
      listHint:
        'Add everyone who is playing. Anyone set to “None” gets no drinking tasks.',
      listHeader: 'Players',
      emptyList: 'Nobody here yet.',
      settingsTitle: 'Your group',
      settingsHint: 'So the cards fit your group. You can change this any time.',
      sliderCurrent: 'What is the mood right now?',
      sliderCurrentLabel: 'Current:',
      sliderDesired: 'How bold do you want the night to get?',
      sliderDesiredLabel: 'Goal:',
      sliderFamiliarity: 'How well do you know each other?',
      sliderFamiliarityLabel: 'Vibe:',
      startButton: 'Let’s go',
      clearAll: 'Remove all',
      alertTitle: 'Not enough players',
      alertMessage: 'You need at least two players to start this game.',
      limitReached: 'You cannot add more than 12 people.',
    },
    scales: {
      drunkenness: [
        'Totally chill',
        'Just arrived',
        'Warming up',
        'Good mood',
        'In good spirits',
        'Getting into it',
        'Party mood',
        'Exuberant',
        'Full party',
        'As wild as it gets',
      ],
      familiarity: [
        'Just met tonight',
        'Barely acquainted',
        'Talked a few times',
        'Know each other fairly well',
        'Hang out regularly',
        'Close friends',
        'Very close',
        'Best friends',
        'Almost family',
        'Inseparable',
      ],
    },
    nameContainer: {
      drinks: 'Alcohol',
      noDrinks: 'None',
      remove: 'Remove',
    },
    theOne: {
      infoTitle: 'Picology',
      info:
        'Choose one moderator who keeps the phone, reads each card aloud, and taps Next. The cards adapt to your mood and how well you all know each other.',
      noEligiblePrompt:
        'No prompts match your current settings. Adjust the sliders or add more prompts.',
      revealHint: 'Tap to flip the next card.',
    },
    infoModal: {
      close: 'Close',
    },
    startMenu: {
      playButton: 'Play',
      disclaimer: 'Heads up: Alcohol is 18+. Drink responsibly and know your limits.',
    },
    mainMenu: {
      modalTitle: 'Start game',
      comingSoon: 'Coming soon',
      games: {
        theOne: {
          title: 'Picology',
          parameters: 'Drink level: ★★★☆☆ (3/5)\nGetting to know each other: ★★★☆☆ (3/5)',
          description:
            'Our classic: just do what the screen says. A colourful mix of truth or dare, "Who is most likely", categories, mini games and rules for the round, tuned to your mood.',
        },
        skala: {
          title: 'Scale',
          parameters: 'Drink level: ★☆☆☆☆ (1/5)\nGetting to know each other: ★★★☆☆ (3/5)',
          description:
            'Where would you put Monopoly on a scale from "relaxed" to "stressful"? Play in teams and try to sync up!',
        },
        kingscup: {
          title: 'Kings Cup',
          parameters: 'Drink level: ★★★★☆ (4/5)\nGetting to know each other: ★★☆☆☆ (2/5)',
          description:
            'The card classic without real cards. Every card has its own action, you reveal them in turn.',
        },
        schöneberg: {
          title: 'Schöneberg',
          parameters: 'Drink level: ★★★☆☆ (3/5)\nGetting to know each other: ★☆☆☆☆ (1/5)',
          description:
            "Higher, lower or equal? Add cards to the rows. One wrong guess clears the row, and you drink one sip per card in it.",
        },
        mäxchen: {
          title: 'Mäxchen',
          parameters: 'Drink level: ★★★☆☆ (3/5)\nGetting to know each other: ★☆☆☆☆ (1/5)',
          description:
            'The classic bluffing dice game. Read the rules in-game and start bluffing.',
        },
        spinTheBottle: {
          title: 'Spin the Bottle',
          parameters: 'Drink level: ★★☆☆☆ (2/5)\nGetting to know each other: ★★★★☆ (4/5)',
          description: 'Classic spin the bottle combined with truth or dare.',
        },
        top10: {
          title: 'Top 10',
          parameters: 'Drink level: ★☆☆☆☆ (1/5)\nGetting to know each other: ★★★☆☆ (3/5)',
          description:
            'Line up according to outrageous categories, but one person already knows the right order.',
        },
        whoWould: {
          title: 'Who Would Most Likely?',
          parameters: 'Drink level: ★★☆☆☆ (2/5)\nGetting to know each other: ★★★☆☆ (3/5)',
          description:
            'Read the question, count to three and everyone points at the person who fits best at the same time. Whoever has the most fingers pointed at them drinks.',
        },
        sixBySix: {
          title: 'Six by Six',
          parameters: 'Drink level: ★★★★☆ (4/5)\nGetting to know each other: ★☆☆☆☆ (1/5)',
          description:
            '36 face-down cards, flip them in turn: drink card or safe. Red means go again, black passes to the next person.',
        },
        activity: {
          title: 'Activity',
          parameters: 'Drink level: ★☆☆☆☆ (1/5)\nGetting to know each other: ★★☆☆☆ (2/5)',
          description:
            'Explain, draw, mime: Activity for your crew, no physical cards needed.',
        },
        horseRace: {
          title: 'Horse Race',
          parameters: 'Drink level: ★★★☆☆ (3/5)\nGetting to know each other: ★☆☆☆☆ (1/5)',
          description: 'Bet sips on your ace and flip cards until the first horse crosses the line. Whoever picked the winner hands out double.',
        },
        kopfpoker: {
          title: 'Forehead Poker',
          parameters: 'Drink level: ★★☆☆☆ (2/5)\nGetting to know each other: ★★☆☆☆ (2/5)',
          description: 'The classic card-on-the-forehead bluff. Coming soon.',
        },
        neverHaveIEver: {
          title: 'Never Have I Ever',
          parameters: 'Drink level: ★★★☆☆ (3/5)\nGetting to know each other: ★★★★☆ (4/5)',
          description: 'Draw a statement, and whoever has done it drinks. Quick, simple rounds for in between.',
        },
        partyBoard: {
          title: 'Bar Odyssey',
          parameters: 'Drink level: ★★★☆☆ (3/5)\nGetting to know each other: ★★★☆☆ (3/5)',
          description: 'Round-based board game: real group challenges set the turn order, then you roll around a loop full of drink, duel, truth-or-dare, and Picology tiles. First to 5 stars wins.',
        },
        secretMission: {
          title: 'Secret Mission',
          parameters: 'Drink level: ★☆☆☆☆ (1/5)\nGetting to know each other: ★★★☆☆ (3/5)',
          description: 'Everyone secretly draws a mission for the night. It only counts if nobody notices. You agree on the stake beforehand.',
        },
        drinkCounter: {
          title: 'Drink Counter',
          parameters: 'Practical extra',
          description: 'Keep track of your own drinks and log them with one tap. The blood alcohol estimate is rough and says nothing about whether you can drive.',
        },
      },
    },
    spinTheBottleGame: {
      initialPrompt: 'Put the phone in the middle and spin the bottle. Swipe or just tap.',
      infoHeader: 'Spin the Bottle!',
      rules:
        'Put the phone in the middle of the table and sit around it. Whoever is up spins the bottle by swiping or just tapping. Whoever the neck points to does the task shown below: drink sips, answer a truth question honestly or complete a dare. Chickening out costs two sips. Then the person the bottle pointed to spins next.',
      sipsLabel: 'Sips!',
      truthLabel: 'Truth!',
      dareLabel: 'Dare!',
    },
    manyQuestions: {
      infoTitle: '100 Questions',
      end: 'You have reached the end of the questions!',
      next: 'Next statement',
      rules:
        'One person starts and reads the statement silently. Pass the phone face down to whoever it fits best. That person can redirect it if it fits someone else better. Once someone accepts or the phone returns to them, they read it aloud, drink, and draw the next statement.',
    },
    picoloGame: {
      nextButton: 'Next card',
      infoTitle: 'Picology',
      revealHint: 'Tap to reveal the card.',
    },
    whoWould: {
      infoTitle: 'Who Would Most Likely?',
      info:
        'Read the prompt aloud. Count to three and everyone points at the person it fits best at the same time. Whoever gets the most votes drinks the sips on the card. Take turns reading.',
      next: 'Next prompt',
      end: 'You reached the end!',
      restart: 'Shuffle again',
    },
    neverHaveIEver: {
      infoTitle: 'Never have I ever',
      info:
        'Read the prompt aloud. Anyone who has done it takes a sip. Tap Next to see the following prompt.',
      next: 'Next statement',
      end: 'You reached the end!',
      restart: 'Shuffle again',
    },
    feedback: {
      prompt: 'How do you like this question?',
      positive: 'Thanks for your feedback!',
      negative: 'Thanks for your feedback!',
      like: 'Like',
      dislike: 'Dislike',
    },
  },
};

const resolveTranslation = (language, path) => {
  const localeTable = translations[language] || translations.de;
  if (!path) {
    return localeTable;
  }
  return path.split('.').reduce((valü, key) => {
    if (valü && Object.prototype.hasOwnProperty.call(valü, key)) {
      return valü[key];
    }
    return undefined;
  }, localeTable);
};

export const useTranslation = () => {
  const { language } = useContext(VariablesContext);

  const t = useCallback(
    (path, fallback) => {
      const value = resolveTranslation(language, path);
      if (value !== undefined) {
        return value;
      }
      const fallbackValue = resolveTranslation('de', path);
      if (fallbackValue !== undefined) {
        return fallbackValue;
      }
      return fallback ?? path;
    },
    [language]
  );

  return { t, language };
};

export default translations;
