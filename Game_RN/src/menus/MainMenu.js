import React, { useState, useContext, useMemo, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, useWindowDimensions, Linking, Modal, Pressable } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { initialWindowMetrics } from 'react-native-safe-area-context';
import { STORE_URL, rateLabel } from '../utils/rating';
import { VariablesContext } from '../../VariablesContext';
import { useTranslation } from '../i18n';
import { colors, fonts, radius } from '../theme';

const SAFE = initialWindowMetrics?.insets ?? { top: 0, bottom: 0 };

// Reihenfolge der Spiele. key = interner Name, i18n = Schlüssel in mainMenu.games, route = Ziel
const GAMES = [
  { key: 'The One', i18n: 'theOne', icon: 'cards-outline', drink: 3, social: 3, route: 'AddPlayer', params: { nextGame: 'PicoloGame', showScales: true } },
  { key: 'Kingscup', i18n: 'kingscup', icon: 'crown-outline', drink: 3, social: 1, route: 'Kingscup' },
  { key: 'HorseRace', i18n: 'horseRace', icon: 'horse-variant', drink: 4, social: 1, route: 'HorseRace' },
  { key: 'ManyQuestionsGame', i18n: 'manyQuestions', icon: 'comment-question-outline', drink: 1, social: 4, route: 'PreGameSettings', params: { nextGame: 'ManyQuestionsGame' } },
  { key: 'WerWuerde', i18n: 'whoWould', icon: 'hand-pointing-right', drink: 3, social: 3, route: 'PreGameSettings', params: { nextGame: 'WhoWouldLikelyGame' } },
  { key: 'IchHabNochNie', i18n: 'neverHaveIEver', icon: 'hand-back-left-outline', drink: 2, social: 3, route: 'PreGameSettings', params: { nextGame: 'NeverHaveIEverGame' } },
  { key: 'SpinTheBottle', i18n: 'spinTheBottle', icon: 'bottle-wine-outline', drink: 3, social: 3, route: 'PreGameSettings', params: { nextGame: 'SpinTheBottle' } },
  { key: 'MaexchenGame', i18n: 'maexchen', icon: 'dice-multiple-outline', drink: 3, social: 1, route: 'MaexchenGame' },
  { key: 'Schoeneberg', i18n: 'schoeneberg', icon: 'swap-vertical', drink: 4, social: 1, route: 'Schoeneberg' },
  { key: 'Geheime Mission', i18n: 'secretMission', icon: 'incognito', drink: 2, social: 3, route: 'SecretMission' },
  { key: '6by6', i18n: 'sixBySix', icon: 'view-grid-outline', drink: 5, social: 1, route: 'SixBySixGame' },
  { key: 'PartyBoardGame', i18n: 'partyBoard', icon: 'map-marker-path', drink: 2, social: 3, route: 'AddPlayer', params: { nextGame: 'PartyBoardGame', showScales: false } },
];

// Kurze Zeile unter dem Namen
const TAGLINES = {
  de: {
    theOne: 'Aufgaben, Fragen und Regeln für alle',
    kingscup: 'Der Kartenklassiker, ganz ohne Karten',
    horseRace: 'Wettet Schlucke auf euer Pferd',
    manyQuestions: 'Gib das Handy der passenden Person',
    whoWould: 'Auf drei zeigen alle gleichzeitig',
    neverHaveIEver: 'Wer es schon getan hat, trinkt',
    spinTheBottle: 'Drehen, dann Wahrheit oder Pflicht',
    maexchen: 'Würfeln und bluffen',
    schoeneberg: 'Höher, niedriger oder gleich?',
    secretMission: 'Jede Person hat einen Geheimauftrag',
    sixBySix: '36 Karten, reihum aufdecken',
    partyBoard: 'Würfel-Brettspiel mit Challenges',
  },
  en: {
    theOne: 'Tasks, questions and rules for everyone',
    kingscup: 'The card classic, no cards needed',
    horseRace: 'Bet sips on your horse',
    manyQuestions: 'Pass the phone to whoever fits',
    whoWould: 'On three, everyone points',
    neverHaveIEver: 'If you have done it, you drink',
    spinTheBottle: 'Spin, then truth or dare',
    maexchen: 'Roll the dice and bluff',
    schoeneberg: 'Higher, lower or equal?',
    secretMission: 'Everyone gets a secret task',
    sixBySix: '36 cards, flip them in turn',
    partyBoard: 'Dice board game with challenges',
  },
};

