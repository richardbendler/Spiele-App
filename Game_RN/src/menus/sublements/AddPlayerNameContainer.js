import React, { useContext, useMemo } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { VariablesContext } from "../../../VariablesContext";
import { useTranslation } from "../../i18n";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors, fonts, radius } from "../../theme";

const NameContainer = ({ playerObject }) => {
  const { setPlayers } = useContext(VariablesContext);
  const { t } = useTranslation();

  const labels = useMemo(
    () => ({
      drinks: t("nameContainer.drinks"),
      noDrinks: t("nameContainer.noDrinks"),
      remove: t("nameContainer.remove"),
    }),
    [t]
  );

  const setDrinkStatus = (player, drinks) => {
    setPlayers((prev) => prev.map((entry) => (entry === player ? { ...entry, drinks } : entry)));
  };

  const removePlayer = (player) => {
    setPlayers((prev) => prev.filter((entry) => entry !== player));
  };

  return (
    <View style={styles.row}>
      <Text style={styles.name} numberOfLines={1}>{playerObject.name}</Text>
      <View style={styles.toggle}>
        <TouchableOpacity
          onPress={() => setDrinkStatus(playerObject, true)}
          style={[styles.chip, playerObject.drinks && styles.chipActive]}
          activeOpacity={0.85}
          accessibilityLabel={labels.drinks}
        >
          <Text style={[styles.chipText, playerObject.drinks && styles.chipTextActive]}>{labels.drinks}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setDrinkStatus(playerObject, false)}
          style={[styles.chip, !playerObject.drinks && styles.chipActive]}
          activeOpacity={0.85}
          accessibilityLabel={labels.noDrinks}
        >
          <Text style={[styles.chipText, !playerObject.drinks && styles.chipTextActive]}>{labels.noDrinks}</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={() => removePlayer(playerObject)} style={styles.remove} hitSlop={8} accessibilityLabel={labels.remove}>
        <MaterialCommunityIcons name="close" size={18} color={colors.faint} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: colors.cardAlt, borderRadius: radius.md, paddingLeft: 14, paddingRight: 6, height: 52,
  },
  name: { flex: 1, color: colors.text, fontFamily: fonts.bold, fontSize: 16 },
  toggle: { flexDirection: 'row', backgroundColor: colors.bg, borderRadius: 999, padding: 3 },
  chip: { paddingHorizontal: 12, height: 30, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  chipActive: { backgroundColor: colors.accent },
  chipText: { color: colors.muted, fontFamily: fonts.bold, fontSize: 12.5 },
  chipTextActive: { color: colors.onAccent },
  remove: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
});

export default NameContainer;
