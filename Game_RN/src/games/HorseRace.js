import { Dimensions , View, Text, TouchableOpacity, StyleSheet, ImageBackground, Image } from 'react-native';
import React, { useState, useContext, useEffect } from 'react';
import { initialWindowMetrics } from 'react-native-safe-area-context';

import { appStyles } from '../../styles';
import TutorialOverlay from './sublements/TutorialOverlay';
import InfoText from './sublements/InfoText';
import InfoHint from './sublements/InfoHint';
import { VariablesContext } from '../../VariablesContext';
import { useTranslation } from '../i18n';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const SAFE = initialWindowMetrics?.insets ?? { top: 0, bottom: 0 };

// Spielfeld: 5 Spalten (verdeckte Seitenkarten + 4 Bahnen), 6 Reihen. Größe aus dem freien Platz
// zwischen Kopfleiste (84) und Knöpfen (etwa 200) berechnen, damit nichts überläuft.
const GAP = 6;
const ROWS = 6;
const COLS = 5;
const availH = windowHeight - SAFE.top - SAFE.bottom - 84 - 210;
const availW = Math.min(windowWidth, 640) - 24 - GAP * (COLS + 1);
const cellH = Math.min((availH - GAP * (ROWS - 1)) / ROWS, (availW / COLS) * 1.4);
const CELL = { width: Math.floor(cellH / 1.4), height: Math.floor(cellH) };
const SUIT_COLOR = { '♦': '#D9473B', '♥': '#D9473B', '♠': '#171614', '♣': '#171614' };

const createDeck = () => {
  const suits = ['♦', '♥', '♠', '♣'];
  const values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  let deck = [];
  for (let suit of suits) {
    for (let value of values) {
      deck.push({ suit, value });
    }
  }
  return deck;
};

const initialField = (deck) => {
  const height = 6; //height of field

  let field = new Array(5).fill(0);
  
  //Die Karten am linken Seitenrand
  field[0] = new Array(7).fill(null);
  let deckCopy = [...deck];
  for (let i = 1; i < 6; i++) {
      let randomIndex = Math.floor(Math.random() * deckCopy.length);
      let card = deckCopy[randomIndex];
      deckCopy.splice(randomIndex, 1);  // Remove the card from the temporary deck
      field[0][i] = { ...card, isHidden: true };
  }

  field[1] = new Array(7).fill(null);
  field[2] = new Array(7).fill(null);
  field[3] = new Array(7).fill(null);
  field[4] = new Array(7).fill(null);

  field[1][height] = { suit: '♦', value: 'A' };
  field[2][height] = { suit: '♥', value: 'A' };
  field[3][height] = { suit: '♠', value: 'A' };
  field[4][height] = { suit: '♣', value: 'A' }; 

  return field;
};

