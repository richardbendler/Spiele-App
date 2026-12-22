import React, { useState, useContext, useMemo, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Easing,
  StyleSheet,
  ScrollView,
} from 'react-native';
import InfoText from './sublements/InfoText';
import { VariablesContext } from '../../VariablesContext';
import { useTranslation } from '../i18n';

import { buildTheOneDeck } from './sublements/theOneDeckBuilder';
import HandleFeedback from './sublements/HandleFeedBack';
import { markContentSeen } from '../utils/contentMemory';
import PromptRenderer from './sublements/PromptRenderer';
import {
  CATEGORY_COLOR_DEFS,
  CATEGORY_KEY_SEQUENCE,
  pickPaletteColor,
  getCategoryColor,
  normalizeCategoryKey,
} from '../utils/categoryColors';

const buildWheelPools = (rawPrompts = []) => {
  const map = new Map();
  rawPrompts.forEach((entry) => {
    const pool = entry?.pool;
    const key = normalizeCategoryKey(pool?.key);
    if (key && !map.has(key)) {
      map.set(key, { ...pool, key });
    }
  });
  const poolColorMap = {};
  const wheelPools = [];

  CATEGORY_COLOR_DEFS.forEach((def) => {
    const pool = map.get(def.key);
    if (!pool) {
      return;
    }
    const color = def.color;
    const enrichedPool = { ...pool, color };
    poolColorMap[def.key] = color;
    wheelPools.push(enrichedPool);
    map.set(def.key, enrichedPool);
  });

  const extraKeys = Array.from(map.keys()).filter(
    (key) => !CATEGORY_KEY_SEQUENCE.includes(key)
  );
  extraKeys.forEach((key, index) => {
    const pool = map.get(key);
    if (!pool) {
      return;
    }
    const color = getCategoryColor(key, index);
    const enrichedPool = { ...pool, color };
    poolColorMap[key] = color;
    wheelPools.push(enrichedPool);
    map.set(key, enrichedPool);
  });

  rawPrompts.forEach((entry) => {
    const key = normalizeCategoryKey(entry?.pool?.key);
    if (key && poolColorMap[key] && entry?.pool) {
      entry.pool = {
        ...entry.pool,
        key,
        color: poolColorMap[key],
      };
    }
  });

  return { wheelPools, poolColorMap };
};

// Vorspann, den das Kategorie-Etikett schon zeigt („Regel: …“, „Abstimmung: …“). „Nicht vorlesen“
// bleibt stehen, weil es eine Anweisung an die Person mit dem Handy ist.
const REDUNDANT_PREFIX = /^(Regel|Rule|Abstimmung|Vote|Kategorie|Category|Challenge|Chug|Mutprobe|Herausforderung|Mini-[Cc]ompetition|Battle|1v1|Schätzen|Estimate|Erklären|Explain|Quiz|Reimrunde|Rhyme round|Shot|Solo [Mm]ime|Team [Cc]harades|Fake News)\s*:\s*/;

const stripRedundantPrefix = (text) => {
  if (typeof text !== 'string') return '';
  const stripped = text
    .replace(REDUNDANT_PREFIX, '')
    // Duellkarten bekommen „Duell: A vs. B — “ vorangestellt, danach steht oft noch ein Vorspann
    .replace(/(—\s*)(Mini-[Cc]ompetition|1v1|Challenge|Battle|Herausforderung)\s*:\s*/, '$1');
  return stripped.length > 0 ? stripped.charAt(0).toUpperCase() + stripped.slice(1) : text;
};

const mentionsDrinking = (text) => /trink|schluck|nipp|drink|sip/i.test(text || '');

const buildDisplayText = (entry, language, startingPlayer) => {
  if (!entry) {
    return '';
  }

  const rawText = language === 'en' && entry.content_en ? entry.content_en : entry.content;
  const baseText = stripRedundantPrefix(rawText);
  const en = language === 'en';
  const starter = startingPlayer ? (en ? `${startingPlayer} starts. ` : `${startingPlayer} fängt an. `) : '';

  switch (entry.pool?.id) {
    case 2:
    case 3:
      return `#! ${baseText}`;
    case 5: {
      // Die meisten Kategoriekarten enthalten die Trinkregel schon selbst
      if (mentionsDrinking(baseText)) {
        return starter + baseText;
      }
      const topic = baseText.replace(/\.+$/, '');
      return starter + (en
        ? `Go around naming ${topic}. Whoever hesitates, repeats or draws a blank drinks.`
        : `Zählt reihum ${topic} auf. Wer zögert, etwas doppelt nennt oder nichts mehr weiß, trinkt.`);
    }
    case 6:
      return starter + baseText;
    default:
      return baseText;
  }
};

