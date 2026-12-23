import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { VariablesContext } from '../../VariablesContext';

// Zurück- und Regeln-Knopf oben links für alle Spiele.
// Auf dem iPhone gibt es keine Zurück-Taste, und die Regeln (InfoText) waren sonst nicht erreichbar.
export const CHROME_TOP = 24;
export const CHROME_HEIGHT = 44;

function GameChrome({ navigation, showRules = true, showTips = false }) {
  const { language, setInfoVisible, tutorialEnabled, setTutorialEnabled } = useContext(VariablesContext);
  const de = language === 'de';
  return (
    <View style={styles.bar} pointerEvents="box-none">
      <TouchableOpacity
        style={styles.pill}
        onPress={() => (navigation.canGoBack() ? navigation.goBack() : navigation.navigate('MainMenu'))}
        accessibilityRole="button"
        accessibilityLabel={de ? 'Zurück' : 'Back'}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        activeOpacity={0.85}
      >
        <Text style={styles.chevron}>‹</Text>
        <Text style={styles.label}>{de ? 'Zurück' : 'Back'}</Text>
      </TouchableOpacity>
      {showRules ? (
        <TouchableOpacity
          style={styles.pill}
          onPress={() => setInfoVisible(true)}
          accessibilityRole="button"
          accessibilityLabel={de ? 'Regeln' : 'Rules'}
          hitSlop={{ top: 8, bottom: 8, left: 4, right: 8 }}
          activeOpacity={0.85}
        >
          <Text style={styles.label}>{de ? 'Regeln' : 'Rules'}</Text>
        </TouchableOpacity>
      ) : null}
      {showTips ? (
        <TouchableOpacity
          style={[styles.pill, tutorialEnabled && styles.pillActive]}
          onPress={() => setTutorialEnabled(!tutorialEnabled)}
          accessibilityRole="switch"
          accessibilityState={{ checked: !!tutorialEnabled }}
          accessibilityLabel={de ? 'Tipps beim Spielen' : 'Tips while playing'}
          hitSlop={{ top: 8, bottom: 8, left: 4, right: 8 }}
          activeOpacity={0.85}
        >
          <Text style={[styles.label, tutorialEnabled && styles.labelActive]}>{de ? 'Tipps' : 'Tips'}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

export function withGameChrome(Component, options = {}) {
  function Wrapped(props) {
    return (
      <View style={styles.fill}>
        <Component {...props} />
        <GameChrome navigation={props.navigation} showRules={options.rules !== false} showTips={!!options.tips} />
      </View>
    );
  }
  Wrapped.displayName = `withGameChrome(${Component.displayName || Component.name || 'Screen'})`;
  return Wrapped;
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  bar: {
    position: 'absolute',
    top: CHROME_TOP,
    left: 12,
    flexDirection: 'row',
    gap: 8,
    zIndex: 20,
  },
  pill: {
    height: CHROME_HEIGHT,
    paddingHorizontal: 14,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(23,22,20,0.82)',
    borderWidth: 1.5,
    borderColor: '#F3EEE3',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  chevron: { color: '#F3EEE3', fontSize: 24, lineHeight: 26, marginRight: 4, marginTop: -2 },
  label: { color: '#F3EEE3', fontSize: 16, fontFamily: 'BarlowCondensed_700Bold', letterSpacing: 1.2, textTransform: 'uppercase' },
  pillActive: { backgroundColor: '#2F9158', borderColor: '#2F9158' },
  labelActive: { color: '#FFFFFF' },
});

export default GameChrome;