// Einige Spiele haben ihren Text nicht in i18n oder unter anderem Schlüssel
const OVERRIDES = {
  de: {
    manyQuestions: { title: '100 Fragen', description: 'Eine Person liest die Aussage leise und gibt das Handy verdeckt an die Person weiter, auf die sie am besten passt. Die kann weitergeben oder annehmen. Wer annimmt, liest vor und trinkt.' },
    maexchen: { title: 'Mäxchen', description: 'Der Würfelbluff-Klassiker: verdeckt würfeln, eine Zahl ansagen, die höher ist als die letzte, und hoffen, dass niemand zweifelt. Das Handy ersetzt Würfel und Becher.' },
    schoeneberg: { title: 'Schöneberg', description: 'Höher, niedriger oder gleich? Legt Karten an die Reihen an. Drei Treffer in Folge, dann ist die nächste Person dran. Ein Fehler leert die Reihe, und du trinkst so viele Schlucke, wie Karten drin lagen.' },
    whoWould: { title: 'Wer würde am ehesten' },
    neverHaveIEver: { title: 'Ich hab noch nie' },
    secretMission: { title: 'Geheime Mission' },
  },
  en: {
    manyQuestions: { title: '100 Questions', description: 'One person reads the statement silently and passes the phone face down to whoever it fits best. They can pass it on or accept. Whoever accepts reads it aloud and drinks.' },
    maexchen: { title: 'Mäxchen', description: 'The classic dice bluff: roll in secret, announce a number higher than the last one and hope nobody doubts you. The phone replaces dice and cup.' },
    schoeneberg: { title: 'Schöneberg', description: 'Higher, lower or equal? Add cards to the rows. Three right in a row and it is the next person\'s turn. One mistake clears the row, and you drink one sip per card in it.' },
    whoWould: { title: 'Who Would Most Likely' },
    neverHaveIEver: { title: 'Never Have I Ever' },
    secretMission: { title: 'Secret Mission' },
  },
};

const Dots = ({ value }) => (
  <View style={styles.dots}>
    {[0, 1, 2, 3, 4].map((i) => (
      <View key={i} style={[styles.dot, i < value && styles.dotOn]} />
    ))}
  </View>
);

