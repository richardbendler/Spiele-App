import React, { useState, useContext, useCallback, useMemo, useEffect, useRef } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { initialWindowMetrics } from "react-native-safe-area-context";
import { colors, fonts, radius } from "../theme";
import { ScreenHeader, Card, SectionTitle, SliderBlock, PrimaryButton, GhostButton } from "../components/ui";
import { VariablesContext } from "../../VariablesContext";
import NameContainer from "./sublements/AddPlayerNameContainer";
import { useTranslation } from "../i18n";

const mapScaleLabel = (scale, index) => {
  if (!Array.isArray(scale) || index < 0 || index >= scale.length) {
    return "";
  }
  return scale[index];
};

const MAX_PLAYERS = 12;
const SAFE = initialWindowMetrics?.insets ?? { top: 0, bottom: 0 };

const PlayerInput = React.memo(function PlayerInput({ onAddPlayer, copy, atLimit }) {
  const [currentName, setCurrentName] = useState("");

  const handler = () => {
    const trimmedName = currentName.trim();
    if (trimmedName !== "" && !atLimit) {
      onAddPlayer(trimmedName);
      setCurrentName("");
    }
  };

  return (
    <View>
      <View style={styles.inputRow}>
        <TextInput
          placeholder={copy.placeholder}
          placeholderTextColor={colors.faint}
          value={currentName}
          onChangeText={setCurrentName}
          style={styles.nameInput}
          returnKeyType="done"
          onSubmitEditing={handler}
          blurOnSubmit={false}
          editable={!atLimit}
          maxLength={20}
        />
        <TouchableOpacity
          onPress={handler}
          style={[styles.addButton, (atLimit || !currentName.trim()) && styles.addButtonDisabled]}
          activeOpacity={0.85}
          disabled={atLimit}
          accessibilityLabel={copy.addButton}
        >
          <MaterialCommunityIcons name="plus" size={26} color={colors.onAccent} />
        </TouchableOpacity>
      </View>
      {atLimit ? <Text style={styles.limit}>{copy.limitReached}</Text> : null}
    </View>
  );
});

