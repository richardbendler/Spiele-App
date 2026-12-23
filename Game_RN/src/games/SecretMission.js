import React, { useContext, useMemo, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Easing } from 'react-native';
import { appStyles } from '../../styles';
import InfoText from './sublements/InfoText';
import TutorialOverlay from './sublements/TutorialOverlay';
import { GameIcon } from '../components/GameIcons';
import { VariablesContext } from '../../VariablesContext';
import { useTranslation } from '../i18n';
import { secretMissions } from '../data/secretMissions';
import { orderBySeenPriority, markContentSeen } from '../utils/contentMemory';

const NAMESPACE = 'secretMissions';
const getMissionId = (entry) => entry?.id;

const SecretMission = () => {
  const { tutorialEnabled, setTutorialEnabled } = useContext(VariablesContext);
  const { t, language } = useTranslation();
  const copy = useMemo(() => t('secretMission') || {}, [t]);

  const [deck, setDeck] = useState(() => orderBySeenPriority(NAMESPACE, secretMissions, getMissionId));
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [finished, setFinished] = useState(false);

  const flip = useRef(new Animated.Value(0)).current; // 0 = front, 1 = back
  const spin = flip.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const spinBack = flip.interpolate({ inputRange: [0, 1], outputRange: ['180deg', '360deg'] });
  const frontOpacity = flip.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 0, 0] });
  const backOpacity = flip.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, 0, 1] });

  const frontPulse = useRef(new Animated.Value(0)).current;
  React.useEffect(() => {
    if (!revealed) {
      const loop = Animated.loop(
        Animated.sequence([
          Animated.timing(frontPulse, { toValue: 1, duration: 900, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
          Animated.timing(frontPulse, { toValue: 0, duration: 900, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        ]),
      );
      loop.start();
      return () => loop.stop();
    }
  }, [revealed, frontPulse]);
  const pulseScale = frontPulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.04] });

  const mission = finished ? null : deck[index] ?? null;
  const missionText = mission ? (language === 'en' ? mission.en : mission.de) : '';
  const [tutorialStep, setTutorialStep] = useState(0);

  React.useEffect(() => {
    const id = getMissionId(mission);
    if (id !== undefined) {
      markContentSeen(NAMESPACE, [id]);
    }
  }, [mission]);

  const labels = useMemo(() => {
    return {
      title: language === 'de' ? 'Geheime Mission' : 'Secret Mission',
      reveal: copy.reveal || (language === 'de' ? 'Aufdecken' : 'Reveal'),
      hide: copy.hide || (language === 'de' ? 'Verstecken' : 'Hide'),
      next: copy.next || (language === 'de' ? 'Nächste Mission' : 'Next mission'),
      end: copy.end || (language === 'de' ? 'Ihr habt alle Missionen gesehen!' : 'You reached the end!'),
      infoHeader: copy.infoTitle || (language === 'de' ? 'Geheime Mission' : 'Secret Mission'),
      info:
        copy.info ||
        (language === 'de'
          ? 'Einigt euch vorher auf einen Einsatz, zum Beispiel: Wer seine Mission schafft, bekommt von den anderen ein Getränk ausgegeben.\n\nDann nimmt jede Person reihum das Handy, deckt ihre Mission auf, merkt sie sich und verdeckt sie wieder, bevor sie weitergibt.\n\nErledige deine Mission irgendwann im Lauf des Abends. Geschafft ist sie nur, wenn niemand gemerkt hat, dass es eine Mission war. Danach löst du sie auf und kassierst den Einsatz. Wer dich vorher erwischt und deine Mission errät, bekommt den Einsatz stattdessen.'
          : 'Agree on a stake first, for example: whoever completes their mission gets a drink bought by the others.\n\nThen everyone takes the phone in turn, reveals their mission, remembers it and hides it again before passing it on.\n\nComplete your mission at some point during the evening. It only counts if nobody noticed it was a mission. Then reveal it and collect the stake. If someone catches you first and guesses your mission, they get the stake instead.'),
    };
  }, [copy, language]);

  const animateTo = (value) => Animated.timing(flip, { toValue: value, duration: 380, easing: Easing.inOut(Easing.quad), useNativeDriver: true }).start();

  const onReveal = () => {
    setRevealed(true);
    animateTo(1);
  };

  const onHide = () => {
    // Hide and immediately advance to next hidden mission for the next player
    setRevealed(false);
    animateTo(0);
    setTimeout(() => {
      setIndex((i) => {
        const next = i + 1;
        if (next >= deck.length) {
          setFinished(true);
          return i; // stay, end will show on front
        }
        return next;
      });
    }, 160);
  };

  const restartGame = () => {
    setDeck(orderBySeenPriority(NAMESPACE, secretMissions, getMissionId));
    setIndex(0);
    setFinished(false);
    setRevealed(false);
    animateTo(0);
  };

  const isHidden = !revealed;

  const de = language === 'de';

  return (
    <View style={styles.root}>
      <View style={styles.cardArea}>
        {/* Vorderseite (verdeckt) */}
        <Animated.View
          pointerEvents={revealed ? 'none' : 'auto'}
          style={[StyleSheet.absoluteFill, styles.cardFace, { transform: [{ rotateY: spin }], opacity: frontOpacity }]}
        >
          <Animated.View style={[styles.card, styles.cardFront, { transform: [{ scale: pulseScale }] }]}>
            <View style={styles.chip}><Text style={styles.chipText}>{de ? 'STRENG GEHEIM' : 'TOP SECRET'}</Text></View>
            <GameIcon name="secretMission" size={84} tone="default" />
            <Text style={styles.cardTitle}>{finished ? (de ? 'Alle Missionen verteilt' : 'All missions handed out') : `${de ? 'Mission' : 'Mission'} ${index + 1}`}</Text>
            <Text style={styles.hintText}>
              {finished
                ? labels.end
                : de
                  ? 'Gib das Handy der nächsten Person. Nur sie schaut hin und deckt auf.'
                  : 'Hand the phone to the next person. Only they look and reveal.'}
            </Text>
          </Animated.View>
        </Animated.View>

        {/* Rückseite (Mission) */}
        <Animated.View
          pointerEvents={revealed ? 'auto' : 'none'}
          style={[StyleSheet.absoluteFill, styles.cardFace, { transform: [{ rotateY: spinBack }], opacity: backOpacity }]}
        >
          <View style={[styles.card, styles.cardBack]}>
            <View style={[styles.chip, { backgroundColor: '#B784D7' }]}><Text style={styles.chipText}>{de ? 'DEINE MISSION' : 'YOUR MISSION'}</Text></View>
            <Text android_hyphenationFrequency="normal" style={styles.missionText}>{missionText}</Text>
            <Text style={styles.rewardText}>
              {de ? 'Erledige sie im Lauf des Abends. Sie zählt nur, wenn niemand etwas gemerkt hat.' : 'Do it at some point tonight. It only counts if nobody noticed.'}
            </Text>
          </View>
        </Animated.View>
      </View>

      <View style={styles.controls}>
        {finished ? (
          <TouchableOpacity onPress={restartGame} style={[appStyles.gameActionButton, styles.button]}>
            <Text style={appStyles.gameActionButtonText}>{de ? 'Neue Runde' : 'New round'}</Text>
          </TouchableOpacity>
        ) : isHidden ? (
          <TouchableOpacity onPress={onReveal} style={[appStyles.gameActionButton, styles.button]}>
            <Text style={appStyles.gameActionButtonText}>{labels.reveal}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={onHide} style={[styles.button, styles.ghostButton]}>
            <Text style={styles.ghostButtonText}>{de ? 'Gemerkt, verdecken und weitergeben' : 'Got it, hide and pass on'}</Text>
          </TouchableOpacity>
        )}
      </View>

      <InfoText header={labels.infoHeader} rules={labels.info} />
      <TutorialOverlay
        visible={tutorialEnabled}
        steps={[
          { text: de ? 'Jede Person bekommt eine geheime Mission für den Abend. Tippe auf Aufdecken, um deine zu sehen.' : 'Each player gets a secret mission for the evening. Tap Reveal to view yours.', placement: 'bottom' },
          { text: de ? 'Verdecke die Karte wieder und gib das Handy weiter. Erfülle deine Mission irgendwann im Laufe des Abends, ohne dass es auffällt.' : 'Hide the card again and pass the phone. Complete your mission at some point during the evening without being caught.', placement: 'top' },
        ]}
        stepIndex={tutorialStep}
        onNext={() => setTutorialStep((s) => Math.min(1, s + 1))}
        onClose={() => setTutorialEnabled(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#171614', paddingTop: 84, paddingHorizontal: 18, paddingBottom: 28 },
  cardArea: { flex: 1, maxHeight: 620 },
  cardFace: { backfaceVisibility: 'hidden' },
  card: {
    flex: 1,
    borderRadius: 4,
    borderWidth: 1.5,
    backgroundColor: '#201F1C',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 48,
  },
  cardFront: { borderColor: '#2F9158' },
  cardBack: { borderColor: '#B784D7' },
  chip: { position: 'absolute', top: 18, left: 18, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 4, backgroundColor: '#2F9158' },
  chipText: { fontFamily: 'BarlowCondensed_800ExtraBold', fontSize: 12, letterSpacing: 0.8, color: '#FFFFFF' },
  cardTitle: { color: '#F3EEE3', fontFamily: 'BarlowCondensed_800ExtraBold', fontSize: 26, textAlign: 'center', marginTop: 18 },
  hintText: { color: '#ABA497', fontFamily: 'Barlow_500Medium', fontSize: 15, lineHeight: 21, marginTop: 10, textAlign: 'center' },
  missionText: { color: '#F3EEE3', fontFamily: 'Barlow_700Bold', fontSize: 24, lineHeight: 32, textAlign: 'center' },
  rewardText: { position: 'absolute', bottom: 22, left: 24, right: 24, color: '#ABA497', fontFamily: 'Barlow_600SemiBold', fontSize: 13, textAlign: 'center' },
  controls: { paddingTop: 18 },
  button: { alignSelf: 'stretch', height: 58, justifyContent: 'center', alignItems: 'center', borderRadius: 4 },
  ghostButton: { borderWidth: 1.5, borderColor: '#3A3732', backgroundColor: '#201F1C' },
  ghostButtonText: { color: '#F3EEE3', fontFamily: 'BarlowCondensed_800ExtraBold', fontSize: 16 },
});

export default SecretMission;
