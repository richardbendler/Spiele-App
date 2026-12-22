// Eigene Icons für PubologyGames: flächig, zweifarbig (Bernstein + Creme),
// passend zum dunklen Pubology-Look. Alle Icons sind auf ein 48er-Raster gezeichnet.
import React from 'react';
import Svg, { Path, Rect, Circle, G, Line } from 'react-native-svg';

const TONES = {
  // auf dunklen Kacheln (Standard)
  default: { a: '#E08E3C', d: '#8E5526', c: '#F3ECE4', k: '#302822' },
  // auf der bernsteinfarbenen Kachel
  onAccent: { a: '#1C1714', d: 'rgba(28,23,20,0.45)', c: '#FFF6EA', k: '#E08E3C' },
  // auf farbigen Spielfeldern (Bar-Odyssee)
  light: { a: '#F3ECE4', d: 'rgba(243,236,228,0.45)', c: '#E08E3C', k: 'rgba(28,23,20,0.55)' },
};

const starPath = (cx, cy, outer, inner, points = 5) => {
  let d = '';
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (Math.PI / points) * i - Math.PI / 2;
    d += `${i === 0 ? 'M' : 'L'}${(cx + r * Math.cos(angle)).toFixed(2)} ${(cy + r * Math.sin(angle)).toFixed(2)} `;
  }
  return `${d}Z`;
};

const spiralPath = (cx, cy, turns = 2.4, maxR = 15) => {
  const steps = 60;
  let d = '';
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const angle = t * turns * Math.PI * 2;
    const r = 1.5 + t * (maxR - 1.5);
    d += `${i === 0 ? 'M' : 'L'}${(cx + r * Math.cos(angle)).toFixed(2)} ${(cy + r * Math.sin(angle)).toFixed(2)} `;
  }
  return d;
};

const SPARK = 'M0 -8 C0.6 -2.6 2.6 -0.6 8 0 C2.6 0.6 0.6 2.6 0 8 C-0.6 2.6 -2.6 0.6 -8 0 C-2.6 -0.6 -0.6 -2.6 0 -8 Z';

