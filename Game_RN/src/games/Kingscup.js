import React, { useState, useContext, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Dimensions, ImageBackground, Animated } from 'react-native';
import { GameIcon } from '../components/GameIcons';
import InfoText from './sublements/InfoText';
import TutorialOverlay from './sublements/TutorialOverlay';
import InfoHint from './sublements/InfoHint';
import { VariablesContext } from '../../VariablesContext';
import { appStyles } from '../../styles';

const { width, height } = Dimensions.get('window');
const CARD_WIDTH = 50;
const CARD_HEIGHT = 70;
const OFFSET = 28;
// Platz für den Kreis: Bildschirm minus Kopfzeile (84), Beschreibung (190) und Ränder.
// Aufgedeckte Karten rücken um OFFSET nach außen und dürfen die Kopfzeile nicht überdecken.
const DECK_HALF = (height - 84 - 20 - 190 - 60) / 2;
// Auf dem iPad (und anderen großen Bildschirmen) wäre der Ring sonst höher als der Platz – deshalb begrenzt.
const VERTICAL_RADIUS = Math.max(90, Math.min(Math.min(width, height) * 0.6, DECK_HALF - OFFSET - CARD_HEIGHT / 2 - 6));
const HORIZONTAL_RADIUS = VERTICAL_RADIUS / 2;

const suitImages = {
  Hearts: require('../../assets/images/icons/cards/Hearts.png'),
  Diamonds: require('../../assets/images/icons/cards/Diamonds.png'),
  Clubs: require('../../assets/images/icons/cards/Clubs.png'),
  Spades: require('../../assets/images/icons/cards/Spades.png'),
};

const kingscupCopyByLanguage = {
  de: {
    infoHeader: 'Kingscup!',
    rules:
      'Vorbereitung: Stellt ein leeres Glas in die Mitte. Alle haben ihr eigenes Getränk.\n\nReihum zieht jede Person eine Karte aus dem Kreis und macht, was unten steht.\n\nKönige: Wer einen König zieht, gießt etwas vom eigenen Getränk in das Glas in der Mitte. Wer den vierten König zieht, trinkt das Glas aus, dann ist das Spiel vorbei.\n\nVariante Daumenkönig: Wer zuletzt einen König gezogen hat, darf jederzeit unauffällig den Daumen auf den Tisch legen. Wer es als Letztes nachmacht, trinkt. Das geht so oft, bis der nächste König kommt.\n\nNiemand muss Alkohol trinken. Wasser oder Limo zählen genauso.',
    startPromptTitle: 'Tippe auf eine Karte, um zu starten!',
    startPromptSubtitle: 'Die Spielanleitung findest du oben links unter „Regeln“.',
    fallbackTitle: 'Kingscup',
    fallbackSubtitle: 'Keine Aktion für diese Karte gefunden.',
    winnerTitle: 'Spiel vorbei!',
    winnerDescription: 'Der letzte König wurde aufgedeckt. Die Person, die die Karte gezogen hat, muss nun den Kingscup austrinken.',
    restartLabel: 'Spiel neustarten',
  },
  en: {
    infoHeader: 'Kings Cup!',
    rules:
      'Setup: Put an empty glass in the middle. Everyone has their own drink.\n\nTake turns drawing a card from the circle and do what it says below.\n\nKings: Whoever draws a king pours some of their drink into the glass in the middle. Whoever draws the fourth king drinks the glass, and the game is over.\n\nThumb king variant: Whoever drew the latest king may quietly put their thumb on the table at any time. The last person to copy it drinks. This works as often as you like until the next king.\n\nNobody has to drink alcohol. Water or soda count just as well.',
    startPromptTitle: 'Tap a card to start!',
    startPromptSubtitle: 'Find the rules in the top left under “Rules”.',
    fallbackTitle: 'Kings Cup',
    fallbackSubtitle: 'No action found for this card.',
    winnerTitle: 'Game over!',
    winnerDescription: 'The final king was drawn. Whoever revealed it now drinks the Kings Cup.',
    restartLabel: 'Restart game',
  },
};