function MainMenu({ navigation }) {
  const { language } = useContext(VariablesContext);
  const { t } = useTranslation();
  const de = language === 'de';
  const { width } = useWindowDimensions();
  const columns = width >= 760 ? 2 : 1;
  const [selected, setSelected] = useState(null);

  const games = useMemo(() => {
    const copy = t('mainMenu.games') || {};
    const lang = de ? 'de' : 'en';
    return GAMES.map((g) => {
      const base = copy[g.i18n] || {};
      const o = OVERRIDES[lang][g.i18n] || {};
      return {
        ...g,
        title: o.title || base.title || g.key,
        description: o.description || base.description || '',
        tagline: TAGLINES[lang][g.i18n] || '',
      };
    });
  }, [t, de]);

  const start = useCallback((g) => {
    setSelected(null);
    navigation.navigate(g.route, g.params);
  }, [navigation]);

  return (
    <View style={[styles.root, { paddingTop: SAFE.top }]}>
      <ScrollView contentContainerStyle={[styles.scroll, { paddingTop: 16, paddingBottom: SAFE.bottom + 32 }]} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton} accessibilityLabel={de ? 'Zurück' : 'Back'} hitSlop={10}>
            <MaterialCommunityIcons name="chevron-left" size={28} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.brand}>PUBOLOGY</Text>
        </View>
        <Text style={styles.title}>{de ? 'Spiele' : 'Games'}</Text>
        <Text style={styles.subtitle}>
          {de ? 'Tippt auf ein Spiel, um zu sehen, wie es geht.' : 'Tap a game to see how it works.'}
        </Text>

        <TouchableOpacity style={styles.counter} onPress={() => navigation.navigate('DrinkCounter')} activeOpacity={0.85}>
          <View style={[styles.iconTile, styles.iconTileAccent]}>
            <MaterialCommunityIcons name="cup-outline" size={22} color={colors.onAccent} />
          </View>
          <View style={styles.rowText}>
            <Text style={styles.rowTitle}>{de ? 'Getränkezähler' : 'Drink counter'}</Text>
            <Text style={styles.rowTagline}>{de ? 'Eigene Getränke im Blick behalten' : 'Keep track of your own drinks'}</Text>
          </View>
          <MaterialCommunityIcons name="chevron-right" size={22} color={colors.faint} />
        </TouchableOpacity>

        <View style={[styles.grid, columns === 2 && styles.gridTwo]}>
          {games.map((g) => (
            <TouchableOpacity
              key={g.key}
              style={[styles.row, columns === 2 && styles.rowHalf]}
              onPress={() => setSelected(g)}
              activeOpacity={0.85}
            >
              <View style={styles.iconTile}>
                <MaterialCommunityIcons name={g.icon} size={22} color={colors.accent} />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle} numberOfLines={1}>{g.title}</Text>
                <Text style={styles.rowTagline} numberOfLines={1}>{g.tagline}</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={22} color={colors.faint} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity onPress={() => Linking.openURL(STORE_URL)} style={styles.rate} activeOpacity={0.7}>
          <MaterialCommunityIcons name="star-outline" size={16} color={colors.muted} />
          <Text style={styles.rateLabel}>{rateLabel(language)}</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={!!selected} transparent statusBarTranslucent navigationBarTranslucent animationType="fade" onRequestClose={() => setSelected(null)}>
        <Pressable style={styles.backdrop} onPress={() => setSelected(null)}>
          {selected ? (
            <Pressable style={[styles.sheet, { paddingBottom: SAFE.bottom + 20 }]} onPress={() => {}}>
              <View style={styles.sheetHandle} />
              <View style={styles.sheetHeader}>
                <View style={[styles.iconTile, styles.iconTileLarge]}>
                  <MaterialCommunityIcons name={selected.icon} size={28} color={colors.accent} />
                </View>
                <View style={styles.rowText}>
                  <Text style={styles.sheetTitle}>{selected.title}</Text>
                  <Text style={styles.rowTagline}>{selected.tagline}</Text>
                </View>
              </View>
              <View style={styles.metaRow}>
                <View style={styles.meta}>
                  <Text style={styles.metaLabel}>{de ? 'Trinklevel' : 'Drinking'}</Text>
                  <Dots value={selected.drink} />
                </View>
                <View style={styles.meta}>
                  <Text style={styles.metaLabel}>{de ? 'Kennenlernen' : 'Getting to know'}</Text>
                  <Dots value={selected.social} />
                </View>
              </View>
              <Text style={styles.sheetText}>{selected.description}</Text>
              <TouchableOpacity style={styles.startButton} onPress={() => start(selected)} activeOpacity={0.88}>
                <Text style={styles.startLabel}>{t('common.startGame')}</Text>
              </TouchableOpacity>
            </Pressable>
          ) : null}
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: 20, maxWidth: 1000, width: '100%', alignSelf: 'center' },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  backButton: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginLeft: -8 },
  brand: { color: colors.faint, fontFamily: fonts.extrabold, fontSize: 12, letterSpacing: 3 },
  title: { color: colors.text, fontFamily: fonts.extrabold, fontSize: 36, letterSpacing: -0.5 },
  subtitle: { color: colors.muted, fontFamily: fonts.medium, fontSize: 15, marginTop: 4, marginBottom: 20 },

  counter: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: colors.accentSoft, borderRadius: radius.lg, padding: 14, marginBottom: 20,
    borderWidth: 1, borderColor: 'rgba(224,142,60,0.35)',
  },
  grid: { gap: 10 },
  gridTwo: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10, columnGap: 0 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    backgroundColor: colors.card, borderRadius: radius.lg, padding: 14,
    borderWidth: 1, borderColor: colors.line,
  },
  rowHalf: { width: '49.2%' },
  iconTile: { width: 44, height: 44, borderRadius: 13, backgroundColor: colors.cardAlt, alignItems: 'center', justifyContent: 'center' },
  iconTileAccent: { backgroundColor: colors.accent },
  iconTileLarge: { width: 56, height: 56, borderRadius: 16 },
  rowText: { flex: 1, minWidth: 0 },
  rowTitle: { color: colors.text, fontFamily: fonts.bold, fontSize: 16.5 },
  rowTagline: { color: colors.muted, fontFamily: fonts.medium, fontSize: 13.5, marginTop: 2 },

  rate: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 24, paddingVertical: 8 },
  rateLabel: { color: colors.muted, fontFamily: fonts.semibold, fontSize: 13.5 },

  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  sheet: {
    backgroundColor: colors.card, borderTopLeftRadius: 28, borderTopRightRadius: 28,
    paddingHorizontal: 22, paddingTop: 10, borderTopWidth: 1, borderColor: colors.line,
    width: '100%', maxWidth: 640, alignSelf: 'center',
  },
  sheetHandle: { alignSelf: 'center', width: 40, height: 4, borderRadius: 2, backgroundColor: colors.line, marginBottom: 18 },
  sheetHeader: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  sheetTitle: { color: colors.text, fontFamily: fonts.extrabold, fontSize: 24 },
  metaRow: { flexDirection: 'row', gap: 12, marginTop: 18 },
  meta: { flex: 1, backgroundColor: colors.cardAlt, borderRadius: radius.md, paddingVertical: 10, paddingHorizontal: 12, gap: 6 },
  metaLabel: { color: colors.muted, fontFamily: fonts.semibold, fontSize: 12.5 },
  dots: { flexDirection: 'row', gap: 5 },
  dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.line },
  dotOn: { backgroundColor: colors.accent },
  sheetText: { color: colors.text, fontFamily: fonts.medium, fontSize: 15.5, lineHeight: 23, marginTop: 16, opacity: 0.92 },
  startButton: { marginTop: 22, height: 56, borderRadius: radius.lg, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  startLabel: { color: colors.onAccent, fontFamily: fonts.extrabold, fontSize: 17 },
});

export default MainMenu;