const GLYPHS = {
  picology: (t) => (
    <>
      <Rect x={9} y={9} width={21} height={29} rx={4} fill={t.d} transform="rotate(-14 19.5 23.5)" />
      <Rect x={18} y={10} width={21} height={29} rx={4} fill={t.a} transform="rotate(8 28.5 24.5)" />
      <Path d={SPARK} fill={t.c} transform="translate(28.5 24.5) rotate(8)" />
    </>
  ),
  kingscup: (t) => (
    <>
      <Path d="M14 13 L19 18.5 L24 10 L29 18.5 L34 13 L32.5 21.5 H15.5 Z" fill={t.c} />
      <Circle cx={14} cy={12.5} r={1.8} fill={t.c} />
      <Circle cx={24} cy={9.5} r={1.8} fill={t.c} />
      <Circle cx={34} cy={12.5} r={1.8} fill={t.c} />
      <Path d="M11 24 H37 C37 31.5 31.5 35.5 24 35.5 C16.5 35.5 11 31.5 11 24 Z" fill={t.a} />
      <Rect x={22} y={34} width={4} height={5} fill={t.a} />
      <Rect x={16} y={38} width={16} height={4} rx={2} fill={t.a} />
      <Path d="M15.5 27.5 C16.5 30.5 18.5 32 21.5 32.6" stroke={t.k} strokeWidth={2} strokeLinecap="round" fill="none" opacity={0.5} />
    </>
  ),
  horseRace: (t) => (
    <>
      <Path d="M32 39 H15 C15 33.5 17.5 30.5 21 27.5 C18.5 26.8 15.5 26.6 12.6 25.8 C10.2 25.1 9.6 22.6 11.2 21 L18.6 13.2 C19.8 10 22.6 8.2 25.8 8.1 L27 4.8 L30.2 8.6 C35.4 11.2 38.4 17.4 37.6 25.2 C37 31 33.4 34.6 32 39 Z" fill={t.a} />
      <Path d="M29.6 9.8 C33.6 12.6 35.6 18 35.2 24.4" stroke={t.c} strokeWidth={2.6} strokeLinecap="round" fill="none" />
      <Circle cx={23.6} cy={15.4} r={1.7} fill={t.k} />
      <Rect x={11} y={38.5} width={26} height={4.5} rx={2.25} fill={t.d} />
    </>
  ),
  manyQuestions: (t) => (
    <>
      <Rect x={22} y={4} width={21} height={15} rx={6} fill={t.d} />
      <Rect x={6} y={10} width={33} height={24} rx={8} fill={t.a} />
      <Path d="M14 32 L12.5 41 L23 33.5 Z" fill={t.a} />
      <Path d="M18.6 18.4 C18.6 15.6 20.4 14.2 22.6 14.2 C25 14.2 26.6 15.8 26.6 17.9 C26.6 21.2 22.6 21.2 22.6 24.4" stroke={t.c} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <Circle cx={22.6} cy={28.6} r={1.9} fill={t.c} />
    </>
  ),
  whoWould: (t) => (
    <>
      <Circle cx={10.5} cy={21} r={4.5} fill={t.d} />
      <Path d="M3.5 37 C3.5 30 6.8 27.4 10.5 27.4 C14.2 27.4 17.5 30 17.5 37 Z" fill={t.d} />
      <Circle cx={37.5} cy={21} r={4.5} fill={t.d} />
      <Path d="M30.5 37 C30.5 30 33.8 27.4 37.5 27.4 C41.2 27.4 44.5 30 44.5 37 Z" fill={t.d} />
      <Circle cx={24} cy={18} r={5.6} fill={t.a} />
      <Path d="M14.6 39 C14.6 30 18.8 26 24 26 C29.2 26 33.4 30 33.4 39 Z" fill={t.a} />
      <Path d="M24 10.2 L20.2 5 H27.8 Z" fill={t.c} />
    </>
  ),
  neverHaveIEver: (t) => (
    <>
      <Rect x={14} y={9.5} width={5.4} height={17} rx={2.7} fill={t.a} stroke={t.k} strokeWidth={1.4} />
      <Rect x={19.6} y={6} width={5.4} height={20} rx={2.7} fill={t.a} stroke={t.k} strokeWidth={1.4} />
      <Rect x={25.2} y={7} width={5.4} height={19} rx={2.7} fill={t.a} stroke={t.k} strokeWidth={1.4} />
      <Rect x={30.8} y={11} width={5.2} height={15} rx={2.6} fill={t.a} stroke={t.k} strokeWidth={1.4} />
      <Rect x={7} y={21} width={5.4} height={14} rx={2.7} fill={t.a} transform="rotate(-32 9.7 28)" />
      <Path d="M13 22 H36 V33 C36 38.5 32 42 26.5 42 H22 C16.8 42 13 38 13 33 Z" fill={t.a} />
      <Path d="M18 31 C19.5 33.4 22 34.6 25 34.6" stroke={t.k} strokeWidth={1.8} strokeLinecap="round" fill="none" opacity={0.6} />
    </>
  ),
  spinTheBottle: (t) => (
    <>
      <Path d="M7.5 30.5 A17 17 0 0 1 13.5 11" stroke={t.c} strokeWidth={2.6} strokeLinecap="round" fill="none" opacity={0.85} />
      <Path d="M40.5 17.5 A17 17 0 0 1 34.5 37" stroke={t.c} strokeWidth={2.6} strokeLinecap="round" fill="none" opacity={0.85} />
      <G transform="rotate(40 24 24)">
        <Rect x={21.4} y={4.5} width={5.2} height={4} rx={1.4} fill={t.d} />
        <Rect x={21.8} y={8} width={4.4} height={9} fill={t.a} />
        <Path d="M17 23 C17 19 21.8 16.5 21.8 16.5 H26.2 C26.2 16.5 31 19 31 23 V40 C31 41.8 29.6 43 28 43 H20 C18.4 43 17 41.8 17 40 Z" fill={t.a} />
        <Rect x={17} y={27.5} width={14} height={7} fill={t.c} />
      </G>
    </>
  ),
  maexchen: (t) => (
    <>
      <G transform="rotate(-12 15.5 21.5)">
        <Rect x={5.5} y={11.5} width={20} height={20} rx={5} fill={t.d} />
        <Circle cx={15.5} cy={21.5} r={2.4} fill={t.c} />
      </G>
      <G transform="rotate(10 30.5 28.5)">
        <Rect x={19.5} y={17.5} width={22} height={22} rx={5.5} fill={t.a} />
        <Circle cx={25.5} cy={23.5} r={2.4} fill={t.k} />
        <Circle cx={35.5} cy={33.5} r={2.4} fill={t.k} />
      </G>
    </>
  ),
  schoeneberg: (t) => (
    <>
      <G transform="rotate(-6 19 24)">
        <Rect x={8.5} y={9} width={21} height={30} rx={4} fill={t.c} />
        <Path d="M19 16.5 L24.2 24 L19 31.5 L13.8 24 Z" fill={t.a} />
      </G>
      <Path d="M37.5 6.5 L43 14 H32 Z" fill={t.a} />
      <Rect x={33} y={20.5} width={9} height={2.6} rx={1.3} fill={t.d} />
      <Rect x={33} y={25} width={9} height={2.6} rx={1.3} fill={t.d} />
      <Path d="M37.5 41.5 L43 34 H32 Z" fill={t.a} />
    </>
  ),
  secretMission: (t) => (
    <>
      <Rect x={5} y={12} width={38} height={26} rx={4.5} fill={t.a} />
      <Path d="M6.5 14.5 L24 28 L41.5 14.5" stroke={t.k} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" fill="none" />
      <Path d="M6.5 36 L18.5 24.5 M41.5 36 L29.5 24.5" stroke={t.k} strokeWidth={1.8} strokeLinecap="round" fill="none" opacity={0.5} />
      <Circle cx={24} cy={28.5} r={6.6} fill="#E07A6B" />
      <Path d={starPath(24, 28.8, 3.6, 1.6)} fill={t.c} />
    </>
  ),
  sixBySix: (t) => {
    const pattern = ['d', 'a', 'd', 'd', 'c', 'd', 'a', 'd', 'd'];
    const pos = [7, 19, 31];
    return (
      <>
        {pattern.map((p, i) => (
          <Rect key={i} x={pos[i % 3]} y={pos[Math.floor(i / 3)]} width={10} height={10} rx={2.6} fill={t[p]} />
        ))}
      </>
    );
  },
  partyBoard: (t) => (
    <>
      <Path d="M9 39 C20 41 13 27 22 26 C29 25.2 27 33 33 31" stroke={t.d} strokeWidth={5} strokeLinecap="round" strokeDasharray="0.1 6.5" fill="none" />
      <Circle cx={9} cy={39} r={4.6} fill={t.a} />
      <Circle cx={22} cy={26} r={3.8} fill={t.c} />
      <Rect x={31.5} y={6} width={3.4} height={27} rx={1.7} fill={t.c} />
      <Path d="M34.9 6.5 L45 11.5 L34.9 17 Z" fill={t.a} />
      <Rect x={28} y={31.5} width={10.5} height={4} rx={2} fill={t.c} />
    </>
  ),
  drinkCounter: (t) => (
    <>
      <Rect x={10} y={15} width={20} height={26} rx={3.5} fill={t.a} />
      <Path d="M30 20 H34 C36.2 20 37.5 21.3 37.5 23.5 V30 C37.5 32.2 36.2 33.5 34 33.5 H30" stroke={t.a} strokeWidth={3.6} fill="none" />
      <Rect x={15} y={21} width={2.4} height={14} rx={1.2} fill={t.k} opacity={0.5} />
      <Rect x={21.6} y={21} width={2.4} height={14} rx={1.2} fill={t.k} opacity={0.5} />
      <Circle cx={13.5} cy={14} r={4} fill={t.c} />
      <Circle cx={20} cy={11.5} r={5} fill={t.c} />
      <Circle cx={26.5} cy={13.8} r={4.2} fill={t.c} />
      <Rect x={10} y={13} width={20} height={5} fill={t.c} />
    </>
  ),
  die: (t) => (
    <>
      <Rect x={7} y={7} width={34} height={34} rx={9} fill={t.a} />
      <Circle cx={16} cy={16} r={3} fill={t.k} />
      <Circle cx={32} cy={16} r={3} fill={t.k} />
      <Circle cx={24} cy={24} r={3} fill={t.k} />
      <Circle cx={16} cy={32} r={3} fill={t.k} />
      <Circle cx={32} cy={32} r={3} fill={t.k} />
    </>
  ),
  star: (t) => <Path d={starPath(24, 25.5, 18, 8)} fill={t.a} stroke={t.a} strokeWidth={2.5} strokeLinejoin="round" />,
  crown: (t) => (
    <>
      <Path d="M7 16 L16 25 L24 10 L32 25 L41 16 L38 36 H10 Z" fill={t.a} stroke={t.a} strokeWidth={2} strokeLinejoin="round" />
      <Circle cx={7} cy={15} r={3} fill={t.a} />
      <Circle cx={24} cy={9} r={3} fill={t.a} />
      <Circle cx={41} cy={15} r={3} fill={t.a} />
      <Rect x={10} y={37.5} width={28} height={4.5} rx={2.25} fill={t.d} />
      <Circle cx={24} cy={29} r={2.6} fill={t.c} />
    </>
  ),
  // Felder der Bar-Odyssee
  tileStart: (t) => (
    <>
      <Rect x={10} y={6} width={3.4} height={37} rx={1.7} fill={t.a} />
      <Rect x={13.4} y={8} width={25} height={17} rx={1.5} fill={t.a} />
      {[0, 1, 2, 3].map((c) => [0, 1].map((r) => ((c + r) % 2 === 0 ? (
        <Rect key={`${c}-${r}`} x={13.4 + c * 6.25} y={8 + r * 8.5} width={6.25} height={8.5} fill={t.k} />
      ) : null)))}
    </>
  ),
  tileBonus: (t) => (
    <>
      <Rect x={8} y={32} width={32} height={9} rx={4.5} fill={t.a} stroke={t.k} strokeWidth={1.6} />
      <Rect x={8} y={24.5} width={32} height={9} rx={4.5} fill={t.a} stroke={t.k} strokeWidth={1.6} />
      <Circle cx={24} cy={15} r={10} fill={t.a} stroke={t.k} strokeWidth={1.6} />
      <Path d={starPath(24, 15.4, 5.2, 2.2)} fill={t.k} />
    </>
  ),
  tileDrink: (t) => (
    <>
      <Path d="M8 9 H40 L24 27 Z" fill={t.a} />
      <Rect x={22.5} y={26} width={3} height={11} fill={t.a} />
      <Rect x={15.5} y={36} width={17} height={4} rx={2} fill={t.a} />
      <Line x1={31} y1={15} x2={36.5} y2={5} stroke={t.k} strokeWidth={1.8} strokeLinecap="round" />
      <Circle cx={30.5} cy={15.5} r={3.2} fill={t.k} />
    </>
  ),
  tileStar: (t) => <Path d={starPath(24, 25.5, 18, 8)} fill={t.a} stroke={t.a} strokeWidth={2.5} strokeLinejoin="round" />,
  tileWarp: (t) => <Path d={spiralPath(24, 24)} stroke={t.a} strokeWidth={3.6} strokeLinecap="round" fill="none" />,
  tileDuel: (t) => <Path d="M27.5 4 L12 27 H22 L18.5 44 L36 19.5 H26 Z" fill={t.a} strokeLinejoin="round" />,
  tileTruthOrDare: (t) => (
    <>
      <Circle cx={24} cy={24} r={17} fill={t.a} />
      <Circle cx={24} cy={24} r={11.5} fill={t.k} />
      <Circle cx={24} cy={24} r={6.5} fill={t.a} />
      <Circle cx={24} cy={24} r={2.4} fill={t.k} />
    </>
  ),
  tileTheOne: (t) => (
    <>
      <Rect x={13} y={7} width={22} height={32} rx={4} fill={t.a} transform="rotate(8 24 23)" />
      <Path d={SPARK} fill={t.k} transform="translate(24 23) rotate(8) scale(1.15)" />
    </>
  ),
  tileLounge: (t) => (
    <>
      <Rect x={11} y={9} width={26} height={19} rx={5} fill={t.a} opacity={0.7} />
      <Rect x={8} y={24} width={32} height={10} rx={4} fill={t.a} />
      <Rect x={5} y={20} width={7} height={17} rx={3.5} fill={t.a} />
      <Rect x={36} y={20} width={7} height={17} rx={3.5} fill={t.a} />
      <Rect x={10} y={35} width={3.2} height={6} rx={1.4} fill={t.a} />
      <Rect x={34.8} y={35} width={3.2} height={6} rx={1.4} fill={t.a} />
    </>
  ),
};

