import React, { useState, useEffect, useMemo, useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator, CardStyleInterpolators } from "@react-navigation/stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { initialWindowMetrics } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

// Abstand zu Notch/Dynamic Island und Home-Balken. Die App läuft nur im Hochformat, die Werte ändern sich also nicht
const SAFE = initialWindowMetrics?.insets ?? { top: 0, bottom: 0 };
const GAME_CARD_STYLE = { paddingTop: SAFE.top, paddingBottom: SAFE.bottom, backgroundColor: "#171614" };

//Import der Datenbankvorlagen
// import { getGameData } from './src/general'; // API_RESTORE_STEP: uncomment to fetch texts from the server again
import { theOneSamplePrompts } from "./src/data/picoloTexts";
import { manyQuestionsSampleTexts } from "./src/data/manyQuestionsTexts";
import { activitySampleWords } from "./src/data/activityWords";
import { spinTheBottleTruthTexts } from "./src/data/spinTheBottleTruth";
import { spinTheBottleDareTexts } from "./src/data/spinTheBottleDare";
import { ensureContentMemoryLoaded, orderBySeenPriority } from "./src/utils/contentMemory";

//Import der Menus
import StartMenu from "./src/menus/StartMenu";
import Account from './src/menus/Account';
import MainMenu from "./src/menus/MainMenu";
import AddPlayer from "./src/menus/AddPlayer";
import PreGameSettings from "./src/menus/PreGameSettings";

//Import der Spiele
import PicoloGame from "./src/games/PicoloGame";
import ManyQuestionsGame from "./src/games/ManyQuestions";
import Kingscup from "./src/games/Kingscup";
import MaexchenGame from "./src/games/Maexchen";
import DrinkCounter from "./src/games/DrinkCounter";
import Activity from "./src/games/Activity";
import SpinTheBottle from "./src/games/SpinTheBottle";
import HorseRace from "./src/games/HorseRace";
import Schoeneberg from "./src/games/Schoeneberg";
import WhoWouldLikelyGame from "./src/games/WhoWouldLikely";
import NeverHaveIEverGame from "./src/games/NeverHaveIEver";
import PartyBoardGame from "./src/games/PartyBoardGame";
import SixBySixGame from "./src/games/SixBySix";
import SecretMission from "./src/games/SecretMission";
import { withGameChrome } from "./src/components/GameChrome";

// Alle Spiele bekommen oben links „Zurück“ und „Regeln“
const G = {
  PicoloGame: withGameChrome(PicoloGame),
  ManyQuestionsGame: withGameChrome(ManyQuestionsGame, { tips: true }),
  Kingscup: withGameChrome(Kingscup, { tips: true }),
  MaexchenGame: withGameChrome(MaexchenGame, { tips: true }),
  DrinkCounter: withGameChrome(DrinkCounter),
  Activity: withGameChrome(Activity, { tips: true }),
  SpinTheBottle: withGameChrome(SpinTheBottle, { tips: true }),
  HorseRace: withGameChrome(HorseRace, { tips: true }),
  Schoeneberg: withGameChrome(Schoeneberg, { tips: true }),
  WhoWouldLikelyGame: withGameChrome(WhoWouldLikelyGame, { tips: true }),
  NeverHaveIEverGame: withGameChrome(NeverHaveIEverGame, { tips: true }),
  PartyBoardGame: withGameChrome(PartyBoardGame),
  SixBySixGame: withGameChrome(SixBySixGame, { tips: true }),
  SecretMission: withGameChrome(SecretMission, { tips: true }),
};

//Import des Contextes -> Verwaltet globale Variablen
import { VariablesContext } from "./VariablesContext";

//Import von Hilfsfunktionen
import { normalizeCategoryKey } from "./src/utils/categoryColors";

import { enableScreens } from "react-native-screens";
import { askForRatingIfEligible } from "./src/utils/rating";
enableScreens();

