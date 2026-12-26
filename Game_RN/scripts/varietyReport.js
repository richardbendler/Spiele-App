// Abwechslungs-Bericht: Reichen die Inhalte, damit sich Runden nicht wiederholen?
// Aufruf (in Game_RN): node scripts/varietyReport.js
//
// Für jedes Spiel mit Reglern und für typische Einstellungen werden mehrere Abende hintereinander
// simuliert, mit derselben Stapel-Logik wie in der App und mit dem Gedächtnis für gespielte Karten.
//
// Kennzahlen pro Spiel und Einstellung:
// - Frische Abende: wie viele Abende in Folge mindestens 85 % neue Karten bringen (höchstens 6).
//   Karten, die sich wiederholen dürfen (z. B. "Alle trinken"), zählen dabei nicht mit.
// - Passung: mittlere Abweichung der Karten von der gewünschten Wildheit auf der festen Skala des
//   Spiels, 0 = perfekt, 1 = völlig daneben. Eine halbe Stufe Abweichung zählt noch nicht. Gemessen
//   an den Abenden 1 bis 4. Die oberste Stufe ist bewusst selten (nicht derb werden), deshalb liegt
//   die Passung bei "Alles auf Max" nie ganz bei 0.
// - Ziel: mindestens 4 frische Abende und Passung höchstens 0,2. Darunter steht "ZU WENIG".
// - Ein Abend: The One 50 Karten, Ich hab noch nie / Wer würde eher / Viele Fragen je 20,
//   Flaschendrehen je 8 Wahrheit und 8 Pflicht (der Rest der Drehungen sind Schlucke).
const path = require('path');
const fs = require('fs');
const Module = require('module');

const ROOT = path.resolve(__dirname, '..');
const babel = require(path.join(ROOT, 'node_modules/@babel/core'));
const plugin = path.join(ROOT, 'node_modules/@babel/plugin-transform-modules-commonjs');
const origJs = Module._extensions['.js'];
Module._extensions['.js'] = function (mod, filename) {
  if (filename.includes('node_modules')) return origJs(mod, filename);
  const src = fs.readFileSync(filename, 'utf8');
  const out = babel.transformSync(src, { filename, babelrc: false, configFile: false, plugins: [plugin] });
  mod._compile(out.code, filename);
};
// AsyncStorage gibt es hier nicht: Ersatz im Speicher
const memory = {};
const stub = { getItem: async (k) => memory[k] ?? null, setItem: async (k, v) => { memory[k] = v; }, multiRemove: async () => {} };
const origLoad = Module._load;
Module._load = function (req, ...rest) {
  if (req === '@react-native-async-storage/async-storage') return { __esModule: true, default: stub, ...stub };
  return origLoad.call(this, req, ...rest);
};

const EVENINGS = 6;
const FRESH_MIN = 0.85;
const GOAL_EVENINGS = 4;
const GOAL_FIT = 0.2;

// Typische Runden: [Name, Stimmung gerade, wie wild, wie gut kennt ihr euch]
const PROFILES = [
  ['Ruhig, Fremde', 0, 0, 0],
  ['Gemütlich', 2, 4, 3],
  ['Standard', 4, 6, 5],
  ['Wild, Fremde', 6, 9, 1],
  ['Steigerung 0→9', 0, 9, 6],
  ['Alles auf Max', 9, 9, 9],
];

// Karten, die sich wiederholen dürfen: reine Spielmechanik ohne Pointe
const REPEATABLE_POOLS = new Set([
  'everyone-drink', 'targeted-drink', 'neighbor-action', 'chug', 'shot-card',
  'best-distributor', 'worst-drinker', 'timer-countdown', 'timer-counter',
]);

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