export function GameIcon({ name, size = 24, tone = 'default' }) {
  const glyph = GLYPHS[name];
  if (!glyph) return null;
  const t = TONES[tone] || TONES.default;
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      {glyph(t)}
    </Svg>
  );
}

// Schlichte Bedien-Icons mit runden Strichenden
const UI = {
  chevronRight: 'M18 10 L32 24 L18 38',
  chevronLeft: 'M30 10 L16 24 L30 38',
  close: 'M13 13 L35 35 M35 13 L13 35',
  plus: 'M24 11 V37 M11 24 H37',
  arrowRight: 'M9 24 H37 M26 13 L37 24 L26 35',
  trash: 'M12 15 H36 M20 15 V11 H28 V15 M15 15 L17 38 H31 L33 15',
};

export function UIIcon({ name, size = 20, color = '#F3ECE4', strokeWidth = 4 }) {
  if (name === 'star') {
    return (
      <Svg width={size} height={size} viewBox="0 0 48 48">
        <Path d={starPath(24, 25.5, 18, 8)} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
      </Svg>
    );
  }
  const d = UI[name];
  if (!d) return null;
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Path d={d} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  );
}

// Getränke als Glasformen; die Flüssigkeit bekommt die Farbe des Getränks
const GLASS_BY_EMOJI = {
  '🍺': 'mug', '🍻': 'mug', '💧': 'water', '🥂': 'flute', '🍾': 'flute', '🍸': 'martini',
  '🥤': 'cup', '⚡': 'can', '🍏': 'highball', '🧃': 'highball', '🍷': 'wine', '🥃': 'tumbler', '🍹': 'highball',
};