const DEFAULT_DRINK_CATALOG = [
  {
    id: "beer-500",
    name: "Bier 0.5l",
    abv: 5,
    volumeMl: 500,
    quick: true,
    isHidden: false,
    color: "#F5C26B",
    icon: "🍺",
  },
  {
    id: "radler-500",
    name: "Radler 0.5l",
    abv: 2.5,
    volumeMl: 500,
    quick: false,
    isHidden: false,
    color: "#E8D56E",
    icon: "🍺",
  },
  {
    id: "water-500",
    name: "Wasser 0.5l",
    abv: 0,
    volumeMl: 500,
    quick: false,
    isHidden: true,
    color: "#88C9F9",
    icon: "💧",
  },
  {
    id: "sekt-100",
    name: "Sekt 0.1l",
    abv: 11,
    volumeMl: 100,
    quick: false,
    isHidden: true,
    color: "#F2E28A",
    icon: "🥂",
  },
  {
    id: "gin-tonic-250",
    name: "Gin Tonic 0.25l",
    abv: 12,
    volumeMl: 250,
    quick: false,
    isHidden: true,
    color: "#B6E0CE",
    icon: "🍸",
  },
  {
    id: "cola-330",
    name: "Cola 0.33l",
    abv: 0,
    volumeMl: 330,
    quick: false,
    isHidden: true,
    color: "#6B4C3B",
    icon: "🥤",
  },
  {
    id: "energy-250",
    name: "Energy 0.25l",
    abv: 0,
    volumeMl: 250,
    quick: false,
    isHidden: true,
    color: "#E06C3A",
    icon: "⚡",
  },
  {
    id: "cider-330",
    name: "Cider 0.33l",
    abv: 5,
    volumeMl: 330,
    quick: false,
    isHidden: true,
    color: "#C9D97E",
    icon: "🍏",
  },
  {
    id: "weinschorle-300",
    name: "Weinschorle 0.3l",
    abv: 6,
    volumeMl: 300,
    quick: false,
    isHidden: true,
    color: "#EAC77B",
    icon: "🍷",
  },
  {
    id: "vodka-shot-20",
    name: "Vodka 2cl",
    abv: 40,
    volumeMl: 20,
    quick: false,
    isHidden: true,
    color: "#C0E4F7",
    icon: "🥃",
  },
  {
    id: "beer-330",
    name: "Bier 0.33l",
    abv: 5,
    volumeMl: 330,
    quick: false,
    isHidden: false,
    color: "#F1B24A",
    icon: "🍻",
  },
  {
    id: "wine-150",
    name: "Wein 0.15l",
    abv: 12,
    volumeMl: 150,
    quick: true,
    isHidden: false,
    color: "#D26B6B",
    icon: "🍷",
  },
  {
    id: "shot-40",
    name: "Shot 4cl",
    abv: 40,
    volumeMl: 40,
    quick: true,
    isHidden: false,
    color: "#C97F5F",
    icon: "🥃",
  },
  {
    id: "cocktail-250",
    name: "Cocktail 0.25l",
    abv: 14,
    volumeMl: 250,
    quick: true,
    isHidden: false,
    color: "#8BC6B9",
    icon: "🍹",
  },
];

const ensureDrinkCatalogDefaults = (storedCatalog) => {
  const fallbackById = Object.fromEntries(
    DEFAULT_DRINK_CATALOG.map((item) => [item.id, item])
  );

  const byId = new Set();
  const merged = [];
  (Array.isArray(storedCatalog) ? storedCatalog : []).forEach((drink) => {
    if (!drink || !drink.id) return;
    if (byId.has(drink.id)) return;
    byId.add(drink.id);
    merged.push(drink);
  });

  DEFAULT_DRINK_CATALOG.forEach((def) => {
    if (!byId.has(def.id)) {
      merged.push(def);
      byId.add(def.id);
    }
  });

  return merged.map((drink, index) => {
    const fallback = fallbackById[drink.id];
    const normalized = { ...fallback, ...drink };

    if (fallback) {
      normalized.icon = drink.icon || fallback.icon;
      normalized.color = drink.color || fallback.color;
    } else {
      normalized.icon = drink.icon || "??";
      normalized.color =
        drink.color ||
        DEFAULT_DRINK_CATALOG[index % DEFAULT_DRINK_CATALOG.length]?.color ||
        "#F5C26B";
    }

    normalized.quick =
      typeof drink.quick === "boolean"
        ? drink.quick
        : fallback && typeof fallback.quick === "boolean"
        ? fallback.quick
        : false;
    normalized.isHidden =
      typeof drink.isHidden === "boolean" ? drink.isHidden : false;

    if (normalized.id === "cocktail-250" && !normalized.isHidden) {
      normalized.quick = true;
    }

    return normalized;
  });
};

const filterByPoolKey = (prompts, poolKey) => {
  if (!Array.isArray(prompts)) return [];
  const normalizedTarget = normalizeCategoryKey(poolKey);
  return prompts.filter(
    (entry) => normalizeCategoryKey(entry?.pool?.key) === normalizedTarget
  );
};

