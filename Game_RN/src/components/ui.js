// Gemeinsame Bausteine im Pubology-Stil für Menüs und Einstellungen
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, fonts, radius } from '../theme';

export const ScreenHeader = ({ onBack, backLabel = 'Zurück', title, subtitle }) => (
  <View style={styles.header}>
    <View style={styles.topRow}>
      {onBack ? (
        <TouchableOpacity onPress={onBack} style={styles.back} accessibilityLabel={backLabel} hitSlop={10}>
          <MaterialCommunityIcons name="chevron-left" size={28} color={colors.text} />
        </TouchableOpacity>
      ) : <View />}
      <Text style={styles.brand}>PUBOLOGY</Text>
    </View>
    {title ? <Text style={styles.title}>{title}</Text> : null}
    {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
  </View>
);

export const Card = ({ style, children }) => <View style={[styles.card, style]}>{children}</View>;

export const SectionTitle = ({ children, right }) => (
  <View style={styles.sectionRow}>
    <Text style={styles.sectionTitle}>{children}</Text>
    {right ? <Text style={styles.sectionRight}>{right}</Text> : null}
  </View>
);

export const SliderBlock = ({ title, value, max, onChange, valueLabel, last }) => (
  <View style={[styles.sliderBlock, last && { marginBottom: 0 }]}>
    <View style={styles.sliderHead}>
      <Text style={styles.sliderTitle}>{title}</Text>
    </View>
    <Slider
      style={styles.slider}
      minimumValue={0}
      maximumValue={max}
      step={1}
      value={value}
      onValueChange={onChange}
      minimumTrackTintColor={colors.accent}
      maximumTrackTintColor={colors.line}
      thumbTintColor={colors.accent}
    />
    <Text style={styles.sliderValue}>{valueLabel}</Text>
  </View>
);

export const PrimaryButton = ({ label, onPress, disabled, style, icon }) => (
  <TouchableOpacity
    onPress={onPress}
    disabled={disabled}
    activeOpacity={0.88}
    style={[styles.primary, disabled && styles.disabled, style]}
  >
    <Text style={styles.primaryLabel}>{label}</Text>
    {icon ? <MaterialCommunityIcons name={icon} size={20} color={colors.onAccent} /> : null}
  </TouchableOpacity>
);

export const GhostButton = ({ label, onPress, icon, style }) => (
  <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={[styles.ghost, style]}>
    {icon ? <MaterialCommunityIcons name={icon} size={16} color={colors.muted} /> : null}
    <Text style={styles.ghostLabel}>{label}</Text>
  </TouchableOpacity>
);

export const styles = StyleSheet.create({
  header: { marginBottom: 18 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8, minHeight: 40 },
  back: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginLeft: -8 },
  brand: { color: colors.faint, fontFamily: fonts.extrabold, fontSize: 12, letterSpacing: 3 },
  title: { color: colors.text, fontFamily: fonts.extrabold, fontSize: 32, letterSpacing: -0.5 },
  subtitle: { color: colors.muted, fontFamily: fonts.medium, fontSize: 15, lineHeight: 21, marginTop: 6 },
  card: {
    backgroundColor: colors.card, borderRadius: radius.lg, padding: 18,
    borderWidth: 1, borderColor: colors.line, marginBottom: 14,
  },
  sectionRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 },
  sectionTitle: { color: colors.text, fontFamily: fonts.bold, fontSize: 17 },
  sectionRight: { color: colors.faint, fontFamily: fonts.semibold, fontSize: 13.5 },
  sliderBlock: { marginBottom: 14 },
  sliderHead: { flexDirection: 'row', justifyContent: 'space-between' },
  sliderTitle: { color: colors.text, fontFamily: fonts.bold, fontSize: 15.5 },
  slider: { width: '100%', height: 40, marginHorizontal: -6 },
  sliderValue: { color: colors.accent, fontFamily: fonts.semibold, fontSize: 13.5 },
  primary: {
    height: 56, borderRadius: radius.lg, backgroundColor: colors.accent,
    alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8,
  },
  primaryLabel: { color: colors.onAccent, fontFamily: fonts.extrabold, fontSize: 17 },
  disabled: { opacity: 0.4 },
  ghost: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8, paddingHorizontal: 4 },
  ghostLabel: { color: colors.muted, fontFamily: fonts.semibold, fontSize: 13.5 },
});
