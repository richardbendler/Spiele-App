// Stellt aus einem Fragen-Pool einen Stapel zusammen, der zu den drei Reglern vor dem Spiel passt.
//
// - "Wie ist die Stimmung gerade?" (currentDrunkenness, 0-9): so wild beginnt der Stapel.
// - "Wie wild soll der Abend werden?" (desiredDrunkenness, 0-9): dahin steigert (oder senkt) er
//   sich über die ersten RAMP_CARDS Karten, danach bleibt er dort.
// - "Wie gut kennt ihr euch schon?" (familiarity, 0-9): wie persönlich eine Karte höchstens sein
//   darf, und bei hohen Werten werden persönlichere Karten bevorzugt.
//
// Die Wildheit wird auf der Skala des Pools verglichen (sanfteste bis wildeste Stufe dieses Spiels).
// Halb zählt die feste Stufe, halb der Rang: so heißt "gemütlich" wirklich mittlere Karten, und bei
// ungleich verteilten Stufen landet trotzdem nicht alles auf denselben wenigen Karten.
//
// Zusätzlich gilt das Gedächtnis aus contentMemory.js: nie gesehene Karten schlagen gesehene, und
// lange nicht gesehene schlagen gerade gesehene. Ein kleiner Zufallsanteil sorgt dafür, dass zwei
// Runden mit denselben Einstellungen nie gleich aussehen.
import { getSeenSequence } from './contentMemory';

export const RAMP_CARDS = 40;

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const slider = (v, fallback) => {
  const n = Number(v);
  return clamp(Number.isFinite(n) ? n : fallback, 0, 9) / 9;
};

export const readSettings = (settings = {}) => ({
  start: slider(settings.currentDrunkenness, 4),
  goal: slider(settings.desiredDrunkenness, 6),
  closeness: slider(settings.familiarity, 4),
});

// Ziel-Wildheit (0..1) an Position `index` des Stapels.
export const targetAt = (prefs, index, ramp = RAMP_CARDS) => {
  const p = ramp > 1 ? clamp(index / (ramp - 1), 0, 1) : 1;
  return prefs.start + (prefs.goal - prefs.start) * p;
};

// Rang-Normierung: gleiche Werte bekommen den mittleren Rang. Ergebnis 0..1.
const rankNormalise = (values) => {
  const n = values.length;
  const sorted = values.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]);
  const out = new Array(n).fill(0.5);
  let i = 0;
  while (i < n) {
    let j = i;
    while (j + 1 < n && sorted[j + 1][0] === sorted[i][0]) j += 1;
    const mid = n > 1 ? (i + j) / 2 / (n - 1) : 0.5;
    for (let k = i; k <= j; k += 1) out[sorted[k][1]] = mid;
    i = j + 1;
  }
  return out;
};

// Min-Max-Normierung für "wie persönlich". Hier zählt der absolute Abstand, nicht der Rang:
// bei "gerade kennengelernt" sollen wirklich nur die harmlosen Karten kommen.
const rangeNormalise = (values) => {
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  return values.map((v) => (hi > lo ? (v - lo) / (hi - lo) : 0));
};

const num = (v, fallback) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);

/**
 * @param items      Pool
 * @param options.getId        stabile Kennung (für das Gedächtnis)
 * @param options.getIntensity Wildheit, beliebige Skala (höher = wilder)
 * @param options.getDepth     wie persönlich, beliebige Skala (höher = persönlicher)
 * @param options.namespace    Gedächtnis-Bereich in contentMemory
 * @param options.settings     die drei Regler
 * @param options.maxCards     Länge des Stapels (Standard: ganzer passender Pool)
 * @param options.random       für Tests austauschbar
 */