const cardMeaningsSimpleByLanguage = {
  de: {
    '2': { title: 'Zwei – Du!', description: 'Such dir eine Person aus, die einen Schluck trinkt.' },
    '3': { title: 'Drei – Ich!', description: 'Du trinkst selbst einen Schluck.' },
    '4': { title: 'Vier – Boden!', description: 'Alle berühren den Boden. Wer als Letztes unten ist, trinkt.' },
    '5': { title: 'Fünf – High Five!', description: 'Die ersten beiden, die sich abklatschen, dürfen je einen Schluck verteilen.' },
    '6': { title: 'Sechs – nix!', description: 'Alle schauen ernst. Wer zuerst lacht, trinkt.' },
    '7': { title: 'Sieben – Himmel!', description: 'Alle strecken die Hände nach oben. Wer als Letztes die Hände oben hat, trinkt.' },
    '8': { title: 'Acht – Trinkbuddy!', description: 'Such dir eine Person aus. Bis zur nächsten Acht trinkt sie immer mit, wenn du trinkst.' },
    '9': { title: 'Neun – Reim!', description: 'Sag ein Wort. Reihum reimen alle darauf. Wer keinen Reim mehr findet, trinkt.' },
    '10': { title: 'Zehn – Kategorie!', description: 'Nenne eine Kategorie, zum Beispiel Automarken. Reihum nennt jede Person etwas dazu. Wer nichts weiß, trinkt.' },
    'J': { title: 'Bube – Regel!', description: 'Denk dir eine Regel aus, die bis zum Spielende gilt. Wer sie bricht, trinkt.' },
    'Q': { title: 'Dame – Fragenkönig*in!', description: 'Wer dir eine Frage beantwortet, trinkt. Das gilt, bis die nächste Dame gezogen wird.' },
    'K': {
      title: 'König – Kingscup!',
      description: 'Gieß etwas von deinem Getränk in das Glas in der Mitte. Wer den vierten König zieht, trinkt das Glas aus. Danach ist das Spiel vorbei.',
    },
    'A': { title: 'Ass – Wasserfall!', description: 'Alle fangen gleichzeitig an zu trinken. Du darfst aufhören, wann du willst, alle anderen erst, wenn die Person vor ihnen aufgehört hat.' },
  },
  en: {
    '2': { title: 'Two – You!', description: 'Pick someone to drink one sip.' },
    '3': { title: 'Three – Me!', description: 'You drink one sip.' },
    '4': { title: 'Four – Floor!', description: 'Everyone touches the floor. Last one down drinks.' },
    '5': { title: 'Five – High five!', description: 'The first two to high-five may each hand out one sip.' },
    '6': { title: 'Six – Straight face!', description: 'Everyone keeps a straight face. First to laugh drinks.' },
    '7': { title: 'Seven – Heaven!', description: 'Everyone raises their hands. Last one drinks.' },
    '8': { title: 'Eight – Mate!', description: 'Pick a mate. Until the next eight, they drink whenever you drink.' },
    '9': { title: 'Nine – Rhyme!', description: 'Say a word. Go around rhyming on it. Whoever runs out of rhymes drinks.' },
    '10': { title: 'Ten – Category!', description: 'Name a category, for example car brands. Go around naming things in it. Whoever draws a blank drinks.' },
    'J': { title: 'Jack – Rule!', description: 'Make up a rule that lasts until the end of the game. Whoever breaks it drinks.' },
    'Q': { title: 'Queen – Question master!', description: 'Whoever answers one of your questions drinks. This lasts until the next queen is drawn.' },
    'K': {
      title: 'King – Kings Cup!',
      description: 'Pour some of your drink into the glass in the middle. Whoever draws the fourth king drinks the glass. Then the game is over.',
    },
    'A': { title: 'Ace – Waterfall!', description: 'Everyone starts drinking at the same time. You may stop whenever you like, everyone else only once the person before them has stopped.' },
  },
};