const AddPlayer = ({ navigation, route }) => {
  const { players, setPlayers, theOneSettings, setTheOneSettings } = useContext(VariablesContext);
  const nextGameRoute = route?.params?.nextGame ?? "PicoloGame";
  const forwardParams = route?.params?.forwardParams;
  const showScales = route?.params?.showScales !== false;
  const { t, language } = useTranslation();
  const nextIdRef = useRef(0);

  useEffect(() => {
    const highestId = players.reduce((max, player) =>
      player?.id != null ? Math.max(max, Number(player.id)) : max,
      -1
    );
    nextIdRef.current = highestId >= 0 ? highestId + 1 : 0;
  }, [players]);

  const addPlayerText = useMemo(() => t("addPlayer"), [t]);
  const drinkingScale = useMemo(() => t("scales.drunkenness"), [t]);
  const familiarityScale = useMemo(() => t("scales.familiarity"), [t]);

  const playerInputCopy = useMemo(
    () => ({
      inputTitle: addPlayerText.inputTitle,
      inputSubtitle: addPlayerText.inputSubtitle,
      placeholder: addPlayerText.placeholder,
      addButton: addPlayerText.addButton,
      limitReached: addPlayerText.limitReached,
    }),
    [addPlayerText]
  );

  const { currentDrunkenness, desiredDrunkenness, familiarity } = theOneSettings;
  const sliderMaxIndex = Array.isArray(drinkingScale) ? drinkingScale.length - 1 : 0;

  const updateSetting = useCallback(
    (key, maxValue) => (value) => {
      const upperBound = typeof maxValue === "number" ? maxValue : sliderMaxIndex;
      const clampedValue = Math.max(0, Math.min(upperBound, Math.round(value)));
      setTheOneSettings((prev) => ({ ...prev, [key]: clampedValue }));
    },
    [setTheOneSettings, sliderMaxIndex]
  );

  const atPlayerLimit = players.length >= MAX_PLAYERS;

  const handleAddPlayer = useCallback(
    (name) => {
      if (players.length >= MAX_PLAYERS) {
        return;
      }
      const nextId = nextIdRef.current;
      nextIdRef.current += 1;
      setPlayers((prev) => [...prev, { id: nextId, name, drinks: true }]);
    },
    [players.length, setPlayers]
  );

  const handleClearPlayers = useCallback(() => {
    setPlayers([]);
    nextIdRef.current = 0;
  }, [setPlayers]);

  const startGame = () => {
    if (players.length >= 2) {
      navigation.navigate(nextGameRoute, forwardParams);
    } else {
      Alert.alert(addPlayerText.alertTitle, addPlayerText.alertMessage);
    }
  };

  const de = language === "de";
  const famMax = Array.isArray(familiarityScale) ? familiarityScale.length - 1 : 0;

  return (
    <View style={styles.root}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingTop: SAFE.top + 16, paddingBottom: SAFE.bottom + 32 }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <ScreenHeader
          onBack={() => navigation.goBack()}
          backLabel={de ? "Zurück" : "Back"}
          title={addPlayerText.screenTitle}
          subtitle={addPlayerText.listHint}
        />

        <Card>
          <SectionTitle right={`${players.length} / ${MAX_PLAYERS}`}>{addPlayerText.listHeader}</SectionTitle>
          {players.length === 0 ? (
            <Text style={styles.emptyText}>{addPlayerText.emptyList}</Text>
          ) : (
            <View style={styles.playerList}>
              {players.map((player) => (
                <NameContainer key={player.id != null ? String(player.id) : player.name} playerObject={player} />
              ))}
            </View>
          )}
          <PlayerInput onAddPlayer={handleAddPlayer} copy={playerInputCopy} atLimit={atPlayerLimit} />
          {players.length > 0 ? (
            <GhostButton label={addPlayerText.clearAll} icon="trash-can-outline" onPress={handleClearPlayers} style={styles.clear} />
          ) : null}
        </Card>

        {showScales ? (
          <Card>
            <SliderBlock
              title={addPlayerText.sliderCurrent}
              value={currentDrunkenness}
              max={sliderMaxIndex}
              onChange={updateSetting("currentDrunkenness", sliderMaxIndex)}
              valueLabel={mapScaleLabel(drinkingScale, currentDrunkenness)}
            />
            <SliderBlock
              title={addPlayerText.sliderDesired}
              value={desiredDrunkenness}
              max={sliderMaxIndex}
              onChange={updateSetting("desiredDrunkenness", sliderMaxIndex)}
              valueLabel={mapScaleLabel(drinkingScale, desiredDrunkenness)}
            />
            <SliderBlock
              last
              title={addPlayerText.sliderFamiliarity}
              value={familiarity}
              max={famMax}
              onChange={updateSetting("familiarity", famMax)}
              valueLabel={mapScaleLabel(familiarityScale, familiarity)}
            />
          </Card>
        ) : null}

        <PrimaryButton
          label={addPlayerText.startButton}
          icon="arrow-right"
          onPress={startGame}
          style={{ marginTop: 10 }}
          disabled={players.length < 2}
        />
        {players.length < 2 ? <Text style={styles.needMore}>{addPlayerText.alertMessage}</Text> : null}
      </ScrollView>
    </View>
  );
};

export default AddPlayer;

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: 20, width: "100%", maxWidth: 560, alignSelf: "center" },
  emptyText: { color: colors.faint, fontFamily: fonts.medium, fontSize: 14.5, marginBottom: 14 },
  playerList: { gap: 8, marginBottom: 14 },
  inputRow: { flexDirection: "row", gap: 10, alignItems: "center" },
  nameInput: {
    flex: 1, height: 50, borderRadius: radius.md, paddingHorizontal: 14,
    backgroundColor: colors.cardAlt, color: colors.text, fontFamily: fonts.semibold, fontSize: 16,
    borderWidth: 1, borderColor: colors.line,
  },
  addButton: { width: 50, height: 50, borderRadius: radius.md, backgroundColor: colors.accent, alignItems: "center", justifyContent: "center" },
  addButtonDisabled: { opacity: 0.35 },
  limit: { color: colors.muted, fontFamily: fonts.medium, fontSize: 13, marginTop: 8 },
  clear: { alignSelf: "flex-start", marginTop: 8 },
  needMore: { color: colors.faint, fontFamily: fonts.medium, fontSize: 13, textAlign: "center", marginTop: 10 },
});