async function main() {
  const mem = require(path.join(ROOT, 'src/utils/contentMemory.js'));
  const { buildTunedDeck, pickTuned, readSettings, targetAt } = require(path.join(ROOT, 'src/utils/roundTuning.js'));
  const { theOneSamplePrompts } = require(path.join(ROOT, 'src/data/picoloTexts/index.js'));
  const { buildTheOneDeck } = require(path.join(ROOT, 'src/games/sublements/theOneDeckBuilder.js'));
  const { manyQuestionsSampleTexts } = require(path.join(ROOT, 'src/data/manyQuestionsTexts.js'));
  const { spinTheBottleTruthTexts } = require(path.join(ROOT, 'src/data/spinTheBottleTruth.js'));
  const { spinTheBottleDareTexts } = require(path.join(ROOT, 'src/data/spinTheBottleDare.js'));

  const pool = (key) => theOneSamplePrompts.filter((p) => p.pool.key === key);
  const players = ['A', 'B', 'C', 'D', 'E'].map((name) => ({ name, drinks: true }));

  // Jedes Spiel: wie ein Abend gebaut wird, wie viele Karten ein Abend hat, die feste Skala
  const games = [
    {
      name: 'The One', perEvening: 50, scale: [1, 6], ns: 'theOne',
      id: (p) => p.content, level: (p) => p.metadata.recommendedDrunkLevel,
      repeatable: (p) => REPEATABLE_POOLS.has(p.pool?.key) || String(p.id || '').startsWith('team-'),
      evening: (s) => buildTheOneDeck(theOneSamplePrompts, s, { players, language: 'de' }),
    },
    // Wer würde eher endet bewusst bei Stufe 5 (keine Karte auf Stufe 6), daher die kürzere Skala
    ...[['Ich hab noch nie', 'never-have-i-ever', [2, 6]], ['Wer würde eher', 'most-likely', [2, 5]]].map(([name, key, scale]) => ({
      name, perEvening: 20, scale, ns: 'theOne:' + key,
      id: (p) => p.content, level: (p) => p.metadata.recommendedDrunkLevel, repeatable: () => false,
      evening: (s) => buildTunedDeck(pool(key), {
        namespace: 'theOne:' + key, settings: s, getId: (p) => p.content,
        getIntensity: (p) => p.metadata.recommendedDrunkLevel, getDepth: (p) => p.metadata.familiarityFloor,
      }),
    })),
    {
      name: 'Viele Fragen', perEvening: 20, scale: [1, 3], ns: 'manyQuestions',
      id: (q) => q.question_id, level: (q) => q.spice, repeatable: () => false,
      evening: (s) => buildTunedDeck(manyQuestionsSampleTexts, {
        namespace: 'manyQuestions', settings: s, getId: (q) => q.question_id,
        getIntensity: (q) => q.spice, getDepth: (q) => q.depth,
      }),
    },
    ...[['Flaschendrehen Wahrheit', spinTheBottleTruthTexts, 'spinTheBottleTruth'], ['Flaschendrehen Pflicht', spinTheBottleDareTexts, 'spinTheBottleDare']].map(([name, list, ns]) => ({
      name, perEvening: 8, scale: [1, 5], ns,
      id: (e) => e.question_id, level: (e) => e.intensity, repeatable: () => false,
      // wie in SpinTheBottle.js: Obergrenze aus Mut-Regler und aktueller Stimmung, je Drehung eine Karte
      evening: (s, cards) => {
        const ceil = (v) => Math.min(5, Math.ceil((clamp(v, 0, 9) + 1) / 2));
        const out = [];
        for (let i = 0; i < cards; i += 1) {
          const mood = s.currentDrunkenness + (s.desiredDrunkenness - s.currentDrunkenness) * Math.min(1, i / (cards - 1));
          const top = Math.min(ceil(s.familiarity), ceil(mood));
          const eligible = list.filter((e) => e.intensity <= top);
          const pick = pickTuned(eligible, { namespace: ns, getId: (e) => e.question_id, getIntensity: (e) => e.intensity, target: 0.75 });
          if (!pick) break;
          mem.markContentSeen(ns, [pick.question_id]);
          out.push(pick);
        }
        return out;
      },
      // Bei Flaschendrehen ist das Ziel die Obergrenze, nicht die Wunschstimmung
      targetFor: (s, i, cards) => {
        const ceil = (v) => Math.min(5, Math.ceil((clamp(v, 0, 9) + 1) / 2));
        const mood = s.currentDrunkenness + (s.desiredDrunkenness - s.currentDrunkenness) * Math.min(1, i / (cards - 1));
        // Karten bis eine Stufe unter der Obergrenze passen gut, deshalb das Ziel knapp darunter
        return Math.max(0, (Math.min(ceil(s.familiarity), ceil(mood)) - 1.5) / 4);
      },
      marksItself: true,
    })),
  ];

  const rows = [];
  for (const g of games) {
    for (const [pname, cur, des, fam] of PROFILES) {
      // frisches Gerät für jede Kombination
      const store = await mem.ensureContentMemoryLoaded();
      store.pools = {};
      store.seq = 0;
      const settings = { currentDrunkenness: cur, desiredDrunkenness: des, familiarity: fam };
      const prefs = readSettings(settings);
      const shown = new Set();
      let freshEvenings = 0;
      let streak = true;
      let fitSum = 0;
      let fitN = 0;
      const freshShares = [];
      for (let e = 0; e < EVENINGS; e += 1) {
        const deck = g.evening(settings, g.perEvening).slice(0, g.perEvening);
        let fresh = 0;
        let counted = 0;
        deck.forEach((card, i) => {
          const id = g.id(card);
          if (!g.repeatable(card)) {
            counted += 1;
            if (!shown.has(id)) fresh += 1;
          }
          shown.add(id);
          if (e < 4) {
            const [lo, hi] = g.scale;
            const norm = clamp((g.level(card) - lo) / (hi - lo), 0, 1);
            const target = g.targetFor ? g.targetFor(settings, i, deck.length) : targetAt(prefs, i, Math.min(40, deck.length));
            // Eine halbe Stufe daneben gilt noch als passend
            const tolerance = 0.5 / (hi - lo);
            fitSum += Math.max(0, Math.abs(norm - target) - tolerance);
            fitN += 1;
          }
        });
        if (!g.marksItself) mem.markContentSeen(g.ns, deck.map(g.id));
        const share = counted > 0 ? fresh / counted : 1;
        freshShares.push(share);
        if (deck.length < g.perEvening * 0.9) streak = false; // Abend nicht voll bekommen
        if (streak && share >= FRESH_MIN) freshEvenings += 1;
        else streak = false;
      }
      const fit = fitN ? fitSum / fitN : 1;
      const ok = freshEvenings >= GOAL_EVENINGS && fit <= GOAL_FIT;
      rows.push({ g: g.name, p: pname, freshEvenings, fit, ok, shares: freshShares });
    }
  }

  const pad = (s, n) => String(s).padEnd(n);
  console.log(pad('Spiel', 25) + pad('Einstellung', 17) + pad('frische Abende', 16) + pad('Passung', 9) + 'Anteil neu je Abend');
  let lastGame = '';
  rows.forEach((r) => {
    if (r.g !== lastGame && lastGame) console.log('');
    lastGame = r.g;
    console.log(
      pad(r.g, 25) + pad(r.p, 17) + pad(`${r.freshEvenings} von ${EVENINGS}`, 16) + pad(r.fit.toFixed(2), 9) +
      pad(r.shares.map((x) => Math.round(x * 100)).join(' '), 26) + (r.ok ? 'ok' : 'ZU WENIG'),
    );
  });
  const bad = rows.filter((r) => !r.ok).length;
  console.log(`\n${rows.length - bad} von ${rows.length} Kombinationen erreichen das Ziel (≥ ${GOAL_EVENINGS} frische Abende, Passung ≤ ${GOAL_FIT}).`);
}

main();
