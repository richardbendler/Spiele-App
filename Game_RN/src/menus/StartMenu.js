import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, Linking, Modal, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { initialWindowMetrics } from 'react-native-safe-area-context';
import { STORE_URL, rateLabel } from '../utils/rating';
import { VariablesContext } from '../../VariablesContext';
import { useTranslation } from '../i18n';
import { colors, fonts, radius } from '../theme';

import { Quicksand_300Light, Quicksand_400Regular, Quicksand_500Medium, Quicksand_600SemiBold, Quicksand_700Bold } from '@expo-google-fonts/quicksand';
import { Caveat_400Regular, Caveat_500Medium, Caveat_600SemiBold, Caveat_700Bold } from '@expo-google-fonts/caveat';
import { Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold, Manrope_800ExtraBold } from '@expo-google-fonts/manrope';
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
    Quicksand_300Light, Quicksand_400Regular, Quicksand_500Medium, Quicksand_600SemiBold, Quicksand_700Bold,
    Caveat_400Regular, Caveat_500Medium, Caveat_600SemiBold, Caveat_700Bold,
    Manrope_400Regular, Manrope_500Medium, Manrope_600SemiBold, Manrope_700Bold, Manrope_800ExtraBold,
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
          colors={['rgba(28,23,20,0.95)', 'rgba(28,23,20,0.6)', 'rgba(28,23,20,0.1)', 'rgba(28,23,20,0.85)', colors.bg]}
          locations={[0, 0.2, 0.42, 0.78, 1]}
          style={StyleSheet.absoluteFill}
        />
        <View style={[styles.brandRow, { marginTop: SAFE.top + 20 }]}>
          <View style={styles.brandMark}>
            <MaterialCommunityIcons name="dice-5-outline" size={22} color={colors.onAccent} />
          </View>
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
          {de ? 'Zwölf Spiele für eure Runde. Ein Handy reicht, ohne Konto und ohne Werbung.' : 'Twelve games for your group. One phone is enough, no account, no ads.'}
        </Text>

        <TouchableOpacity onPress={() => navigation.navigate('MainMenu')} style={styles.primary} activeOpacity={0.88}>
          <Text style={styles.primaryLabel}>{t('startMenu')?.playButton ?? (de ? 'Spielen' : 'Play')}</Text>
          <MaterialCommunityIcons name="arrow-right" size={22} color={colors.onAccent} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('DrinkCounter')} style={styles.secondary} activeOpacity={0.88}>
          <MaterialCommunityIcons name="cup-outline" size={20} color={colors.accent} />
          <Text style={styles.secondaryLabel}>{de ? 'Getränkezähler' : 'Drink counter'}</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            {de ? 'Ab 18. Trink verantwortungsvoll und kenn deine Grenzen. ' : '18+. Drink responsibly and know your limits. '}
            <Text style={styles.footerLink} onPress={() => Linking.openURL(LIMIT_URL)}>kenn-dein-limit.de</Text>
          </Text>
          <TouchableOpacity onPress={() => Linking.openURL(STORE_URL)} activeOpacity={0.7} style={styles.rateRow}>
            <MaterialCommunityIcons name="star-outline" size={16} color={colors.muted} />
            <Text style={styles.rateLabel}>{rateLabel(language)}</Text>
          </TouchableOpacity>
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
  brandMark: { width: 36, height: 36, borderRadius: 11, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  brandName: { color: colors.text, fontFamily: fonts.extrabold, fontSize: 15, letterSpacing: 3, textShadowColor: 'rgba(0,0,0,0.6)', textShadowRadius: 6 },

  content: { paddingHorizontal: 24, paddingTop: 4 },
  title: { color: colors.text, fontFamily: fonts.extrabold, fontSize: 44, letterSpacing: -1 },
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
  primaryLabel: { color: colors.onAccent, fontFamily: fonts.extrabold, fontSize: 18 },
  secondary: {
    marginTop: 12,
    height: 52,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.card,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  secondaryLabel: { color: colors.text, fontFamily: fonts.bold, fontSize: 16 },

  footer: { marginTop: 22, gap: 10 },
  langToggle: { flexDirection: 'row', backgroundColor: 'rgba(28,23,20,0.8)', borderRadius: radius.pill, borderWidth: 1, borderColor: colors.line, padding: 3 },
  langOption: { color: colors.muted, fontFamily: fonts.bold, fontSize: 12.5, paddingHorizontal: 10, paddingVertical: 6, borderRadius: radius.pill, overflow: 'hidden' },
  langActive: { color: colors.onAccent, backgroundColor: colors.accent },
  footerText: { color: colors.faint, fontFamily: fonts.medium, fontSize: 12.5, lineHeight: 18 },
  footerLink: { color: colors.muted, textDecorationLine: 'underline' },
  rateRow: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingVertical: 4 },
  rateLabel: { color: colors.muted, fontFamily: fonts.semibold, fontSize: 13 },

  ageBackdrop: { flex: 1, backgroundColor: 'rgba(10,8,7,0.88)', justifyContent: 'center', padding: 24 },
  ageCard: { backgroundColor: colors.card, borderRadius: radius.lg, padding: 24, borderWidth: 1, borderColor: colors.line, maxWidth: 520, alignSelf: 'center', width: '100%' },
  ageTitle: { color: colors.text, fontSize: 24, fontFamily: fonts.extrabold },
  ageText: { color: colors.muted, fontSize: 15, lineHeight: 22, marginTop: 12, fontFamily: fonts.medium },
  ageYes: { marginTop: 22, backgroundColor: colors.accent, borderRadius: radius.md, paddingVertical: 15, alignItems: 'center' },
  ageYesLabel: { color: colors.onAccent, fontSize: 16, fontFamily: fonts.extrabold },
  ageNo: { marginTop: 10, borderRadius: radius.md, paddingVertical: 14, alignItems: 'center', borderWidth: 1, borderColor: colors.line },
  ageNoLabel: { color: colors.text, fontSize: 15, fontFamily: fonts.bold },
});

export default StartMenu;