const Kingscup = () => {
  const [deck, setDeck] = useState(shuffleDeck(createDeck()));
  const [selectedCard, setSelectedCard] = useState(null);

  const [finished, setFinished] = useState(false);

  const { language, tutorialEnabled, setTutorialEnabled } = useContext(VariablesContext);
  const [tutorialStep, setTutorialStep] = useState(0);
  const lang = language === 'en' ? 'en' : 'de';
  const kingscupCopy = kingscupCopyByLanguage[lang];
  const simpleMeanings = cardMeaningsSimpleByLanguage[lang];

  const [cardMeaning, setCardMeaning] = useState([kingscupCopy.startPromptTitle, kingscupCopy.startPromptSubtitle]);
  const [kingCounter, setKingCounter] = useState(0);
  const celebrationAnim = useRef(new Animated.Value(0)).current;
  const celebrationScale = celebrationAnim.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] });
  const celebrationOpacity = celebrationAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });

  useEffect(() => {
    if (selectedCard) {
      const meaningEntry = simpleMeanings[selectedCard.value];
      if (meaningEntry) {
        setCardMeaning([meaningEntry.title, meaningEntry.description]);
      } else {
        setCardMeaning([kingscupCopy.fallbackTitle, kingscupCopy.fallbackSubtitle]);
      }
    } else {
      setCardMeaning([kingscupCopy.startPromptTitle, kingscupCopy.startPromptSubtitle]);
    }
  }, [kingscupCopy, selectedCard, simpleMeanings]);

  useEffect(() => {
    if (!finished) {
      celebrationAnim.setValue(0);
      return;
    }
    Animated.spring(celebrationAnim, {
      toValue: 1,
      friction: 5,
      useNativeDriver: true,
    }).start();
  }, [finished, celebrationAnim]);

  function createDeck() {
    const suits = ['Hearts', 'Diamonds', 'Clubs', 'Spades'];
    const values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
    const deck = [];

    suits.forEach(suit => {
      values.forEach(value => {
        deck.push({ suit, value, revealed: false });
      });
    });

    return deck;
  }

  function shuffleDeck(deck) {
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
  }

  const revealCard = (index) => {
    const newDeck = [...deck];
    
    const wasRevealed = newDeck[index].revealed; //Zwischenspeichern für KingCounter unten
    
    newDeck[index].revealed = true;
    
    setDeck(newDeck);
    //setCardMeaning(cardMeanings[selectedCard.suit][selectedCard.value]);
    const card = newDeck[index];
    setSelectedCard(card);
    const meaningEntry = simpleMeanings[card.value];
    if (meaningEntry) {
      setCardMeaning([meaningEntry.title, meaningEntry.description]);
    } else {
      setCardMeaning([kingscupCopy.fallbackTitle, kingscupCopy.fallbackSubtitle]);
    }
    if (!wasRevealed && card.value === 'K') { //Nur wenn Karte noch nicht aufgedeckt ist
      const nextCount = kingCounter + 1;
      setKingCounter(nextCount);
      if (nextCount >= 4) {
        setFinished(true);
      }
    }
    
    
  };

  const restartGame = () => {
    setDeck(shuffleDeck(createDeck()));
    setSelectedCard(null);
    setCardMeaning([kingscupCopy.startPromptTitle, kingscupCopy.startPromptSubtitle]);
    setFinished(false);
    setKingCounter(0);
  };

  if (finished) {
    return (
      <View style={[{ flex: 1 }, { backgroundColor: '#1C1714' }]}>
        <View style={appStyles.winnerScreen}>
          <Animated.View
            style={[
              styles.celebrationBadge,
              { transform: [{ scale: celebrationScale }], opacity: celebrationOpacity },
            ]}
          >
            <GameIcon name="crown" size={70} tone="onAccent" />
          </Animated.View>
          <Text style={appStyles.winnerText}>{kingscupCopy.winnerTitle}</Text>
          <Text
            style={[appStyles.textNormal1, { fontStyle: 'italic', color: '#A89A8C', width: '80%', textAlign: 'center' }]}
          >
            {kingscupCopy.winnerDescription}
          </Text>
          <TouchableOpacity onPress={restartGame} style={[appStyles.restartButton, { marginTop: 24 }]}>
            <Text style={appStyles.restartButtonText}>{kingscupCopy.restartLabel}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={[{flex: 1}, { backgroundColor: '#1C1714' }]}>
      <View style={styles.container}>


        <View style={styles.deck}>
          {deck.map((card, index) => {
            const angle = (index / deck.length) * 360;
            const offset = card.revealed ? OFFSET : 0;
            const cardX = (HORIZONTAL_RADIUS + offset) * Math.sin((angle * Math.PI) / 180);
            const cardY = -(VERTICAL_RADIUS + offset) * Math.cos((angle * Math.PI) / 180);

            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.cardContainer,
                  {
                    transform: [
                      { translateX: cardX },
                      { translateY: cardY },
                      { rotate: `${angle}deg` },
                    ],
                  },
                ]}
                onPress={() => revealCard(index)}
              >
                {card.revealed ? (
                  <View style={styles.card}>
                    <Text style={styles.cardValue}>{card.value}</Text>
                    <Image style={styles.suitIcon} source={suitImages[card.suit]} />
                  </View>
                ) : (
                  <Image style={styles.cardBack} source={require('../../assets/images/icons/cards/card-back.png')} />
                )}
              </TouchableOpacity>
            );
          })}
          {selectedCard ? (
            <View style={styles.centerCard}>
              <Text style={styles.centerCardValue}>{selectedCard.value}</Text>
              <Image style={styles.centerSuitIcon} source={suitImages[selectedCard.suit]} />
            </View>
          ) : null}

        </View>
        
        <View style={styles.descriptionWindow}>
          <Text style={styles.meaningTitle}>{cardMeaning[0]}</Text>
          {cardMeaning[1] ? <Text style={styles.meaningText}>{cardMeaning[1]}</Text> : null}
        </View>

        <InfoText header={kingscupCopy.infoHeader} rules={kingscupCopy.rules} />
        {/** Regeln-Button entfernt (Tutorials ersetzen ihn) */}
        <InfoHint />
        <TutorialOverlay
          visible={tutorialEnabled}
          steps={[
            { text: language === 'de' ? 'Tippe auf eine Karte im Kreis, um sie aufzudecken.' : 'Tap a card in the circle to reveal it.', placement: 'top' },
            { text: language === 'de' ? 'Hier seht ihr die Bedeutung der gezogenen Karte.' : 'The meaning of the drawn card appears here.', placement: 'bottom' },
            { text: language === 'de' ? 'Bei Königen: Spielt ihr klassisch oder mit Daumenkönig? Das steht unter „Regeln“.' : 'Kings: Classic or thumb king? See “Rules”.', placement: 'bottom' },
          ]}
          stepIndex={tutorialStep}
          onNext={() => setTutorialStep((s) => Math.min(2, s + 1))}
          onClose={() => setTutorialEnabled(false)}
        />
      </View>
      </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 84,
  },
  deck: {
    height: '70%',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContainer: {
    position: 'absolute',
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
  },
  card: {
    width: '100%',
    height: '100%',
    textAlign: 'center',
    backgroundColor: '#FFF',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  suitIcon: {
    width: '45%',
    height: '30%',
  },
  cardBack: {
    width: '100%',
    height: '100%',
  },
  centerCard: {
    position: 'absolute',
    width: 100,
    height: 140,
    backgroundColor: '#FFF',
    borderRadius: 10,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerCardValue: {
    fontSize: 36,
    fontFamily: 'Manrope_800ExtraBold',
    color: '#000',
  },
  centerSuitIcon: {
    width: '45%',
    height: '30%',
  },
  descriptionWindow: {
    minHeight: 190,
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    marginBottom: 8,
    paddingVertical: 18,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(28,23,20,0.92)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(224,142,60,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  meaningTitle: { color: '#F3ECE4', fontFamily: 'Manrope_800ExtraBold', fontSize: 22, textAlign: 'center' },
  meaningText: { color: '#A89A8C', fontFamily: 'Manrope_500Medium', fontSize: 15, lineHeight: 21, textAlign: 'center', marginTop: 8 },



  
  celebrationBadge: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(224,142,60,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  celebrationIcon: {
    fontSize: 68,
    color: '#231C18',
  },
});

export default Kingscup;