export function buildTunedDeck(items, options = {}) {
  const list = Array.isArray(items) ? items.filter(Boolean) : [];
  if (list.length === 0) return [];
  const {
    getId = (x) => x?.id,
    getIntensity = () => 1,
    getDepth = () => 1,
    namespace,
    settings,
    maxCards,
    random = Math.random,
  } = options;
  const prefs = readSettings(settings);

  const rawIntensity = list.map((x) => num(getIntensity(x), 1));
  const byRank = rankNormalise(rawIntensity);
  const byLevel = rangeNormalise(rawIntensity);
  const intensity = byRank.map((r, i) => 0.25 * r + 0.75 * byLevel[i]);
  const depth = rangeNormalise(list.map((x) => num(getDepth(x), 1)));

  // Gedächtnis: 0 = nie gesehen, sonst 0.5 (vor langer Zeit) bis 1 (gerade eben)
  const seq = list.map((x) => {
    let id;
    try { id = getId(x); } catch { id = undefined; }
    return getSeenSequence(namespace, id);
  });
  const seenOnly = seq.filter((s) => s >= 0).sort((a, b) => a - b);
  const seenPenalty = seq.map((s) => {
    if (s < 0) return 0;
    const pos = seenOnly.indexOf(s);
    return 0.5 + 0.5 * (seenOnly.length > 1 ? pos / (seenOnly.length - 1) : 1);
  });

  // Wie persönlich darf es werden? Bei "gerade kennengelernt" nur das untere Fünftel der Skala,
  // bei "unzertrennlich" alles. Bleiben zu wenige Karten übrig, wird die Grenze gelockert.
  let allowed = prefs.closeness + 0.2;
  let pool = list.map((_, i) => i).filter((i) => depth[i] <= allowed + 1e-9);
  while (pool.length < Math.min(15, list.length) && allowed < 1.2) {
    allowed += 0.1;
    pool = list.map((_, i) => i).filter((i) => depth[i] <= allowed + 1e-9);
  }
  // Bevorzugte Tiefe: wer sich gut kennt, bekommt eher die persönlichen Karten
  const depthGoal = prefs.closeness * 0.8;

  const total = Math.min(pool.length, typeof maxCards === 'number' ? maxCards : pool.length);
  const ramp = Math.min(RAMP_CARDS, Math.max(2, total));
  const remaining = new Set(pool);
  const deck = [];
  for (let pos = 0; pos < total; pos += 1) {
    const target = targetAt(prefs, pos, ramp);
    let best = -1;
    let bestScore = Infinity;
    remaining.forEach((i) => {
      const score =
        Math.abs(intensity[i] - target) +
        0.35 * Math.abs(depth[i] - depthGoal) +
        seenPenalty[i] +
        0.12 * random();
      if (score < bestScore) {
        bestScore = score;
        best = i;
      }
    });
    if (best < 0) break;
    remaining.delete(best);
    deck.push(list[best]);
  }
  return deck;
}

// Eine einzelne Karte aus einem Pool wählen (z. B. Flaschendrehen, wo jede Drehung neu entscheidet).
// `target` ist die gewünschte Wildheit 0..1 innerhalb des übergebenen Pools.
export function pickTuned(items, { getId, getIntensity, namespace, target = 0.5, random = Math.random } = {}) {
  const list = Array.isArray(items) ? items.filter(Boolean) : [];
  if (list.length === 0) return null;
  const intensity = rankNormalise(list.map((x) => num(getIntensity?.(x), 1)));
  const seq = list.map((x) => getSeenSequence(namespace, getId?.(x)));
  const seenOnly = seq.filter((s) => s >= 0).sort((a, b) => a - b);
  let best = null;
  let bestScore = Infinity;
  list.forEach((x, i) => {
    const s = seq[i];
    const pen = s < 0 ? 0 : 0.5 + 0.5 * (seenOnly.length > 1 ? seenOnly.indexOf(s) / (seenOnly.length - 1) : 1);
    const score = Math.abs(intensity[i] - target) + pen + 0.15 * random();
    if (score < bestScore) {
      bestScore = score;
      best = x;
    }
  });
  return best;
}
