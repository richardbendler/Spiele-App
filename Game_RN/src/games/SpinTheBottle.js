// Import necessary React and React Native modules
import React, { useState, useContext, useRef, useMemo, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Animated, Image, Dimensions, PanResponder } from 'react-native';
import { VariablesContext } from '../../VariablesContext';
import { deleteHashtags, shuffleArrayFisherYates } from './sublements/AdjustParamShape';
import InfoText from './sublements/InfoText';
import TutorialOverlay from './sublements/TutorialOverlay';
import { colors, fonts } from '../theme';
import { useTranslation } from '../i18n';
import { markContentSeen } from '../utils/contentMemory';
import { pickTuned } from '../utils/roundTuning';

// 0-9 Reglerwert -> 1-5 Inhalts-Stufe (2 Reglerschritte pro Stufe statt nur 3 grober Buckets).
const intensityCeilingFromSlider = (value) => {
  const clamped = Math.max(0, Math.min(9, Number(value) || 0));
  return Math.min(5, Math.ceil((clamped + 1) / 2));
};

// Main component for the Spin the Bottle game
const SpinTheBottle = ({ route }) => {
  const {
    language,
    tutorialEnabled,
    setTutorialEnabled,
    theOneSettings,
    setTheOneSettings,
    spinTheBottleTruths,
    spinTheBottleDares,
  } = useContext(VariablesContext);

  const truthPool = useMemo(() => {
    if (Array.isArray(spinTheBottleTruths) && spinTheBottleTruths.length > 0) {
      return spinTheBottleTruths;
    }
    if (Array.isArray(route.params?.textsWahrheitSpinTheBottle)) {
      return route.params.textsWahrheitSpinTheBottle;
    }
    return [];
  }, [spinTheBottleTruths, route.params?.textsWahrheitSpinTheBottle]);

  const darePool = useMemo(() => {
    if (Array.isArray(spinTheBottleDares) && spinTheBottleDares.length > 0) {
      return spinTheBottleDares;
    }
    if (Array.isArray(route.params?.textsPflichtSpinTheBottle)) {
      return route.params.textsPflichtSpinTheBottle;
    }
    return [];
  }, [spinTheBottleDares, route.params?.textsPflichtSpinTheBottle]);

  const textsWahrheitSpinTheBottle = useMemo(
    () => shuffleArrayFisherYates(truthPool),
    [truthPool]
  );
  const textsPflichtSpinTheBottle = useMemo(
    () => shuffleArrayFisherYates(darePool),
    [darePool]
  );

  const [randomSelection, setRandomSelection] = useState('initial'); // Entscheidung ob Schlucke, Wahrheit oder Pflicht
  const [outcome, setOutcome] = useState({ type: 'initial' });
  // Präziser (fraktionaler) Fortschritt für die Gating-Berechnung dieser Session. Die geteilte
  // Einstellung (theOneSettings.currentDrunkenness) wird nur gerundet zurückgeschrieben, da andere
  // Screens (z.B. PreGameSettings) den Wert als Array-Index für die Skalen-Beschriftung nutzen.
  const [drunkProgress, setDrunkProgress] = useState(() => {
    const start = Number(theOneSettings?.currentDrunkenness);
    return Number.isFinite(start) ? Math.max(0, Math.min(9, start)) : 4;
  });
  // PanResponder wird per useRef nur einmal erzeugt - sein Callback würde sonst den
  // drunkProgress-Wert vom allerersten Render einfrieren (Stale Closure). Ref immer aktuell halten.
  const drunkProgressRef = useRef(drunkProgress);
  useEffect(() => {
    drunkProgressRef.current = drunkProgress;
  }, [drunkProgress]);
  const [tutorialStep, setTutorialStep] = useState(0);
  const { t } = useTranslation();
  const copy = useMemo(() => {
    const value = t('spinTheBottleGame');
    return typeof value === 'object' && value !== null ? value : {};
  }, [t]);

  const displayedText = useMemo(() => {
    switch (outcome.type) {
      case 'initial':
        return copy.initialPrompt ?? '';
      case 'spinning':
        return '';
      case 'sips':
        return `${outcome.count} ${copy.sipsLabel ?? ""}`.trim();
      case 'truth': {
        const entry = outcome.entry;
        if (!entry) {
          return copy.truthLabel ?? '';
        }
        const textValue =
          language === 'en' && entry.content_en ? entry.content_en : entry.content;
        return `${copy.truthLabel ?? ""} ${textValue}`.trim();
      }
      case 'dare': {
        const entry = outcome.entry;
        if (!entry) {
          return copy.dareLabel ?? '';
        }
        const textValue =
          language === 'en' && entry.content_en ? entry.content_en : entry.content;
        return `${copy.dareLabel ?? ""} ${textValue}`.trim();
      }
      default:
        return '';
    }
  }, [outcome, copy, language]);

  const questionText = useMemo(() => deleteHashtags(displayedText || ''), [displayedText]);

  const drunkennessScale = useMemo(() => {
    const value = t('scales.drunkenness');
    return Array.isArray(value) ? value : [];
  }, [t]);
  const progressLabel = useMemo(() => {
    const current = Math.round(Math.max(0, Math.min(9, Number(theOneSettings?.currentDrunkenness) || 0)));
    const desired = Math.round(Math.max(0, Math.min(9, Number(theOneSettings?.desiredDrunkenness) || 0)));
    const currentLabel = drunkennessScale[current] ?? `${current}/9`;
    if (current >= desired) {
      return language === 'de' ? `Stimmung: ${currentLabel} (Ziel erreicht)` : `Mood: ${currentLabel} (goal reached)`;
    }
    const desiredLabel = drunkennessScale[desired] ?? `${desired}/9`;
    return language === 'de' ? `Stimmung: ${currentLabel} · Ziel: ${desiredLabel}` : `Mood: ${currentLabel} · Goal: ${desiredLabel}`;
  }, [theOneSettings?.currentDrunkenness, theOneSettings?.desiredDrunkenness, drunkennessScale, language]);
  // Ref variable for the rotation value of the bottle, initialized with 0
  const rotationValue = useRef(new Animated.Value(0)).current;
  // Ref variable for the last rotation position, initialized with 0
  const lastRotation = useRef(0);

  // Function to generate a random number of sips (between 1 and 5)
  function generateRandomSips() {
    return Math.floor(Math.random() * 5) + 1;
  }

  // Creating a PanResponder object to handle touch inputs
  const panResponder = useRef(
    PanResponder.create({
      // Function that determines whether this PanResponder should start responding to touch starts
      onStartShouldSetPanResponder: () => true,
      // Function called on touch start
      onPanResponderGrant: () => {
        // Stops any current animation of the bottle
        rotationValue.stopAnimation();
        // Sets the rotation offset to the current value of lastRotation
        rotationValue.setOffset(lastRotation.current);
        // Sets the rotation value to 0
        rotationValue.setValue(0);
      },
      // Function called on touch move (not used but could be useful for future enhancements)
      onPanResponderMove: Animated.event([null, { dx: rotationValue }], { useNativeDriver: false }),
      // Funktion, die bei Freigabe der Beruehrung aufgerufen wird
      onPanResponderRelease: (e, { vx }) => {
        // Beenden der aktuellen Animation und Festlegen des Offsets
        rotationValue.stopAnimation((currentValue) => {
          lastRotation.current = currentValue;
        });
        rotationValue.setOffset(lastRotation.current);
        rotationValue.setValue(0);
      
        setOutcome({ type: 'spinning' });

        // Starten der neuen Animation mit einem zufaelligen Endwert
        Animated.timing(rotationValue, {
          toValue: Math.random() * 360 * 30,  // Zufälliger Endwert für die Animation, multipliziert mit 5
          duration: Math.floor(Math.random() * (5000 - 3000 + 1)) + 3000,  // Zufaellige Dauer zwischen 3 und 5 Sekunden
          useNativeDriver: false,
        }).start(() => {

          // Nach Abschluss der Animation: Aktualisieren von lastRotation und Zuruecksetzen des Offsets und Werts
          lastRotation.current += rotationValue._value;
          rotationValue.setOffset(lastRotation.current);
          rotationValue.setValue(0);

          // Inhalts-Obergrenze: eine Frage/Aufgabe wird nur angeboten, wenn sie SOWOHL zum
          // "Touchy"-Regler ALS AUCH zum aktuellen Betrunkenheits-Fortschritt der Gruppe passt.
          const currentDrunkenness = drunkProgressRef.current;
          const desiredDrunkenness = Math.max(0, Math.min(9, Number(theOneSettings?.desiredDrunkenness ?? 6)));
          const touchy = Math.max(0, Math.min(9, Number(theOneSettings?.familiarity ?? 5)));

          const contentCeiling = Math.min(
            intensityCeilingFromSlider(touchy),
            intensityCeilingFromSlider(currentDrunkenness)
          );
          const eligibleTruths = textsWahrheitSpinTheBottle.filter((e) => (e.intensity ?? 1) <= contentCeiling);
          const eligibleDares = textsPflichtSpinTheBottle.filter((e) => (e.intensity ?? 1) <= contentCeiling);
          // Innerhalb der erlaubten Karten eher die, die nah an der Obergrenze liegen: bei
          // "Gewagt" kommen dann wirklich gewagte Aufgaben statt zufällig harmloser.
          const tunedTarget = 0.75;

          // Schlucke-Anteil richtet sich danach, wie weit die Gruppe noch vom Wunschziel entfernt
          // ist: große Lücke -> viele Schlucke, um aufzuholen. Ziel erreicht/überschritten ->
          // kaum noch Schlucke, dafür wieder "normalere" Wahrheit/Pflicht-Fragen.
          const gapRatio = Math.max(0, Math.min(1, (desiredDrunkenness - currentDrunkenness) / 9));
          const pSips = 0.15 + 0.55 * gapRatio; // 0.15 (Ziel erreicht) .. 0.70 (max. Lücke)
          const remaining = 1 - pSips;
          const pDareShare = Math.min(0.75, 0.35 + 0.03 * touchy);
          const pDare = remaining * pDareShare;
          const pTruth = Math.max(0.02, remaining - pDare);

          const weightedOptions = [
            { type: 'sips', weight: pSips },
            ...(eligibleTruths.length > 0 ? [{ type: 'truth', weight: Math.max(0.02, pTruth) }] : []),
            ...(eligibleDares.length > 0 ? [{ type: 'dare', weight: Math.max(0.02, pDare) }] : []),
          ];

          const totalWeight = weightedOptions.reduce((sum, entry) => sum + entry.weight, 0);
          let roll = Math.random() * (totalWeight || 1);
          let selected = weightedOptions[0]?.type || 'sips';
          for (const entry of weightedOptions) {
            if (roll <= entry.weight) {
              selected = entry.type;
              break;
            }
            roll -= entry.weight;
          }

          setRandomSelection(selected);

          switch (selected) {
            case 'sips': {  // Schlucke! Option
              const sips = generateRandomSips();
              setOutcome({ type: 'sips', count: sips });
              // Betrunkenheits-Fortschritt der Gruppe steigt mit jedem verteilten Schluck.
              // Praezise lokal fortschreiben, aber nur gerundet in die geteilte Einstellung
              // zurückschreiben (siehe Kommentar bei drunkProgress).
              const nextProgress = Math.max(0, Math.min(9, drunkProgressRef.current + sips * 0.15));
              drunkProgressRef.current = nextProgress;
              setDrunkProgress(nextProgress);
              setTheOneSettings((prev) => ({ ...prev, currentDrunkenness: Math.round(nextProgress) }));
              break;
            }
            case 'truth': {  // Wahrheit! Option
              // Bevorzugt eine Frage, die diese Person in diesem Spielmodus noch nie (oder am
              // laengsten nicht mehr) gesehen hat, statt rein zufaellig aus allen infrage
              // kommenden Fragen zu waehlen.
              const entry = pickTuned(eligibleTruths, { namespace: 'spinTheBottleTruth', getId: (e) => e.question_id, getIntensity: (e) => e.intensity ?? 1, target: tunedTarget });
              if (entry) {
                markContentSeen('spinTheBottleTruth', [entry.question_id]);
              }
              setOutcome({ type: 'truth', entry });
              break;
            }
            case 'dare': {  // Pflicht! Option
              const entry = pickTuned(eligibleDares, { namespace: 'spinTheBottleDare', getId: (e) => e.question_id, getIntensity: (e) => e.intensity ?? 1, target: tunedTarget });
              if (entry) {
                markContentSeen('spinTheBottleDare', [entry.question_id]);
              }
              setOutcome({ type: 'dare', entry });
              break;
            }
            default: {
              setOutcome({ type: 'sips', count: generateRandomSips() });
            }
          }
        });
      },
      
      
      

    })
  ).current; // Gets the current value of the ref

  const rotation = rotationValue.interpolate({
    inputRange: [-360, 360],
    outputRange: ['-360deg', '360deg']
  });

  const resultMeta = (() => {
    const de = language === 'de';
    switch (outcome.type) {
      case 'sips': {
        const n = outcome.count;
        return {
          chip: de ? 'Schlucke' : 'Sips',
          color: colors.accentLight,
          text: de ? `${n} ${n === 1 ? 'Schluck' : 'Schlucke'} trinken` : `Drink ${n} ${n === 1 ? 'sip' : 'sips'}`,
          big: true,
        };
      }
      case 'truth':
        return { chip: de ? 'Wahrheit' : 'Truth', color: '#4E9C95', text: entryText(outcome.entry) };
      case 'dare':
        return { chip: de ? 'Pflicht' : 'Dare', color: colors.red, text: entryText(outcome.entry) };
      case 'spinning':
        return { chip: null, color: colors.line, text: de ? 'Die Flasche dreht sich …' : 'The bottle is spinning …', muted: true };
      default:
        return { chip: null, color: colors.line, text: copy.initialPrompt ?? '', muted: true };
    }
  })();

  function entryText(entry) {
    if (!entry) return '';
    const value = language === 'en' && entry.content_en ? entry.content_en : entry.content;
    return deleteHashtags(value || '');
  }

  return (
    <View style={styles.background}>
      <View style={styles.tableWrap}>
        <View style={styles.table} {...panResponder.panHandlers}>
          <View style={styles.tableInner} />
          <Animated.View style={{ transform: [{ rotate: rotation }] }}>
            <Image source={require('../../assets/images/bottles/bottle_003.png')} style={styles.bottle} />
          </Animated.View>
        </View>
      </View>

      <View style={[styles.resultCard, { borderColor: resultMeta.color }]}>
        {resultMeta.chip ? (
          <View style={[styles.chip, { backgroundColor: resultMeta.color }]}>
            <Text style={styles.chipText}>{resultMeta.chip.toUpperCase()}</Text>
          </View>
        ) : null}
        <Text
          android_hyphenationFrequency="normal"
          style={[
            styles.resultText,
            resultMeta.big && styles.resultTextBig,
            resultMeta.muted && styles.resultTextMuted,
          ]}
        >
          {resultMeta.text}
        </Text>
      </View>

      <InfoText header={copy.infoHeader ?? 'Spin the Bottle!'} rules={copy.rules ?? ''} />
      <TutorialOverlay
        visible={tutorialEnabled}
        steps={[
          { text: language === 'de' ? 'Legt das Handy in die Mitte auf den Tisch. Dreht die Flasche mit dem Finger (Tippen reicht auch).' : 'Place the phone in the middle on the table. Spin the bottle with your finger (tapping works too).', placement: 'top' },
          { text: language === 'de' ? 'Auf wen der Flaschenhals zeigt, macht die Aufgabe unten: Schlucke, Wahrheit oder Pflicht.' : 'Whoever the neck points to does the task below: sips, truth or dare.', placement: 'bottom' },
        ]}
        stepIndex={tutorialStep}
        onNext={() => setTutorialStep((s) => Math.min(1, s + 1))}
        onClose={() => setTutorialEnabled(false)}
      />
    </View>
  );
};

