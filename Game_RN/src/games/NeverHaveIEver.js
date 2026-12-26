import React, { useMemo, useState, useContext } from 'react';
import { View, Text, TouchableOpacity, ImageBackground, StyleSheet ,Animated, Easing } from 'react-native';
import { appStyles } from '../../styles';
import InfoText from './sublements/InfoText';
import TutorialOverlay from './sublements/TutorialOverlay';
import InfoHint from './sublements/InfoHint';
import { VariablesContext } from '../../VariablesContext';
import { useTranslation } from '../i18n';
import { askForRatingIfEligible } from '../utils/rating';
import { markContentSeen } from '../utils/contentMemory';
import { buildTunedDeck } from '../utils/roundTuning';

// Eigener Namespace, da derselbe never-have-i-ever-Pool auch innerhalb des allgemeinen
// "The One"-Shuffles auftaucht (siehe contentMemory.js).
const NAMESPACE = 'theOne:never-have-i-ever';
const getPromptId = (entry) => entry?.content;
// Stapel passend zu den drei Reglern (siehe utils/roundTuning.js)
const makeDeck = (source, settings) =>
  buildTunedDeck(source, {
    namespace: NAMESPACE,
    settings,
    getId: getPromptId,
    getIntensity: (p) => p?.metadata?.recommendedDrunkLevel,
    getDepth: (p) => p?.metadata?.familiarityFloor,
  });

const NeverHaveIEverGame = () => {
  const { tutorialEnabled, setTutorialEnabled, neverHaveIEverPrompts, theOneSettings } = useContext(VariablesContext);
  const { t, language } = useTranslation();

  const copy = useMemo(() => t('neverHaveIEver'), [t]);

  const deckSource = useMemo(() => (Array.isArray(neverHaveIEverPrompts) ? neverHaveIEverPrompts : []), [neverHaveIEverPrompts]);
  const [deck, setDeck] = useState(() => makeDeck(deckSource, theOneSettings));
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(0);
  const revealAnim = React.useRef(new Animated.Value(0)).current;
  const [contentVisible, setContentVisible] = useState(false);

  // Beim ersten Anzeigen steht der Stapel schon (useState oben). Ein zweiter Aufbau hier würde
  // eine nie gezeigte Karte als gesehen merken.
  const firstBuild = React.useRef(true);
  React.useEffect(() => {
    if (firstBuild.current) {
      firstBuild.current = false;
      setFinished(deckSource.length === 0);
      return;
    }
    setDeck(makeDeck(deckSource, theOneSettings));
    setIndex(0);
    setFinished(deckSource.length === 0);
  }, [deckSource, theOneSettings]);

  const currentCard = finished ? null : deck[index] ?? null;
  const statementText = currentCard ? (language === 'en' ? currentCard.content_en : currentCard.content) : '';

  React.useEffect(() => {
    const id = getPromptId(currentCard);
    if (id) {
      markContentSeen(NAMESPACE, [id]);
    }
  }, [currentCard]);

  React.useEffect(() => {
    if (finished) {
      setContentVisible(false);
      return;
    }
    setContentVisible(false);
    revealAnim.setValue(0);
    Animated.timing(revealAnim, { toValue: 1, duration: 350, easing: Easing.out(Easing.ease), useNativeDriver: true }).start(() => setContentVisible(true));
  }, [index, finished, revealAnim]);

  const advance = () => {
    if (finished) {
      setDeck(makeDeck(deckSource, theOneSettings));
      setIndex(0);
      setFinished(deckSource.length === 0);
      return;
    }

    if (index < deck.length - 1) {
      setIndex((prev) => prev + 1);
      return;
    }

    setFinished(true);
    // Nach Spielende ggf. Bewertungs-Popup anzeigen
    askForRatingIfEligible(language);
  };

  const buttonLabel = finished ? copy.restart : (language === 'de' ? 'Nächste Karte' : 'Next card');

  return (
    <View style={{ flex: 1, backgroundColor: '#171614' }}>
      <View style={appStyles.completeScreenGameContainer}>
        <View style={appStyles.gameContainer}>
          {finished ? (
            <View style={styles.finishedCard}>
              <Text style={styles.finishedText}>{copy.end}</Text>
            </View>
          ) : (
            <View style={styles.statementWrapper}>
              <Animated.View style={[styles.cardBox, { borderColor: '#FF9F1C' }, { opacity: revealAnim, transform: [{ scale: revealAnim.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] }) }] }]}>
                <View style={[styles.chip, { backgroundColor: '#FF9F1C' }]}>
                  <Text style={styles.chipText}>{language === 'de' ? 'Ich hab noch nie' : 'Never have I ever'}</Text>
                </View>
                {contentVisible ? (
                  <Text android_hyphenationFrequency="normal" style={styles.statementText}>{statementText}</Text>
                ) : null}
              </Animated.View>
            </View>
          )}

          <TouchableOpacity onPress={advance} style={[appStyles.gameActionButton, styles.nextButton]}>
            <Text style={appStyles.gameActionButtonText}>{buttonLabel}</Text>
          </TouchableOpacity>
        </View>

        <InfoText header={copy.infoTitle} rules={copy.info} />
        {/** Regeln-Button entfernt (Tutorials ersetzen ihn) */}
        <InfoHint />
        <TutorialOverlay
          visible={tutorialEnabled}
          steps={[
            { text: language === 'de' ? 'Hier steht die aktuelle Aussage. Lest sie laut vor.' : 'This is the current statement. Read it aloud.', placement: 'top' },
            { text: language === 'de' ? 'Tippe hier für die nächste Karte.' : 'Tap here for the next card.', placement: 'bottom' },
            { text: language === 'de' ? 'Viel Spaß und eskaliert nicht zu doll.' : 'Have fun and do not overdo it.', placement: 'bottom' },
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
  chip: { position: 'absolute', top: 18, left: 18, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 4 },
  chipText: { color: '#FFFFFF', fontFamily: 'BarlowCondensed_800ExtraBold', fontSize: 13, letterSpacing: 0.4, textTransform: 'uppercase' },
  nextButton: { alignSelf: 'stretch', marginHorizontal: 18, marginTop: 8, marginBottom: 8, height: 58, paddingVertical: 0 },
  statementWrapper: {
    flex: 1,
    width: '100%',
    paddingTop: 84,
    paddingHorizontal: 18,
    paddingBottom: 8,
  },
  statementText: {
    textAlign: 'center',
    fontSize: 24,
    lineHeight: 32,
    color: '#F3EEE3',
    fontFamily: 'Barlow_700Bold',
    backgroundColor: 'transparent',
    textShadowColor: 'transparent',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 0,
    includeFontPadding: false,
  },
  cardBox: {
    flex: 1,
    width: '100%',
    maxWidth: 640,
    maxHeight: 620,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 56,
    backgroundColor: '#201F1C',
    borderRadius: 4,
    borderWidth: 1.5,
  },
  finishedCard: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  finishedText: {
    textAlign: 'center',
    fontSize: 26,
    lineHeight: 34,
    color: 'white',
    fontFamily: 'Barlow_700Bold',
    textShadowColor: 'transparent',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 0,
  },
});

export default NeverHaveIEverGame;