export const glassKindFor = (drink) => {
  if (!drink) return 'tumbler';
  if (drink.icon && GLASS_BY_EMOJI[drink.icon]) return GLASS_BY_EMOJI[drink.icon];
  const n = `${drink.id || ''} ${drink.name || ''}`.toLowerCase();
  if (/bier|beer|radler|pils|weizen|lager|ale/.test(n)) return 'mug';
  if (/wasser|water/.test(n)) return 'water';
  if (/sekt|champ|prosecco|cava/.test(n)) return 'flute';
  if (/wein|wine|rosé|rose/.test(n)) return 'wine';
  if (/martini|cosmo/.test(n)) return 'martini';
  if (/energy|mate|red ?bull/.test(n)) return 'can';
  if (/cola|limo|soda|fanta|sprite|soft/.test(n)) return 'cup';
  if (/shot|schnaps|whisk|rum|vodka|wodka|gin|tequila|korn|jäger/.test(n)) return 'tumbler';
  return 'highball';
};

export function DrinkIcon({ drink, size = 28, color }) {
  const kind = glassKindFor(drink);
  const liquid = color || drink?.color || '#E08E3C';
  const glass = '#F3ECE4';
  const sw = 2.2;
  const body = { fill: 'rgba(243,236,228,0.10)', stroke: glass, strokeWidth: sw, strokeLinejoin: 'round' };
  let content = null;
  switch (kind) {
    case 'mug':
      content = (
        <>
          <Rect x={13} y={17} width={16} height={21} rx={1.5} fill={liquid} />
          <Rect x={11} y={12} width={20} height={28} rx={3} {...body} fill="none" />
          <Path d="M31 18 H35 C37 18 38 19 38 21 V30 C38 32 37 33 35 33 H31" stroke={glass} strokeWidth={sw} fill="none" />
          <Circle cx={14.5} cy={13} r={3.4} fill={glass} />
          <Circle cx={20.5} cy={11.4} r={4} fill={glass} />
          <Circle cx={26.5} cy={12.8} r={3.6} fill={glass} />
          <Rect x={11} y={12} width={20} height={4} fill={glass} />
        </>
      );
      break;
    case 'water':
      content = (
        <>
          <Path d="M13.6 22 H34.4 L33 39 H15 Z" fill={liquid} />
          <Path d="M12 9 H36 L33 40 H15 Z" {...body} />
          <Path d="M17 15 L18 30" stroke={glass} strokeWidth={1.6} strokeLinecap="round" opacity={0.6} />
        </>
      );
      break;
    case 'flute':
      content = (
        <>
          <Path d="M19.2 12 H28.8 C28.8 19 27.4 23.4 24 24.2 C20.6 23.4 19.2 19 19.2 12 Z" fill={liquid} />
          <Path d="M18 5 H30 C30 18 28.4 25 24 26 C19.6 25 18 18 18 5 Z" {...body} />
          <Line x1={24} y1={26} x2={24} y2={39} stroke={glass} strokeWidth={sw} />
          <Line x1={17.5} y1={40.5} x2={30.5} y2={40.5} stroke={glass} strokeWidth={sw + 0.4} strokeLinecap="round" />
          <Circle cx={23} cy={18} r={0.9} fill={glass} />
          <Circle cx={25.4} cy={15} r={0.8} fill={glass} />
        </>
      );
      break;
    case 'martini':
      content = (
        <>
          <Path d="M12.6 13 H35.4 L24 23.6 Z" fill={liquid} />
          <Path d="M8 8.5 H40 L24 26 Z" {...body} />
          <Line x1={24} y1={26} x2={24} y2={39} stroke={glass} strokeWidth={sw} />
          <Line x1={17} y1={40.5} x2={31} y2={40.5} stroke={glass} strokeWidth={sw + 0.4} strokeLinecap="round" />
          <Line x1={29} y1={15} x2={34} y2={6} stroke={glass} strokeWidth={1.6} strokeLinecap="round" />
          <Circle cx={28.6} cy={15.6} r={2.6} fill="#9BB85A" />
        </>
      );
      break;
    case 'wine':
      content = (
        <>
          <Path d="M15.6 13 H32.4 C32 18.6 29.4 22 24 22.2 C18.6 22 16 18.6 15.6 13 Z" fill={liquid} />
          <Path d="M15 5 H33 C33 16.5 30 23 24 23.6 C18 23 15 16.5 15 5 Z" {...body} />
          <Line x1={24} y1={23.6} x2={24} y2={39} stroke={glass} strokeWidth={sw} />
          <Line x1={16.5} y1={40.5} x2={31.5} y2={40.5} stroke={glass} strokeWidth={sw + 0.4} strokeLinecap="round" />
        </>
      );
      break;
    case 'tumbler':
      content = (
        <>
          <Path d="M12.5 27 H35.5 L34.8 38.6 H13.2 Z" fill={liquid} />
          <Rect x={16} y={22} width={8} height={8} rx={1.5} fill={glass} opacity={0.55} transform="rotate(-14 20 26)" />
          <Path d="M11 15 H37 L35.5 40 H12.5 Z" {...body} />
        </>
      );
      break;
    case 'cup':
      content = (
        <>
          <Path d="M13.5 15 H34.5 L31.8 42 H16.2 Z" fill={liquid} />
          <Rect x={14.6} y={24} width={18.8} height={6} fill={glass} opacity={0.85} />
          <Rect x={11} y={11.5} width={26} height={4.5} rx={2.25} fill={glass} />
          <Line x1={27} y1={11.5} x2={32} y2={3} stroke={glass} strokeWidth={3} strokeLinecap="round" />
        </>
      );
      break;
    case 'can':
      content = (
        <>
          <Rect x={14} y={9} width={20} height={32} rx={4} fill={liquid} />
          <Rect x={15} y={6} width={18} height={4.5} rx={2} fill={glass} />
          <Path d="M26 14 L19.5 25.5 H24.5 L22 35 L29 22.5 H24 Z" fill="#1C1714" />
        </>
      );
      break;
    default: // highball
      content = (
        <>
          <Path d="M15 17 H33 L31.6 40.5 H16.4 Z" fill={liquid} />
          <Path d="M14 8 H34 L32 42 H16 Z" {...body} />
          <Line x1={27} y1={30} x2={31} y2={3} stroke={glass} strokeWidth={2.6} strokeLinecap="round" />
          <Path d="M29 8.5 A5.5 5.5 0 0 0 40 8.5 Z" fill="#9BB85A" />
        </>
      );
  }
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      {content}
    </Svg>
  );
}

export default GameIcon;
