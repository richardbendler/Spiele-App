import React, { useMemo, useContext } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { initialWindowMetrics } from 'react-native-safe-area-context';
import { VariablesContext } from '../../VariablesContext';
import { useTranslation } from '../i18n';
import { colors } from '../theme';
import { ScreenHeader, Card, SliderBlock, PrimaryButton } from '../components/ui';

const SAFE = initialWindowMetrics?.insets ?? { top: 0, bottom: 0 };
const mapScaleLabel = (scale, index) => (Array.isArray(scale) && index >= 0 && index < scale.length ? scale[index] : '');

const PreGameSettings = ({ navigation, route }) => {
  const nextGame = route?.params?.nextGame;
  const forwardParams = route?.params?.forwardParams;
  const { theOneSettings, setTheOneSettings } = useContext(VariablesContext);
  const { t, language } = useTranslation();
  const de = language === 'de';

  const copy = useMemo(() => t('addPlayer'), [t]);
  const drinkingScale = useMemo(() => t('scales.drunkenness'), [t]);
  const familiarityScale = useMemo(() => t('scales.familiarity'), [t]);

  const sliderMaxIndex = Array.isArray(drinkingScale) ? drinkingScale.length - 1 : 0;
  const familiarityMax = Array.isArray(familiarityScale) ? familiarityScale.length - 1 : 0;

  const updateSetting = (key, maxValue) => (value) => {
    const clamped = Math.max(0, Math.min(maxValue, Math.round(value)));
    setTheOneSettings((prev) => ({ ...prev, [key]: clamped }));
  };

  const startGame = () => {
    if (nextGame) navigation.navigate(nextGame, forwardParams);
    else navigation.goBack();
  };

  const isBottle = nextGame === 'SpinTheBottle';
  const f = theOneSettings.familiarity;
  const bottleLevel = f <= 2 ? (de ? 'Sanft' : 'Soft') : f <= 6 ? (de ? 'Mittel' : 'Medium') : (de ? 'Gewagt' : 'Spicy');

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={[styles.scroll, { paddingTop: SAFE.top + 16, paddingBottom: SAFE.bottom + 32 }]} showsVerticalScrollIndicator={false}>
        <ScreenHeader
          onBack={() => navigation.goBack()}
          backLabel={de ? 'Zurück' : 'Back'}
          title={copy.settingsTitle}
          subtitle={copy.settingsHint}
        />

        <Card>
          <SliderBlock
            title={copy.sliderCurrent}
            value={theOneSettings.currentDrunkenness}
            max={sliderMaxIndex}
            onChange={updateSetting('currentDrunkenness', sliderMaxIndex)}
            valueLabel={mapScaleLabel(drinkingScale, theOneSettings.currentDrunkenness)}
          />
          <SliderBlock
            title={copy.sliderDesired}
            value={theOneSettings.desiredDrunkenness}
            max={sliderMaxIndex}
            onChange={updateSetting('desiredDrunkenness', sliderMaxIndex)}
            valueLabel={mapScaleLabel(drinkingScale, theOneSettings.desiredDrunkenness)}
          />
          <SliderBlock
            last
            title={isBottle ? (de ? 'Wie mutig sollen die Aufgaben sein?' : 'How bold should the dares be?') : copy.sliderFamiliarity}
            value={f}
            max={familiarityMax}
            onChange={updateSetting('familiarity', familiarityMax)}
            valueLabel={isBottle ? bottleLevel : mapScaleLabel(familiarityScale, f)}
          />
        </Card>

        <PrimaryButton label={copy.startButton} icon="arrow-right" onPress={startGame} style={{ marginTop: 10 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: 20, width: '100%', maxWidth: 560, alignSelf: 'center' },
});

export default PreGameSettings;