export default function App() {
  const [theOnePrompts, setTheOnePrompts] = useState(() => [...theOneSamplePrompts]);
  const [manyQuestions, setManyQuestions] = useState(() => [...manyQuestionsSampleTexts]);
  const [words, setWords] = useState(() => [...activitySampleWords]);
  const [drinkCatalog, setDrinkCatalog] = useState(DEFAULT_DRINK_CATALOG);
  const [drinkLog, setDrinkLog] = useState([]);
  const [theOneSettings, setTheOneSettings] = useState({
    currentDrunkenness: 4,
    desiredDrunkenness: 6,
    familiarity: 5,
  });

  // manual_approval ist im gebuendelten Content durchgaengig 0 (kein Kurations-Workflow setzt es
  // je auf 1), weshalb ein Filtern darauf hier den kompletten Prompt-Pool leerräumen würde -
  // sowohl für "The One" als auch für Flaschendrehen. Bis es eine echte Content-Moderation gibt,
  // gilt gebuendelter Content als freigegeben.
  const approvedTheOnePrompts = useMemo(
    () => (Array.isArray(theOnePrompts) ? theOnePrompts : []),
    [theOnePrompts]
  );
  const mostLikelyPrompts = useMemo(
    () => filterByPoolKey(theOnePrompts, "most-likely"),
    [theOnePrompts]
  );
  const neverHaveIEverPrompts = useMemo(
    () => filterByPoolKey(theOnePrompts, "never-have-i-ever"),
    [theOnePrompts]
  );
  // Dediziertes Truth/Dare-Set für Flaschendrehen (unabhaengig vom "The One"-Prompt-Pool).
  const spinTheBottleTruths = spinTheBottleTruthTexts;
  const spinTheBottleDares = spinTheBottleDareTexts;

  ////////////////////////////////////////////////////////
  /////////// Daten aus lokalem Speicher holen  //////////
  ////////////////////////////////////////////////////////


  // Früher kamen die Texte vom Server und wurden hier zwischengespeichert. Heute sind sie in der
  // App enthalten; alte Kopien würden neuere Texte verdecken, deshalb werden sie gelöscht.
  useEffect(() => {
    AsyncStorage.multiRemove(["texts_Picolo", "manyQuestions", "words"]).catch(() => {});
  }, []);

  // Laedt das geraeteseitige "schon gesehen"-Gedaechtnis einmalig beim App-Start. Bis das
  // erledigt ist, liefern die betroffenen useMemo-Decks unten einen normalen Zufalls-Shuffle -
  // sobald contentMemoryReady auf true kippt, werden sie mit echter Seen-Praeferenz neu berechnet.
  const [contentMemoryReady, setContentMemoryReady] = useState(false);
  useEffect(() => {
    let mounted = true;
    ensureContentMemoryLoaded().then(() => {
      if (mounted) {
        setContentMemoryReady(true);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const loadDrinkData = async () => {
      try {
        const catalogRaw = await AsyncStorage.getItem("drinkCounter_catalog");
        const logRaw = await AsyncStorage.getItem("drinkCounter_log");
        if (catalogRaw) {
          const parsed = JSON.parse(catalogRaw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setDrinkCatalog(ensureDrinkCatalogDefaults(parsed));
          } else {
            setDrinkCatalog(DEFAULT_DRINK_CATALOG);
          }
        }
        if (logRaw) {
          setDrinkLog(JSON.parse(logRaw));
        }
      } catch (error) {
        console.error("Fehler beim Laden der Getraenkedaten", error);
      }
    };
    loadDrinkData();
  }, []);

  const [players, setPlayers] = useState([]);
  const playersLoadedRef = React.useRef(false);

  useEffect(() => {
    const loadStoredPlayers = async () => {
      try {
        const storedPlayers = await AsyncStorage.getItem('theOne_players');
        if (storedPlayers) {
          const parsed = JSON.parse(storedPlayers);
          if (Array.isArray(parsed)) {
            setPlayers((current) => (current.length > 0 ? current : parsed));
          }
        }
      } catch (error) {
        console.error('Fehler beim Laden der Spielernamen', error);
      } finally {
        playersLoadedRef.current = true;
      }
    };
    loadStoredPlayers();
  }, []);

  useEffect(() => {
    // Erst speichern, wenn die gespeicherte Liste geladen ist, sonst überschreibt die leere Startliste sie
    if (!playersLoadedRef.current) return;
    const persistPlayers = async () => {
      try {
        await AsyncStorage.setItem('theOne_players', JSON.stringify(players));
      } catch (error) {
        console.error('Fehler beim Speichern der Spielernamen', error);
      }
    };
    persistPlayers();
  }, [players]);

  const Stack = createStackNavigator();
  const [infoVisible, setInfoVisible] = useState(false);
  // Sprache: gespeicherte Wahl, sonst Gerätesprache (Deutsch für de, sonst Englisch)
  const deviceLanguage = (Intl.DateTimeFormat().resolvedOptions().locale || "de").toLowerCase().startsWith("de") ? "de" : "en";
  const [language, setLanguageState] = useState(deviceLanguage);
  useEffect(() => {
    AsyncStorage.getItem("app_language").then((saved) => {
      if (saved === "de" || saved === "en") setLanguageState(saved);
    }).catch(() => {});
  }, []);
  const setLanguage = React.useCallback((next) => {
    setLanguageState((prev) => {
      const value = typeof next === "function" ? next(prev) : next;
      AsyncStorage.setItem("app_language", value).catch(() => {});
      return value;
    });
  }, []);
  const [tutorialEnabled, setTutorialEnabled] = useState(false);

  const shuffledManyQuestions = useMemo(
    () => orderBySeenPriority('manyQuestions', manyQuestions, (entry) => entry?.question_id),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [manyQuestions, contentMemoryReady]
  );
  const orderedActivityWords = useMemo(
    () => orderBySeenPriority('activityWords', words, (entry) => entry?.id),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [words, contentMemoryReady]
  );

  const navigationRef = React.useRef();
  const routeNameRef = React.useRef();

  const GAME_ROUTES = useMemo(() => new Set([
    'PicoloGame','ManyQuestionsGame','WhoWouldLikelyGame','NeverHaveIEverGame','Kingscup','MaexchenGame','Activity','DrinkCounter','SpinTheBottle','HorseRace','Schoeneberg','SixBySixGame','PartyBoardGame','SecretMission'
  ]), []);

  return (
    <VariablesContext.Provider
      value={{
        infoVisible,
        setInfoVisible,
        drinkCatalog,
        setDrinkCatalog,
        drinkLog,
        setDrinkLog,
        players,
        setPlayers,
        language,
        setLanguage,
        theOneSettings,
        setTheOneSettings,
        theOnePrompts,
        approvedTheOnePrompts,
        setTheOnePrompts,
        spinTheBottleTruths,
        spinTheBottleDares,
        mostLikelyPrompts,
        neverHaveIEverPrompts,
        manyQuestions,
        setManyQuestions,
        tutorialEnabled,
        setTutorialEnabled,
      }}
    >
      <View style={{ flex: 1, backgroundColor: "#171614" }}>
        <StatusBar style="light" />
        <NavigationContainer
          ref={navigationRef}
          onReady={() => {
            try { routeNameRef.current = navigationRef.current?.getCurrentRoute()?.name; } catch {}
          }}
          onStateChange={async () => {
            try {
              const previousRouteName = routeNameRef.current;
              const currentRouteName = navigationRef.current?.getCurrentRoute()?.name;
              if (previousRouteName && currentRouteName) {
                // if returning from any game to MainMenu, ask for rating
                if (currentRouteName === 'MainMenu' && GAME_ROUTES.has(previousRouteName)) {
                  await askForRatingIfEligible(language);
                }
              }
              routeNameRef.current = currentRouteName;
            } catch {}
          }}
        >
          <Stack.Navigator
            initialRouteName="StartMenu"
            screenOptions={{
              cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
              headerShown: false,
              cardStyle: GAME_CARD_STYLE,
            }}
          >
            <Stack.Screen name="StartMenu" component={StartMenu} options={{ cardStyle: {} }} />
            <Stack.Screen name="MainMenu" component={MainMenu} options={{ cardStyle: {} }} />
            <Stack.Screen name="Account" component={Account} options={{ cardStyle: {} }} />
            <Stack.Screen name="AddPlayer" component={AddPlayer} options={{ cardStyle: {} }} />
            <Stack.Screen name="PreGameSettings" component={PreGameSettings} options={{ cardStyle: {} }} />
            <Stack.Screen name="PicoloGame" component={G.PicoloGame} initialParams={{ theOneData: approvedTheOnePrompts }} />
            <Stack.Screen name="ManyQuestionsGame" component={G.ManyQuestionsGame} initialParams={{ manyQuestionsData: shuffledManyQuestions }} />
            <Stack.Screen name="WhoWouldLikelyGame" component={G.WhoWouldLikelyGame} />
            <Stack.Screen name="NeverHaveIEverGame" component={G.NeverHaveIEverGame} />
            <Stack.Screen name="Kingscup" component={G.Kingscup} />
            <Stack.Screen name="MaexchenGame" component={G.MaexchenGame} />
            <Stack.Screen name="Activity" component={G.Activity} initialParams={{ words: orderedActivityWords }} />
            <Stack.Screen name="DrinkCounter" component={G.DrinkCounter} />
            <Stack.Screen
              name="SpinTheBottle"
              component={G.SpinTheBottle}
              initialParams={{ textsWahrheitSpinTheBottle: spinTheBottleTruths, textsPflichtSpinTheBottle: spinTheBottleDares }}
            />
            <Stack.Screen name="HorseRace" component={G.HorseRace} />
            <Stack.Screen name="Schoeneberg" component={G.Schoeneberg} />
            <Stack.Screen name="SixBySixGame" component={G.SixBySixGame} />
            <Stack.Screen name="PartyBoardGame" component={G.PartyBoardGame} />
            <Stack.Screen name="SecretMission" component={G.SecretMission} />
          </Stack.Navigator>
        </NavigationContainer>
      </View>
    </VariablesContext.Provider>
  );
}
