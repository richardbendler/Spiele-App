import React, { useState, useContext, useMemo, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet , Animated, Easing } from 'react-native';

import { appStyles } from '../../styles';
import InfoText from './sublements/InfoText';
import InfoHint from './sublements/InfoHint';
import TutorialOverlay from './sublements/TutorialOverlay';
import { VariablesContext } from '../../VariablesContext';

import { replaceHashtagsWithoutDuplicates } from './sublements/AdjustParamShape';
import HandleFeedback from './sublements/HandleFeedBack';
import { useTranslation } from '../i18n';
import { manyQuestionsSampleTexts } from '../data/manyQuestionsTexts';
import { markContentSeen } from '../utils/contentMemory';
import { buildTunedDeck } from '../utils/roundTuning';

const ManyQuestionsGame = () => {
  const [gameEnded, setGameEnded] = useState(false);

  const {
    language,
    players,
    manyQuestions: manyQuestionsContext,
    tutorialEnabled,
    setTutorialEnabled,
    theOneSettings,
  } = useContext(VariablesContext);
  const { t } = useTranslation();
  const copy = useMemo(() => t('manyQuestions'), [t]);
  // Jede Runde wird neu gemischt, passend zu den Reglern und zu dem, was auf diesem Gerät schon
  // gespielt wurde (vorher stand die Reihenfolge für die ganze App-Sitzung fest).
  const [round, setRound] = useState(0);
  const questions = useMemo(() => {
    const source = Array.isArray(manyQuestionsContext) && manyQuestionsContext.length > 0
      ? manyQuestionsContext
      : manyQuestionsSampleTexts;
    return buildTunedDeck(source, {
      namespace: 'manyQuestions',
      settings: theOneSettings,
      getId: (q) => q?.question_id,
      getIntensity: (q) => q?.spice ?? 1,
      getDepth: (q) => q?.depth ?? 1,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [manyQuestionsContext, theOneSettings, round]);

  const [questionIndex, setQuestionIndex] = useState(0);
  const [tutorialStep, setTutorialStep] = useState(0);
  const revealAnim = React.useRef(new Animated.Value(0)).current;
  const [contentVisible, setContentVisible] = useState(false);

  useEffect(() => {
    setQuestionIndex(0);
    setGameEnded(false);
  }, [questions]);

  const currentQuestion = questions.length > 0 ? questions[questionIndex] : null;

  useEffect(() => {
    if (currentQuestion?.question_id !== undefined) {
      markContentSeen('manyQuestions', [currentQuestion.question_id]);
    }
  }, [currentQuestion]);

  const questionText = currentQuestion
    ? replaceHashtagsWithoutDuplicates(
        language === 'en' && currentQuestion.content_en
          ? currentQuestion.content_en
          : currentQuestion.content,
        { players, language },
      )
    : '';

  const showNextQuestion = () => {
    if (!questions || questions.length === 0) {
      return;
    }

    if (questionIndex < questions.length - 1) {
      setQuestionIndex(questionIndex + 1);
    } else {
      setGameEnded(true);
    }
  };

  useEffect(() => {
    setContentVisible(false);
    revealAnim.setValue(0);
    Animated.timing(revealAnim, { toValue: 1, duration: 350, easing: Easing.out(Easing.ease), useNativeDriver: true }).start(() => setContentVisible(true));
  }, [questionIndex, revealAnim]);

  if (gameEnded) {
    return (
      <TouchableOpacity activeOpacity={0.9} onPress={() => setRound((r) => r + 1)} style={styles.winnerScreen}>
        <View style={{ width: '90%' }}>
          <Text style={styles.winnerText}>{copy.end}</Text>
          <Text style={[styles.winnerText, { fontSize: 18, marginTop: 18, opacity: 0.8 }]}>
            {language === 'de' ? 'Tippen für eine neue Runde' : 'Tap for a new round'}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.background}>
      <View style={appStyles.completeScreenGameContainer}>
        <View style={appStyles.gameContainer}>
          
          <View style={styles.questionArea}>
            <Animated.View style={[styles.cardBox, { borderColor: '#E0553B' }, { opacity: revealAnim, transform: [{ scale: revealAnim.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] }) }] }]}>
                <View style={[styles.chip, { backgroundColor: '#E0553B' }]}>
                  <Text style={styles.chipText}>{language === 'de' ? '100 Fragen' : '100 Questions'}</Text>
                </View>
              {contentVisible ? (
                <Text android_hyphenationFrequency="normal" style={styles.questionText}>{questionText || copy.end}</Text>
              ) : null}
              <Text style={styles.cardHint}>
                {language === 'de'
                  ? 'Still lesen, dann das Handy verdeckt der Person geben, auf die es am besten passt.'
                  : 'Read it silently, then pass the phone face down to whoever it fits best.'}
              </Text>
            </Animated.View>
          </View>
          <TouchableOpacity onPress={showNextQuestion} style={[appStyles.gameActionButton, styles.nextButton]}>
            <Text style={appStyles.gameActionButtonText}>{language === 'de' ? 'Nächste Karte' : 'Next card'}</Text>
          </TouchableOpacity>
        </View>
        <HandleFeedback texts={questions} textsIndex={questionIndex} table={'game_klassiker_questions'} />

        <InfoText header={copy.infoTitle} rules={copy.rules} />
        <InfoHint />
        {/** Regeln-Button entfernt (Tutorials ersetzen ihn) */}
        <TutorialOverlay
          visible={tutorialEnabled}
          steps={[
            { text: language === 'de' ? 'Lies die Aussage still. Gib das Handy verdeckt an die Person, zu der sie am besten passt. Die darf es weitergeben, wenn es zu jemand anderem besser passt.' : 'Read the statement silently. Pass the phone face down to whoever it fits best. They may pass it on if it fits someone else better.', placement: 'top' },
            { text: language === 'de' ? 'Wer das Handy behält, liest laut vor, trinkt und zieht die nächste Karte.' : 'Whoever keeps the phone reads it aloud, drinks and draws the next card.', placement: 'bottom' },
          ]}
          stepIndex={tutorialStep}
          onNext={() => setTutorialStep((s) => Math.min(1, s + 1))}
          onClose={() => setTutorialEnabled(false)}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardHint: { position: 'absolute', bottom: 18, left: 24, right: 24, textAlign: 'center', fontFamily: 'Barlow_500Medium', fontSize: 13, lineHeight: 18, color: '#ABA497' },
  chip: { position: 'absolute', top: 18, left: 18, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 4 },
  chipText: { color: '#FFFFFF', fontFamily: 'BarlowCondensed_800ExtraBold', fontSize: 13, letterSpacing: 0.4, textTransform: 'uppercase' },
  nextButton: { alignSelf: 'stretch', marginHorizontal: 18, marginTop: 8, marginBottom: 8, height: 58, paddingVertical: 0 },
  background: {
    flex: 1,
    backgroundColor: '#171614',
  },
  winnerScreen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#171614',
    alignContent: 'center',
  },
  winnerText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#D84315',
    marginBottom: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
    textAlign: 'center',
  },
  questionArea: {
    flex: 1,
    width: '100%',
    paddingTop: 84,
    paddingHorizontal: 18,
    paddingBottom: 8,
  },
  questionText: {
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
});

export default ManyQuestionsGame;
