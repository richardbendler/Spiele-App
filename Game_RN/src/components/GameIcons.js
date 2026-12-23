// Icons der Plattform: auf dem iPhone SF Symbols, auf Android Material Icons.
// So sehen die Symbole aus wie in den Apps von Apple und Google.
import React from 'react';
import { Platform } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { MaterialIcons } from '@expo/vector-icons';

const TONES = {
  default: '#5CC28A',
  onAccent: '#FFFFFF',
  light: '#F3EEE3',
};

// Name → [SF Symbol, Material Icon]
const SYMBOLS = {
  // Spiele
  picology: ['text.bubble.fill', 'chat'],
  kingscup: ['crown.fill', 'emoji-events'],
  horseRace: ['flag.checkered', 'sports-score'],
  manyQuestions: ['questionmark.bubble.fill', 'quiz'],
  whoWould: ['person.2.fill', 'groups'],
  neverHaveIEver: ['hand.raised.fill', 'front-hand'],
  spinTheBottle: ['arrow.triangle.2.circlepath', 'autorenew'],
  maexchen: ['dice.fill', 'casino'],
  schoeneberg: ['rectangle.stack.fill', 'style'],
  secretMission: ['theatermasks.fill', 'theater-comedy'],
  sixBySix: ['square.grid.3x3.fill', 'grid-view'],
  partyBoard: ['map.fill', 'map'],
  drinkCounter: ['wineglass.fill', 'local-bar'],
  // Allgemein
  die: ['dice.fill', 'casino'],
  star: ['star.fill', 'star'],
  crown: ['crown.fill', 'emoji-events'],
  // Felder der Bar-Odyssee
  tileStart: ['flag.fill', 'flag'],
  tileBonus: ['dollarsign.circle.fill', 'monetization-on'],
  tileDrink: ['wineglass.fill', 'local-bar'],
  tileStar: ['star.fill', 'star'],
  tileWarp: ['arrow.left.arrow.right', 'swap-horiz'],
  tileDuel: ['bolt.fill', 'flash-on'],
  tileTruthOrDare: ['questionmark.circle.fill', 'help'],
  tileTheOne: ['text.bubble.fill', 'chat'],
  tileLounge: ['sofa.fill', 'weekend'],
  // Bedienung
  chevronRight: ['chevron.right', 'chevron-right'],
  chevronLeft: ['chevron.left', 'arrow-back'],
  close: ['xmark', 'close'],
  plus: ['plus', 'add'],
  arrowRight: ['arrow.right', 'arrow-forward'],
  trash: ['trash', 'delete-outline'],
  starOutline: ['star', 'star-border'],
};

function NativeIcon({ symbol, size, color }) {
  if (!symbol) return null;
  const [ios, android] = symbol;
  if (Platform.OS === 'ios') {
    return <SymbolView name={ios} size={size} tintColor={color} style={{ width: size, height: size }} />;
  }
  return <MaterialIcons name={android} size={size} color={color} />;
}

export function GameIcon({ name, size = 24, tone = 'default', color }) {
  return <NativeIcon symbol={SYMBOLS[name]} size={size} color={color || TONES[tone] || TONES.default} />;
}

export function UIIcon({ name, size = 20, color = '#F3EEE3' }) {
  const key = name === 'star' ? 'starOutline' : name;
  return <NativeIcon symbol={SYMBOLS[key]} size={size} color={color} />;
}

// Getränke: Symbol nach Art des Getränks, in der Farbe des Getränks
const DRINK_SYMBOLS = {
  beer: ['mug.fill', 'sports-bar'],
  wine: ['wineglass.fill', 'wine-bar'],
  cocktail: ['wineglass', 'local-bar'],
  shot: ['flame.fill', 'liquor'],
  coffee: ['cup.and.saucer.fill', 'local-cafe'],
  soft: ['takeoutbag.and.cup.and.straw.fill', 'local-drink'],
  energy: ['bolt.fill', 'bolt'],
  water: ['drop.fill', 'water-drop'],
};

const KIND_BY_EMOJI = {
  '🍺': 'beer', '🍻': 'beer', '💧': 'water', '🥂': 'wine', '🍾': 'wine', '🍸': 'cocktail', '🍹': 'cocktail',
  '🥤': 'soft', '🧃': 'soft', '🍏': 'soft', '⚡': 'energy', '🍷': 'wine', '🥃': 'shot', '☕': 'coffee',
};

export const glassKindFor = (drink) => {
  if (!drink) return 'cocktail';
  if (drink.icon && KIND_BY_EMOJI[drink.icon]) return KIND_BY_EMOJI[drink.icon];
  const n = `${drink.id || ''} ${drink.name || ''}`.toLowerCase();
  if (/bier|beer|radler|pils|weizen|lager|ale/.test(n)) return 'beer';
  if (/wasser|water/.test(n)) return 'water';
  if (/sekt|champ|prosecco|cava|wein|wine|rosé|rose/.test(n)) return 'wine';
  if (/kaffee|coffee|espresso|\btee\b|\btea\b/.test(n)) return 'coffee';
  if (/energy|mate|red ?bull/.test(n)) return 'energy';
  if (/cola|limo|soda|fanta|sprite|soft|saft|juice/.test(n)) return 'soft';
  if (/shot|schnaps|whisk|rum|vodka|wodka|gin|tequila|korn|jäger/.test(n)) return 'shot';
  return 'cocktail';
};

export function DrinkIcon({ drink, size = 28, color }) {
  return <NativeIcon symbol={DRINK_SYMBOLS[glassKindFor(drink)]} size={size} color={color || drink?.color || TONES.default} />;
}

export default GameIcon;
