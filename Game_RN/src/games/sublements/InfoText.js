import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, StyleSheet, Pressable } from 'react-native';
import { VariablesContext } from '../../../VariablesContext';
import { useTranslation } from '../../i18n';

// Regeln eines Spiels. Geöffnet über den Knopf „Regeln“ oben links (GameChrome).
const InfoText = ({ header, rules }) => {
  const { infoVisible, setInfoVisible } = useContext(VariablesContext);
  const { t } = useTranslation();
  const close = () => setInfoVisible(false);

  return (
    <Modal animationType="fade" transparent statusBarTranslucent navigationBarTranslucent visible={infoVisible} onRequestClose={close}>
      <Pressable style={styles.backdrop} onPress={close}>
        <Pressable style={styles.card} onPress={() => {}}>
          <Text style={styles.title}>{String(header || '').replace(/!$/, '')}</Text>
          <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator>
            <Text style={styles.rules}>{String(rules || '').trim()}</Text>
          </ScrollView>
          <TouchableOpacity style={styles.closeButton} onPress={close} activeOpacity={0.85}>
            <Text style={styles.closeLabel}>{t('common.close')}</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.65)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  card: {
    width: '100%',
    maxWidth: 560,
    maxHeight: '85%',
    backgroundColor: '#26201B',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(224,142,60,0.45)',
    paddingTop: 20,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  title: { color: '#F3ECE4', fontSize: 22, fontFamily: 'Quicksand_700Bold', marginBottom: 12 },
  scroll: { flexGrow: 0 },
  scrollContent: { paddingBottom: 8 },
  rules: { color: 'rgba(243,236,228,0.92)', fontSize: 15.5, lineHeight: 23, fontFamily: 'Quicksand_500Medium' },
  closeButton: {
    marginTop: 14,
    alignSelf: 'stretch',
    backgroundColor: '#E08E3C',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
  },
  closeLabel: { color: '#1C1714', fontSize: 15, fontFamily: 'Quicksand_700Bold' },
});

export default InfoText;