const App = () => {
  const { language } = useTranslation();
  const { tutorialEnabled, setTutorialEnabled } = useContext(VariablesContext);
  const [tutorialStep, setTutorialStep] = useState(0);
  const [deck, setDeck] = useState(createDeck());
  const [field, setField] = useState(initialField(deck));
  const [discardPile, setDiscardPile] = useState([]);
  const [winner, setWinner] = useState(null);
  const [autoReveal, setAutoReveal] = useState(false);

  useEffect(() => {
    if (!autoReveal || winner) {
      return;
    }
    if (!deck || deck.length === 0) {
      return;
    }
    const interval = setInterval(() => {
      drawCard();
    }, 3000);
    return () => clearInterval(interval);
  }, [autoReveal, deck, winner]);

  const restartGame = () => {
    const newDeck = createDeck();
    setDeck(newDeck);
    setField(initialField(newDeck));
    setDiscardPile([]);
    setWinner(null);
  };

  // Funktion läuft alle Zeilen ab und checkt ob Seitenkarte aufgedeckt werden soll
  const checkIfSideCardShouldBeDiscovered = () => {
  const height = field[0].length - 1;

  for (let row = height - 1; row > 0; row--) {
    const sideCard = field[0][row];
    if (!sideCard) continue;
    if (sideCard.isHidden === false) continue;

    let allAtOrPast = true;
    for (let column = 1; column <= 4; column++) {
      let aceIndex = -1;
      for (let i = 0; i < field[column].length; i++) {
        const c = field[column][i];
        if (c && c.value === 'A') { aceIndex = i; break; }
      }
      if (aceIndex === -1 || aceIndex > row) { allAtOrPast = false; break; }
    }

    if (allAtOrPast) {
      sideCard.isHidden = false;
      moveAceUp(sideCard.suit, -1);
    }
    break;
  }
  }

  const moveAceUp = (suit, direction) => { //directions: 1 for up, -1 for down
    const newField = [...field];
    let column = 5;
    switch(suit){
      case '♦':
        column = 1;
        break;
      case '♥':
        column = 2;
        break;
      case '♠':
        column = 3;
        break;
      case '♣':
        column = 4;
        break;
    }
    for (let i = 0; i < newField[column].length; i++) {
      if (newField[column][i] && newField[column][i].suit === suit && newField[column][i].value === 'A') {
        if (!newField[column][i-direction]) { // Check if there is space above to move
          newField[column][i-direction] = { ...newField[column][i] }; // Move the ace up
          newField[column][i] = null; // Clear the current space
        }
        break; // Exit the loop once the ace is moved
      }
    }
    setField(newField);
  };  

  //Funktion die beim Klicken des Aufdecken-Buttons ausgeführt wird
  const drawCard = () => {
    if (deck && deck.length === 0 || winner) return;
    const randomIndex = Math.floor(Math.random() * deck.length);
    const [drawnCard] = deck.splice(randomIndex, 1);
    setDeck([...deck]);
    setDiscardPile([drawnCard, ...discardPile]);
    moveAceUp(drawnCard.suit, 1); //1 for direction up
    checkIfSideCardShouldBeDiscovered();
    checkWinner();
  };

  const checkWinner = () => {
    const topFields = new Array(4).fill(null); //field.slice(0, 4);
    topFields[0] = field[1][0];
    topFields[1] = field[2][0];
    topFields[2] = field[3][0];
    topFields[3] = field[4][0];
    const winningAce = topFields.find(card => card && card.value === 'A');
    if (winningAce) {
      setWinner(winningAce);
      setAutoReveal(false);
    }
  };

  const de = language === 'de';
  const suitName = (suit) => ({ '♦': de ? 'Karo' : 'Diamonds', '♥': de ? 'Herz' : 'Hearts', '♠': de ? 'Pik' : 'Spades', '♣': de ? 'Kreuz' : 'Clubs' }[suit] || suit);

  if (winner) {
    return (
      <View style={styles.root}>
        <View style={styles.winnerWrap}>
          <View style={styles.winnerCard}>
            <Text style={[styles.winnerSuit, { color: SUIT_COLOR[winner.suit] }]}>{winner.suit}</Text>
          </View>
          <Text style={styles.winnerTitle}>{de ? `${suitName(winner.suit)} gewinnt!` : `${suitName(winner.suit)} wins!`}</Text>
          <Text style={styles.winnerText}>
            {de
              ? 'Wer auf dieses Pferd gesetzt hat, verteilt jetzt doppelt so viele Schlucke, wie er oder sie gesetzt hat.'
              : 'Everyone who bet on this horse now hands out twice the sips they bet.'}
          </Text>
          <TouchableOpacity onPress={restartGame} style={[appStyles.gameActionButton, { marginTop: 28 }]} activeOpacity={0.88}>
            <Text style={appStyles.gameActionButtonText}>{de ? 'Neues Rennen' : 'New race'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const renderCell = (card, key, column) => {
    if (!card) {
      return <View key={key} style={[styles.slot, CELL]} />;
    }
    if (card.isHidden) {
      return (
        <View key={key} style={[styles.card, CELL]}>
          <Image style={styles.cardBack} source={require('../../assets/images/icons/cards/card-back.png')} resizeMode="cover" />
        </View>
      );
    }
    const isAce = card.value === 'A';
    return (
      <View key={key} style={[styles.card, CELL, isAce && { borderColor: SUIT_COLOR[card.suit], borderWidth: 2 }]}>
        <Text style={[styles.cardValue, { color: SUIT_COLOR[card.suit] }]}>{card.value}</Text>
        <Text style={[styles.cardSuit, { color: SUIT_COLOR[card.suit] }]}>{card.suit}</Text>
      </View>
    );
  };

  const started = discardPile.length > 0;

  return (
    <View style={[{ flex: 1 }, { backgroundColor: '#171614' }]}>
      <View style={styles.root}>
        <View style={styles.board}>
          {field.map((col, c) => (
            <View key={c} style={[styles.column, c === 0 && styles.sideColumn]}>
              {col.map((card, index) => (index === 0 ? null : renderCell(card, `${c}-${index}`, c)))}
            </View>
          ))}
        </View>
        <View style={styles.finishRow}>
          <Text style={styles.finishText}>{de ? 'Die Pferde laufen nach oben ins Ziel' : 'The horses race to the top'}</Text>
        </View>

        <View style={styles.controls}>
          {!started ? (
            <Text style={styles.hint}>
              {de
                ? 'Zuerst wetten: Jede Person setzt Schlucke auf ein Ass und trinkt sie gleich. Dann geht es los.'
                : 'Bet first: everyone puts sips on an ace and drinks them right away. Then start.'}
            </Text>
          ) : (
            <View style={styles.lastRow}>
              <Text style={styles.lastLabel}>{de ? 'Zuletzt:' : 'Last card:'}</Text>
              <View style={styles.lastCard}>
                <Text style={[styles.lastText, { color: SUIT_COLOR[discardPile[0].suit] }]}>{discardPile[0].value}{discardPile[0].suit}</Text>
              </View>
              <Text style={styles.lastLabel}>{de ? `${suitName(discardPile[0].suit)} rückt vor` : `${suitName(discardPile[0].suit)} moves up`}</Text>
            </View>
          )}
          <TouchableOpacity
            style={[appStyles.gameActionButton, styles.revealButton, autoReveal ? styles.disabledButton : null]}
            onPress={drawCard}
            disabled={autoReveal}
            activeOpacity={0.88}
          >
            <Text style={appStyles.gameActionButtonText}>{de ? 'Karte aufdecken' : 'Reveal card'}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setAutoReveal((prev) => !prev)}
            style={[styles.autoToggle, autoReveal ? styles.autoToggleActive : null]}
            activeOpacity={0.85}
          >
            <Text style={[styles.autoToggleText, autoReveal && styles.autoToggleTextActive]}>
              {autoReveal ? (de ? 'Automatisch an (alle 3 Sekunden)' : 'Auto on (every 3 seconds)') : (de ? 'Automatisch aufdecken' : 'Auto reveal')}
            </Text>
          </TouchableOpacity>
        </View>

        <TutorialOverlay
          visible={tutorialEnabled}
          steps={[
            { text: de ? 'Setzt eure Schlucke auf ein Pferd (Ass).' : 'Bet your sips on a horse (ace).', placement: 'top' },
            { text: de ? 'Deckt Karten auf. Das Ass in derselben Farbe rückt ein Feld vor.' : 'Reveal cards. The ace of the same suit moves up one space.', placement: 'bottom' },
          ]}
          stepIndex={tutorialStep}
          onNext={() => setTutorialStep((s) => Math.min(1, s + 1))}
          onClose={() => setTutorialEnabled(false)}
        />
        <InfoText
          header={de ? 'Pferderennen' : 'Horse race'}
          rules={
            de
              ? 'Die vier Asse sind die Pferde. Vor dem Start setzt jede Person eine Zahl Schlucke auf ein Pferd, zum Beispiel „3 auf Herz“, und trinkt sie gleich.\n\nDann deckt ihr nacheinander Karten auf. Das Ass in derselben Farbe rückt ein Feld vor.\n\nLinks liegen verdeckte Karten. Sobald alle Pferde an einer davon vorbei sind, wird sie aufgedeckt, und das Pferd in ihrer Farbe muss ein Feld zurück.\n\nWelches Pferd zuerst oben ankommt, gewinnt. Wer darauf gesetzt hat, verteilt doppelt so viele Schlucke, wie er oder sie gesetzt hat.'
              : 'The four aces are the horses. Before the start, everyone bets a number of sips on a horse, for example “3 on hearts”, and drinks them right away.\n\nThen take turns revealing cards. The ace of the same suit moves up one space.\n\nOn the left are face-down cards. Once every horse has passed one, it is turned over and the horse of its suit moves back one space.\n\nThe first horse to reach the top wins. Everyone who bet on it hands out twice the sips they bet.'
          }
        />
        <InfoHint />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, paddingTop: 84, paddingHorizontal: 12 },
  board: { flexDirection: 'row', justifyContent: 'center', gap: GAP },
  column: { gap: GAP },
  sideColumn: { marginRight: GAP * 2, opacity: 0.95 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.15)',
  },
  slot: {
    backgroundColor: 'rgba(23,22,20,0.35)',
    borderRadius: 2,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  cardBack: { width: '100%', height: '100%' },
  cardValue: { fontSize: 20, fontFamily: 'BarlowCondensed_800ExtraBold', lineHeight: 24 },
  cardSuit: { fontSize: 22, lineHeight: 26 },
  finishRow: { alignItems: 'center', marginTop: 6 },
  finishText: { color: 'rgba(243,238,227,0.6)', fontFamily: 'Barlow_600SemiBold', fontSize: 12 },
  controls: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 10 },
  hint: { color: '#F3EEE3', fontFamily: 'Barlow_600SemiBold', fontSize: 14.5, lineHeight: 20, textAlign: 'center', paddingHorizontal: 18, marginBottom: 4 },
  lastRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 4 },
  lastLabel: { color: 'rgba(243,238,227,0.8)', fontFamily: 'Barlow_600SemiBold', fontSize: 14 },
  lastCard: { backgroundColor: '#FFFFFF', borderRadius: 2, paddingHorizontal: 10, paddingVertical: 4 },
  lastText: { fontFamily: 'BarlowCondensed_800ExtraBold', fontSize: 18 },
  revealButton: { width: '92%', maxWidth: 520 },
  disabledButton: { opacity: 0.5 },
  autoToggle: { marginTop: 2, borderRadius: 4, paddingVertical: 10, paddingHorizontal: 18, backgroundColor: 'rgba(23,22,20,0.55)' },
  autoToggleActive: { backgroundColor: '#2F9158' },
  autoToggleText: { color: '#F3EEE3', fontSize: 13, fontFamily: 'Barlow_700Bold', textAlign: 'center' },
  autoToggleTextActive: { color: '#FFFFFF' },
  winnerWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28 },
  winnerCard: { width: 120, height: 168, borderRadius: 4, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  winnerSuit: { fontSize: 72 },
  winnerTitle: { color: '#F3EEE3', fontFamily: 'BarlowCondensed_800ExtraBold', fontSize: 36, textAlign: 'center', textTransform: 'uppercase' },
  winnerText: { color: '#ABA497', fontFamily: 'Barlow_500Medium', fontSize: 16, lineHeight: 23, textAlign: 'center', marginTop: 10 },
});

export default App;