const { width, height } = Dimensions.get('window');
const TABLE = Math.min(width - 40, height * 0.46);

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingTop: 84,
  },
  tableWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
  },
  table: {
    width: TABLE,
    height: TABLE,
    borderRadius: TABLE / 2,
    backgroundColor: colors.felt,
    borderWidth: 10,
    borderColor: '#3B2A1F',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.45,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  tableInner: {
    position: 'absolute',
    width: TABLE * 0.78,
    height: TABLE * 0.78,
    borderRadius: TABLE,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  bottle: {
    width: TABLE * 0.3,
    height: TABLE * 0.68,
    resizeMode: 'contain',
  },
  resultCard: {
    flex: 1,
    marginHorizontal: 18,
    marginTop: 12,
    marginBottom: 28,
    borderRadius: 4,
    borderWidth: 1.5,
    backgroundColor: colors.card,
    paddingHorizontal: 24,
    paddingTop: 52,
    paddingBottom: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chip: { position: 'absolute', top: 18, left: 18, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 4 },
  chipText: { fontFamily: fonts.extrabold, fontSize: 12, letterSpacing: 0.8, color: colors.onAccent },
  resultText: {
    fontFamily: fonts.bold,
    fontSize: 22,
    lineHeight: 30,
    color: colors.text,
    textAlign: 'center',
  },
  resultTextBig: { fontFamily: fonts.extrabold, fontSize: 32, lineHeight: 40 },
  resultTextMuted: { color: colors.muted, fontSize: 18, lineHeight: 26, fontFamily: fonts.semibold },
});

export default SpinTheBottle;
