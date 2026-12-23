import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { VariablesContext } from '../../../VariablesContext';

// Wird von praktisch jedem Spiel eingebunden - Sprache daher direkt aus dem Context lesen,
// statt sie als Prop durchreichen zu muessen (sonst muesste jeder Aufrufer angepasst werden).
const TutorialOverlay = ({ visible, steps = [], stepIndex = 0, onNext, onClose }) => {
  const { language } = useContext(VariablesContext);
  if (!visible || !steps.length) return null;
  const step = steps[Math.max(0, Math.min(stepIndex, steps.length - 1))] || {};
  const { text, placement = 'bottom', highlightStyle } = step;
  const containerStyle = [styles.overlay, placement === 'top' ? styles.top : styles.bottom];
  const isLast = stepIndex >= steps.length - 1;
  const nextLabel = language === 'en' ? (isLast ? 'Start' : 'Next') : (isLast ? 'Start' : 'Weiter');
  return (
    <View pointerEvents="box-none" style={[StyleSheet.absoluteFill, { zIndex: 1000, elevation: 1000 }]}>
      {!!highlightStyle && <View pointerEvents="none" style={[styles.highlight, highlightStyle]} />}
      <View style={containerStyle}>
        <View style={styles.popup}>
          <Text style={styles.text}>{text}</Text>
          <View style={styles.row}>
            <TouchableOpacity onPress={onClose} style={[styles.btn, styles.btnGhost]}>
              <Text style={styles.btnGhostText}>×</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { if (isLast) { onClose && onClose(); } else { onNext && onNext(); } }} style={styles.btn}>
              <Text style={styles.btnText}>{nextLabel}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: { position: 'absolute', left: 0, right: 0, paddingHorizontal: 24 },
  top: { top: 16, alignItems: 'center' },
  bottom: { bottom: 32, alignItems: 'center' },
  popup: { backgroundColor: 'rgba(0,0,0,0.85)', borderRadius: 2, padding: 14, maxWidth: 520, marginHorizontal: 10 },
  text: { color: 'white', fontSize: 14, lineHeight: 18, textAlign: 'center' },
  row: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8, marginTop: 10 },
  btn: { backgroundColor: '#2F9158', borderRadius: 2, paddingVertical: 6, paddingHorizontal: 12 },
  btnText: { color: '#FFFFFF', fontFamily: 'BarlowCondensed_700Bold', textTransform: 'uppercase', letterSpacing: 1 },
  btnGhost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)' },
  btnGhostText: { color: 'white', fontSize: 16, lineHeight: 16 },
  highlight: { position: 'absolute', borderWidth: 2, borderColor: '#5CC28A', borderRadius: 2 },
});

export default TutorialOverlay;
