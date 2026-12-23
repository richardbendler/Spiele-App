import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, Linking, Modal, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { initialWindowMetrics } from 'react-native-safe-area-context';
import { STORE_URL, rateLabel } from '../utils/rating';
import { VariablesContext } from '../../VariablesContext';
import { useTranslation } from '../i18n';
import { colors, fonts, radius } from '../theme';

import { Barlow_400Regular, Barlow_500Medium, Barlow_600SemiBold, Barlow_700Bold } from '@expo-google-fonts/barlow';
import { BarlowCondensed_700Bold, BarlowCondensed_800ExtraBold } from '@expo-google-fonts/barlow-condensed';
import { useFonts } from 'expo-font';

// Einmalige Altersabfrage beim ersten Start (Alkohol erst ab 18)
const AGE_KEY = '@age_confirmed_v1';
const LIMIT_URL = 'https://www.kenn-dein-limit.de';
const SAFE = initialWindowMetrics?.insets ?? { top: 0, bottom: 0 };

const StartMenu = ({ navigation }) => {
  const { language, setLanguage } = useContext(VariablesContext);
  const [ageState, setAgeState] = useState('loading'); // loading | ask | under18 | ok
  const { t } = useTranslation();
  const de = language === 'de';

  useEffect(() => {
    AsyncStorage.getItem(AGE_KEY)
      .then((v) => setAgeState(v === 'true' ? 'ok' : 'ask'))
      .catch(() => setAgeState('ask'));
  }, []);

  const confirmAge = async () => {
    setAgeState('ok');
    try { await AsyncStorage.setItem(AGE_KEY, 'true'); } catch (_) { /* ignore */ }
  };

  const [fontsLoaded] = useFonts({
    Barlow_400Regular, Barlow_500Medium, Barlow_600SemiBold, Barlow_700Bold, BarlowCondensed_700Bold, BarlowCondensed_800ExtraBold,
  });
  if (!fontsLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <ImageBackground
        source={require('../../assets/images/bar/bar_background_filled.png')}
        style={styles.hero}
        imageStyle={styles.heroImage}
      >
        <LinearGradient
          colors={['rgba(23,22,20,0.95)', 'rgba(23,22,20,0.6)', 'rgba(23,22,20,0.1)', 'rgba(23,22,20,0.85)', colors.bg]}
          locations={[0, 0.2, 0.42, 0.78, 1]}
          style={StyleSheet.absoluteFill}
        />
        <View style={[styles.brandRow, { marginTop: SAFE.top + 20 }]}>
          <Text style={styles.brandName}>PUBOLOGY</Text>
          <View style={{ flex: 1 }} />
          <TouchableOpacity
            style={styles.langToggle}
            onPress={() => setLanguage(de ? 'en' : 'de')}
            accessibilityLabel={de ? 'Sprache: Deutsch. Tippen für Englisch' : 'Language: English. Tap for German'}
            activeOpacity={0.8}
          >
            <Text style={[styles.langOption, de && styles.langActive]}>DE</Text>
            <Text style={[styles.langOption, !de && styles.langActive]}>EN</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>

      <View style={[styles.content, { paddingBottom: SAFE.bottom + 20 }]}>
        <Text style={styles.title}>{de ? 'Barspiele' : 'Bar Games'}</Text>
        <Text style={styles.subtitle}>
          {de ? 'Zwölf Spiele für eure Runde. Ein Handy reicht, kein Konto nötig, keine Werbung.' : 'Twelve games for your group. One phone is enough, no account needed, no ads.'}
        </Text>

        <TouchableOpacity onPress={() => navigation.navigate('MainMenu')} style={styles.primary} activeOpacity={0.88}>
          <Text style={styles.primaryLabel}>{t('startMenu')?.playButton ?? (de ? 'Spielen' : 'Play')}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('DrinkCounter')} style={styles.secondary} activeOpacity={0.88}>
          <Text style={styles.secondaryLabel}>{de ? 'Getränkezähler' : 'Drink counter'}</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {de ? 'Ab 18. Trink verantwortungsvoll und kenn deine Grenzen. ' : '18+. Drink responsibly and know your limits. '}
            <Text style={styles.footerLink} onPress={() => Linking.openURL(LIMIT_URL)}>kenn-dein-limit.de</Text>
          </Text>
          <View style={styles.footerLinks}>
            <TouchableOpacity onPress={() => Linking.openURL(STORE_URL)} activeOpacity={0.7} style={styles.rateRow}>
              <Text style={styles.rateLabel}>{rateLabel(language)}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Account')} activeOpacity={0.7} style={styles.rateRow}>
              <Text style={styles.rateLabel}>{de ? 'Pubology-Konto (freiwillig)' : 'Pubology account (optional)'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <Modal visible={ageState === 'ask' || ageState === 'under18'} transparent animationType="fade" onRequestClose={() => {}}>
        <View style={styles.ageBackdrop}>
          <View style={styles.ageCard}>
            {ageState === 'ask' ? (
              <>
                <Text style={styles.ageTitle}>{de ? 'Bist du 18 oder älter?' : 'Are you 18 or older?'}</Text>
                <Text style={styles.ageText}>
                  {de
                    ? 'Pubology Barspiele enthält Trinkspiele und richtet sich an Erwachsene. Alkohol ist kein Muss: Bei den Mitspielenden lässt sich einstellen, wer Alkohol trinkt. Wer nicht trinkt, bekommt keine Trinkaufgaben.'
                    : 'Pubology Bar Games contains drinking games and is meant for adults. Alcohol is optional: you can set who drinks alcohol for each player. Players who don\'t drink get no drinking tasks.'}
                </Text>
                <TouchableOpacity style={styles.ageYes} onPress={confirmAge} activeOpacity={0.9}>
                  <Text style={styles.ageYesLabel}>{de ? 'Ja, ich bin 18 oder älter' : 'Yes, I am 18 or older'}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.ageNo} onPress={() => setAgeState('under18')} activeOpacity={0.9}>
                  <Text style={styles.ageNoLabel}>{de ? 'Nein, ich bin jünger' : 'No, I am younger'}</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Text style={styles.ageTitle}>{de ? 'Leider erst ab 18' : 'Sorry, 18+ only'}</Text>
                <Text style={styles.ageText}>
                  {de
                    ? 'Diese App ist nur für Erwachsene gedacht. Komm gerne wieder, wenn du 18 bist.'
                    : 'This app is meant for adults only. Come back when you are 18.'}
                </Text>
                <TouchableOpacity style={styles.ageNo} onPress={() => setAgeState('ask')} activeOpacity={0.9}>
                  <Text style={styles.ageNoLabel}>{de ? 'Zurück' : 'Back'}</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  loading: { flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' },
  root: { flex: 1, backgroundColor: colors.bg },
  hero: { flex: 1, minHeight: 260 },
  heroImage: { resizeMode: 'cover' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 24 },
  brandMark: { width: 36, height: 36, borderRadius: 2, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  brandName: { color: colors.text, fontFamily: fonts.extrabold, fontSize: 15, letterSpacing: 3, textShadowColor: 'rgba(0,0,0,0.6)', textShadowRadius: 6 },

  content: { paddingHorizontal: 24, paddingTop: 4 },
  title: { color: colors.text, fontFamily: fonts.headHeavy, fontSize: 56, lineHeight: 58, letterSpacing: 0.5, textTransform: 'uppercase' },
  subtitle: { color: colors.muted, fontFamily: fonts.medium, fontSize: 16, lineHeight: 23, marginTop: 6, maxWidth: 520 },

  primary: {
    marginTop: 26,
    height: 58,
    borderRadius: radius.lg,
    backgroundColor: colors.accent,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  primaryLabel: { color: colors.onAccent, fontFamily: fonts.head, fontSize: 21, letterSpacing: 1.2, textTransform: 'uppercase' },
  secondary: {
    marginTop: 12,
    height: 52,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderColor: colors.ink,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  secondaryLabel: { color: colors.text, fontFamily: fonts.head, fontSize: 19, letterSpacing: 1.2, textTransform: 'uppercase' },

  footer: { marginTop: 22, gap: 10 },
  langToggle: { flexDirection: 'row', backgroundColor: 'rgba(23,22,20,0.8)', borderRadius: radius.pill, borderWidth: 1.5, borderColor: colors.ink, padding: 3 },
  langOption: { color: colors.muted, fontFamily: fonts.head, fontSize: 15, letterSpacing: 1, paddingHorizontal: 10, paddingVertical: 6, borderRadius: radius.pill, overflow: 'hidden' },
  langActive: { color: colors.onAccent, backgroundColor: colors.accent },
  footerText: { color: colors.faint, fontFamily: fonts.medium, fontSize: 12.5, lineHeight: 18 },
  footerLink: { color: colors.muted, textDecorationLine: 'underline' },
  footerLinks: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8 },
  rateRow: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingVertical: 4 },
  rateLabel: { color: colors.muted, fontFamily: fonts.semibold, fontSize: 13 },

  ageBackdrop: { flex: 1, backgroundColor: 'rgba(10,8,7,0.88)', justifyContent: 'center', padding: 24 },
  ageCard: { backgroundColor: colors.card, borderRadius: radius.lg, padding: 24, borderWidth: 1.5, borderColor: colors.ink, maxWidth: 520, alignSelf: 'center', width: '100%' },
  ageTitle: { color: colors.text, fontSize: 30, fontFamily: fonts.headHeavy, textTransform: 'uppercase' },
  ageText: { color: colors.muted, fontSize: 15, lineHeight: 22, marginTop: 12, fontFamily: fonts.medium },
  ageYes: { marginTop: 22, backgroundColor: colors.accent, borderRadius: radius.md, paddingVertical: 15, alignItems: 'center' },
  ageYesLabel: { color: colors.onAccent, fontSize: 19, fontFamily: fonts.head, letterSpacing: 1.2, textTransform: 'uppercase' },
  ageNo: { marginTop: 10, borderRadius: radius.md, paddingVertical: 14, alignItems: 'center', borderWidth: 1.5, borderColor: colors.ink },
  ageNoLabel: { color: colors.text, fontSize: 18, fontFamily: fonts.head, letterSpacing: 1.2, textTransform: 'uppercase' },
});

export default StartMenu;