const PicoloGame = ({ route }) => {
  const { t, language } = useTranslation();
  const {
    players,
    theOneSettings,
    theOnePrompts,
    approvedTheOnePrompts,
  } = useContext(VariablesContext);
  const copy = useMemo(() => t('picoloGame'), [t]);

  const rawPrompts = useMemo(() => {
    const routeData = route.params?.theOneData;
    if (Array.isArray(routeData) && routeData.length > 0) {
      return routeData;
    }
    if (Array.isArray(approvedTheOnePrompts) && approvedTheOnePrompts.length > 0) {
      return [...approvedTheOnePrompts];
    }
    return Array.isArray(theOnePrompts) ? theOnePrompts : [];
  }, [route.params?.theOneData, theOnePrompts, approvedTheOnePrompts]);
  const { wheelPools, poolColorMap } = useMemo(() => buildWheelPools(rawPrompts), [rawPrompts]);
  const [deckRound, setDeckRound] = useState(0);
  const questions = useMemo(
    () => buildTheOneDeck(rawPrompts, theOneSettings, { players, language }),
    // deckRound: neuer Stapel, wenn der alte durchgespielt ist
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rawPrompts, theOneSettings, players, deckRound]
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    setCurrentIndex(0);
  }, [questions]);

  const hasQuestions = questions.length > 0;
  const currentQuestion = hasQuestions ? questions[currentIndex] : null;
  const currentPoolKey = currentQuestion?.pool?.key;

  useEffect(() => {
    if (currentQuestion?.content) {
      markContentSeen('theOne', [currentQuestion.content]);
    }
  }, [currentQuestion]);

  // Neue Karte: kurz von unten einblenden
  useEffect(() => {
    if (!hasQuestions) return;
    cardAnim.setValue(0);
    Animated.timing(cardAnim, {
      toValue: 1,
      duration: 320,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [hasQuestions, currentIndex, cardAnim]);

  const categoryLabel =
    currentQuestion?.pool?.label?.[language] ?? currentQuestion?.pool?.label?.de ?? '';
  const displayCategoryLabel =
    typeof categoryLabel === 'string' && categoryLabel.trim().length > 0
      ? categoryLabel
      : language === 'de'
        ? 'Kategorie'
        : 'Category';
  // Determine a random starting player for round-robin style prompts (Category/Rhyme)
  const startingPlayerName = useMemo(() => {
    if (!currentQuestion || !Array.isArray(players) || players.length === 0) return null;
    const poolId = currentQuestion?.pool?.id;
    if (poolId !== 5 && poolId !== 6) return null;
    const idx = Math.floor(Math.random() * players.length);
    const candidate = players[idx];
    return candidate && typeof candidate.name === 'string' && candidate.name.trim().length > 0
      ? candidate.name
      : null;
  }, [currentIndex, players, currentQuestion?.pool?.id]);

  const cardText = currentQuestion ? buildDisplayText(currentQuestion, language, startingPlayerName) : '';
  const resolveBackgroundColor = () => {
    if (!currentPoolKey) {
      return (
        currentQuestion?.pool?.color ||
        (wheelPools.length > 0 ? wheelPools[0]?.color : null) ||
        '#2F4F4F'
      );
    }
    if (currentPoolKey && poolColorMap[currentPoolKey]) {
      return poolColorMap[currentPoolKey];
    }
    if (currentQuestion?.pool?.color) {
      return currentQuestion.pool.color;
    }
    const fallbackIndex = wheelPools.findIndex((entry) => entry?.key === currentPoolKey);
    if (fallbackIndex >= 0) {
      return wheelPools[fallbackIndex]?.color || pickPaletteColor(fallbackIndex);
    }
    if (wheelPools.length > 0) {
      return wheelPools[0]?.color || pickPaletteColor(0);
    }
    return '#2F4F4F';
  };
  const backgroundColor = resolveBackgroundColor();

  const showNextQuestion = () => {
    if (!hasQuestions) {
      return;
    }
    if (currentIndex + 1 >= questions.length) {
      setDeckRound((r) => r + 1);
      return;
    }
    setCurrentIndex(currentIndex + 1);
  };

  const requireDrinkingPlayers = Boolean(currentQuestion?.metadata?.drinkInvolved);

  const nextButtonLabel =
    typeof copy?.nextButton === 'string'
      ? copy.nextButton
      : language === 'de'
        ? 'Nächste Karte'
        : 'Next card';
  const infoText = copy?.rules ?? t('theOne.info');
  const noPromptMessage = t('theOne.noEligiblePrompt');
  const accent = backgroundColor;
  const cardStyle = {
    opacity: cardAnim,
    transform: [
      { translateY: cardAnim.interpolate({ inputRange: [0, 1], outputRange: [28, 0] }) },
      { scale: cardAnim.interpolate({ inputRange: [0, 1], outputRange: [0.97, 1] }) },
    ],
  };

  return (
    <View style={styles.root}>
      <View style={styles.stage}>
        {hasQuestions ? (
          <Animated.View style={[styles.card, { borderColor: accent }, cardStyle]}>
            <View style={[styles.cardBand, { backgroundColor: accent }]} />
            <View style={styles.cardHead}>
              <View style={[styles.chip, { backgroundColor: accent }]}>
                <Text style={styles.chipText} numberOfLines={1}>{displayCategoryLabel}</Text>
              </View>
            </View>
            <ScrollView
              style={styles.cardScroll}
              contentContainerStyle={styles.cardBody}
              showsVerticalScrollIndicator={false}
            >
              <PromptRenderer
                key={currentIndex}
                prompt={currentQuestion}
                language={language}
                players={players}
                settings={theOneSettings}
                defaultText={cardText}
                requireDrinkingPlayers={requireDrinkingPlayers}
              />
            </ScrollView>
          </Animated.View>
        ) : (
          <Text style={styles.revealHint}>{noPromptMessage}</Text>
        )}
      </View>

      {hasQuestions ? (
        <View style={styles.footer}>
          <TouchableOpacity onPress={showNextQuestion} style={styles.nextButton} activeOpacity={0.88}>
            <Text style={styles.nextLabel}>{nextButtonLabel}</Text>
          </TouchableOpacity>
          <HandleFeedback texts={questions} textsIndex={currentIndex} table={'game_klassiker_questions'} />
        </View>
      ) : null}

      <InfoText header={copy?.infoTitle ?? 'Picology'} rules={infoText} />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#1C1714' },
  stage: { flex: 1, paddingHorizontal: 18, paddingTop: 84, paddingBottom: 8, justifyContent: 'center' },
  card: {
    flex: 1,
    maxHeight: 620,
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    backgroundColor: '#26201B',
    borderRadius: 28,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  cardBand: { height: 6, width: '100%', opacity: 0.95 },
  cardHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 16,
    gap: 12,
  },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, flexShrink: 1 },
  chipText: { color: '#FFFFFF', fontFamily: 'Manrope_800ExtraBold', fontSize: 13, letterSpacing: 0.4, textTransform: 'uppercase' },
  counter: { color: '#6E6258', fontFamily: 'Manrope_600SemiBold', fontSize: 13 },
  cardScroll: { flex: 1 },
  cardBody: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 8, paddingVertical: 16 },
  footer: { paddingHorizontal: 18, paddingBottom: 6, alignItems: 'center' },
  nextButton: {
    width: '100%',
    maxWidth: 640,
    height: 58,
    borderRadius: 20,
    backgroundColor: '#E08E3C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextLabel: { color: '#1C1714', fontFamily: 'Manrope_800ExtraBold', fontSize: 18 },
  revealHint: {
    color: '#A89A8C',
    fontSize: 16,
    fontFamily: 'Manrope_500Medium',
    textAlign: 'center',
    lineHeight: 23,
    paddingHorizontal: 24,
  },
});

export default PicoloGame;
