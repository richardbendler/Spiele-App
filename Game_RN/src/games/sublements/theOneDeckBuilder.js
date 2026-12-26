import { orderBySeenPriorityForPopFromEnd, getSeenSequence } from '../../utils/contentMemory';
import { stripRedundantPrefix } from '../../utils/promptText';

// Der ganze restliche Deck-Aufbau unten (Buckets nach Betrunkenheitsstufe, Pool-Balance,
// Gating) bleibt unveraendert - nur die beiden Stellen, an denen bisher rein zufaellig
// gemischt wurde, bevorzugen jetzt Prompts, die diese Person in "The One" noch nie oder am
// laengsten nicht mehr gesehen hat. popMatching() weiter unten entnimmt Kandidaten immer vom
// ENDE der jeweiligen Liste, daher liegt der bevorzugte Eintrag hier bewusst am Ende.
const THE_ONE_NAMESPACE = 'theOne';
const getPromptContentId = (prompt) => prompt?.content;
const orderPromptsBySeenPriority = (list) =>
  orderBySeenPriorityForPopFromEnd(THE_ONE_NAMESPACE, list, getPromptContentId);

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const normaliseSlider = (value) => {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return 0;
  }
  return clamp(value / 9, 0, 1);
};

const sliderValue = (value, fallback) => {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return clamp(fallback, 0, 9);
  }
  return clamp(value, 0, 9);
};

// Die Inhalte von "The One" reichen von Stufe 1 (harmlos) bis 6 (Shot-Karten). Der Regler (0-9)
// wird auf genau diesen Bereich abgebildet: Minimum = die sanftesten Karten, Maximum = die wildesten.
const CONTENT_MIN_LEVEL = 1;
const CONTENT_MAX_LEVEL = 6;
const sliderToContentLevel = (value) =>
  CONTENT_MIN_LEVEL + (clamp(value, 0, 9) / 9) * (CONTENT_MAX_LEVEL - CONTENT_MIN_LEVEL);

// Über so viele Karten steigert sich die Runde von "Stimmung gerade" zu "wie wild", danach bleibt
// sie beim Ziel.
const RAMP_CARDS = 40;

const derivePreferences = (settings = {}) => {
  const currentSlider = sliderValue(settings.currentDrunkenness, 4);
  const desiredSlider = sliderValue(settings.desiredDrunkenness, 6);
  const familiaritySlider = sliderValue(settings.familiarity, 4);

  return {
    currentSlider,
    desiredSlider,
    familiaritySlider,
    currentLevel: sliderToContentLevel(currentSlider),
    desiredLevel: sliderToContentLevel(desiredSlider),
    familiarityPref: normaliseSlider(familiaritySlider),
  };
};

// Ziel-Stufe an Position `index`: startet bei der Stimmung, steigt (oder sinkt) zum Wunsch.
const levelAt = (preferences, index) => {
  const progress = clamp(index / (RAMP_CARDS - 1), 0, 1);
  const level = preferences.currentLevel + (preferences.desiredLevel - preferences.currentLevel) * progress;
  return clamp(Math.round(level), 1, 10);
};

const toBucketKey = (prompt) => {
  const recommended =
    typeof prompt?.metadata?.recommendedDrunkLevel === 'number'
      ? prompt.metadata.recommendedDrunkLevel
      : typeof prompt?.metadata?.intensity === 'number'
        ? prompt.metadata.intensity * 2
        : 5;
  return clamp(Math.round(recommended) || 1, 1, 10);
};

const popMatching = (list, predicate) => {
  if (!Array.isArray(list) || list.length === 0) {
    return null;
  }
  for (let index = list.length - 1; index >= 0; index -= 1) {
    const candidate = list[index];
    if (!predicate || predicate(candidate)) {
      list.splice(index, 1);
      return candidate;
    }
  }
  return null;
};

const pickTwoDistinct = (arr) => {
  const list = Array.isArray(arr) ? [...arr] : [];
  if (list.length < 2) return null;
  const aIndex = Math.floor(Math.random() * list.length);
  const a = list.splice(aIndex, 1)[0];
  const b = list[Math.floor(Math.random() * list.length)];
  return [a, b];
};

const buildTeams = (players) => {
  const pool = Array.isArray(players) ? players.slice() : [];
  if (pool.length < 2) return null;
  // shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const mid = Math.ceil(pool.length / 2);
  return [pool.slice(0, mid), pool.slice(mid)];
};

const formatNames = (list, language) => {
  const names = (list || []).map((p) => p?.name).filter(Boolean);
  if (names.length === 0) return language === 'de' ? 'Niemand' : 'Nobody';
  if (names.length === 1) return names[0];
  const last = names.pop();
  const sep = language === 'de' ? ', ' : ', ';
  const andWord = language === 'de' ? ' und ' : ' and ';
  return names.join(sep) + andWord + last;
};

// Teamduelle, nach Intensität sortiert
const TEAM_CHALLENGE_TEMPLATES = [
  { intensity: 1, de: (A, B) => `Teamduell! ${A} gegen ${B}. Nennt abwechselnd Städte, Team für Team. Wer stockt oder eine Stadt doppelt nennt, verliert. Das unterlegene Team trinkt 1 Schluck.`, en: (A, B) => `Team duel! ${A} vs. ${B}. Take turns naming cities, team by team. Whoever hesitates or repeats a city loses. The losing team drinks 1 sip.` },
  { intensity: 1, de: (A, B) => `Teamduell! ${A} gegen ${B}. Jedes Team schickt eine Person vor. Wer länger auf einem Bein steht, gewinnt. Das unterlegene Team trinkt 1 Schluck.`, en: (A, B) => `Team duel! ${A} vs. ${B}. Each team sends one person. Whoever stands on one leg longer wins. The losing team drinks 1 sip.` },
  { intensity: 2, de: (A, B) => `Teamduell! ${A} gegen ${B}. Jedes Team hat 30 Sekunden und zählt so viele Biermarken auf wie möglich. Mehr gewinnt. Das unterlegene Team trinkt 2 Schlucke.`, en: (A, B) => `Team duel! ${A} vs. ${B}. Each team gets 30 seconds to name as many beer brands as possible. Most wins. The losing team drinks 2 sips.` },
  { intensity: 2, de: (A, B) => `Teamduell! ${A} gegen ${B}. Einigt euch auf einen Zungenbrecher. Jede Person sagt ihn einmal. Das Team mit weniger Versprechern gewinnt. Das unterlegene Team trinkt 2 Schlucke.`, en: (A, B) => `Team duel! ${A} vs. ${B}. Agree on a tongue twister. Everyone says it once. The team with fewer slip-ups wins. The losing team drinks 2 sips.` },
  { intensity: 3, de: (A, B) => `Teamduell! ${A} gegen ${B}. Pantomime! Jedes Team hat eine Minute, das andere Team gibt die Begriffe vor. Mehr erratene Begriffe gewinnt. Das unterlegene Team trinkt 2 Schlucke.`, en: (A, B) => `Team duel! ${A} vs. ${B}. Charades! Each team gets one minute, the other team picks the words. Most guessed words wins. The losing team drinks 2 sips.` },
  { intensity: 3, de: (A, B) => `Teamduell! ${A} gegen ${B}. Nennt abwechselnd ein Lied mit einer Farbe im Titel. Wem nichts mehr einfällt, verliert. Das unterlegene Team trinkt 2 Schlucke.`, en: (A, B) => `Team duel! ${A} vs. ${B}. Take turns naming a song with a colour in the title. Whoever runs out loses. The losing team drinks 2 sips.` },
  { intensity: 4, de: (A, B) => `Teamduell! ${A} gegen ${B}. Sagt das Alphabet rückwärts auf, reihum ein Buchstabe pro Person. Das schnellere Team gewinnt. Das unterlegene Team trinkt 3 Schlucke.`, en: (A, B) => `Team duel! ${A} vs. ${B}. Say the alphabet backwards, one letter per person in turn. The faster team wins. The losing team drinks 3 sips.` },
  { intensity: 4, de: (A, B) => `Teamduell! ${A} gegen ${B}. Jedes Team baut in einer Minute einen Turm aus Dingen auf dem Tisch. Der höhere Turm gewinnt. Das unterlegene Team trinkt 3 Schlucke.`, en: (A, B) => `Team duel! ${A} vs. ${B}. Each team gets one minute to build a tower from things on the table. The taller tower wins. The losing team drinks 3 sips.` },
  { intensity: 5, de: (A, B) => `Teamduell! ${A} gegen ${B}. Summt abwechselnd ein Lied, das andere Team rät. Wer zuerst zwei Lieder nicht errät, verliert. Das unterlegene Team trinkt 3 Schlucke.`, en: (A, B) => `Team duel! ${A} vs. ${B}. Take turns humming a song for the other team to guess. The first team to miss two songs loses. The losing team drinks 3 sips.` },
  { intensity: 5, de: (A, B) => `Teamduell! ${A} gegen ${B}. Reimduell! Das andere Team gibt ein Wort vor, ihr reimt abwechselnd darauf. Wer stockt, verliert. Das unterlegene Team trinkt 3 Schlucke.`, en: (A, B) => `Team duel! ${A} vs. ${B}. Rhyme duel! The other team picks a word and you take turns rhyming on it. Whoever hesitates loses. The losing team drinks 3 sips.` },
];

const makeTeamChallenges = (players, language) => {
  const teams = buildTeams(players);
  if (!teams) return [];
  const [teamA, teamB] = teams;
  const A = formatNames(teamA, language);
  const B = formatNames(teamB, language);
  const items = TEAM_CHALLENGE_TEMPLATES.map((t) => ({ de: t.de(A, B), en: t.en(A, B) }));
  return items.map((it, idx) => ({
    id: `team-${Date.now()}-${idx}`,
    pool: { id: 8, key: 'competition', label: { de: 'Wettkampf', en: 'Competition' }, color: '#228B22' },
    content: it.de,
    content_en: it.en,
    metadata: { intensity: 2, recommendedDrunkLevel: 2, drinkInvolved: true, familiarityFloor: 0.2, tags: ['challenge', 'teams'] },
  }));
};



const clampIntensity = (n) => Math.max(1, Math.min(5, Math.round(n || 1)));

const makeTeamCard = (players, language, intensity, used = new Set()) => {
  const teams = buildTeams(players);
  if (!teams) return null;
  const [teamA, teamB] = teams;
  const A = formatNames(teamA, language);
  const B = formatNames(teamB, language);
  const target = clampIntensity(intensity);
  // Nahe am Ziel-Level und möglichst noch nicht gezogen
  let candidates = TEAM_CHALLENGE_TEMPLATES.filter((t) => Math.abs(t.intensity - target) <= 1 && !used.has(t));
  if (candidates.length === 0) candidates = TEAM_CHALLENGE_TEMPLATES.filter((t) => !used.has(t));
  if (candidates.length === 0) return null;
  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  used.add(pick);
  const de = pick.de(A, B);
  const en = pick.en(A, B);
  const rec = target;
  return {
    id: `team-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
    pool: { id: 8, key: 'competition', label: { de: 'Wettkampf', en: 'Competition' }, color: '#228B22' },
    content: de,
    content_en: en,
    metadata: { intensity: target, recommendedDrunkLevel: rec, drinkInvolved: true, familiarityFloor: 0.2, tags: ['challenge', 'teams'] },
  };
};

// Duellkarten bekommen die beiden Namen vorangestellt. Gruppen-Wettkämpfe bleiben,
// wie sie sind, weil dort alle mitspielen.
const enrichDuelIfNeeded = (entry, players, language) => {
  try {
    const isDuelPool = entry?.pool?.key === 'duel' || entry?.pool?.id === 7;
    if (!isDuelPool) return entry;
    const pair = pickTwoDistinct(players);
    if (!pair) return entry;
    const [p1, p2] = pair;
    const name1 = p1?.name || (language === 'de' ? 'Person A' : 'Player A');
    const name2 = p2?.name || (language === 'de' ? 'Person B' : 'Player B');
    const prefixDe = `${name1} gegen ${name2}. `;
    const prefixEn = `${name1} vs. ${name2}. `;
    const newDe = prefixDe + stripRedundantPrefix(entry.content || '');
    const newEn = prefixEn + stripRedundantPrefix(entry.content_en || entry.content || '');
    return { ...entry, content: newDe, content_en: newEn };
  } catch {
    return entry;
  }
};

export const buildTheOneDeck = (prompts, settings, options = {}) => {
  if (!Array.isArray(prompts) || prompts.length === 0) {
    return [];
  }

  const preferences = derivePreferences(settings);
  const rawCurrentSlider = preferences.currentSlider;
  const rawDesiredSlider = preferences.desiredSlider;
  const rawFamiliaritySlider = preferences.familiaritySlider;
  const familiarityPref = preferences.familiarityPref;
  const drinkingPlayers = Array.isArray(options.players)
    ? options.players.filter((player) => player?.drinks)
    : [];
  const playerCount = Array.isArray(options.players) ? options.players.length : 0;
  const RECENT_POOL_WINDOW = 3;
  const usageToleranceSteps = [0, 1, 2];
  const poolUsage = new Map();
  const recentPools = [];

  // Kleinste Nutzung einer Kategorie, nur nach jeder gewählten Karte neu berechnet
  let lowestUsageCache = 0;
  const getLowestUsage = () => lowestUsageCache;
  const refreshLowestUsage = () => {
    let min = Infinity;
    poolUsage.forEach((value) => {
      if (value < min) {
        min = value;
      }
    });
    lowestUsageCache = min === Infinity ? 0 : min;
  };

  const isPoolRecent = (poolId) => {
    if (!poolId) {
      return false;
    }
    return recentPools.includes(poolId);
  };

  const recordPoolSelection = (poolId) => {
    if (!poolId) {
      return;
    }
    const next = (poolUsage.get(poolId) ?? 0) + 1;
    poolUsage.set(poolId, next);
    refreshLowestUsage();
    recentPools.unshift(poolId);
    if (recentPools.length > RECENT_POOL_WINDOW) {
      recentPools.pop();
    }
  };

  const isPoolBalanced = (candidate, tolerance, allowRecent) => {
    const poolId = candidate?.pool?.id ?? null;
    if (!poolId) {
      return true;
    }
    if (!allowRecent && isPoolRecent(poolId)) {
      return false;
    }
    const usage = poolUsage.get(poolId) ?? 0;
    const lowestUsage = getLowestUsage();
    return usage <= lowestUsage + tolerance;
  };

  const popFairCandidate = (list, predicate, allowRecentFallback = true) => {
    if (!Array.isArray(list) || list.length === 0) {
      return null;
    }
    for (const tolerance of usageToleranceSteps) {
      const candidate = popMatching(
        list,
        (entry) => predicate(entry) && isPoolBalanced(entry, tolerance, false),
      );
      if (candidate) {
        return candidate;
      }
      if (allowRecentFallback) {
        const relaxed = popMatching(
          list,
          (entry) => predicate(entry) && isPoolBalanced(entry, tolerance, true),
        );
        if (relaxed) {
          return relaxed;
        }
      }
    }
    return null;
  };


  const buckets = new Map();
  for (let level = 1; level <= 10; level += 1) {
    buckets.set(level, []);
  }

  const overflowPool = [];
  prompts.forEach((prompt) => {
    if (!prompt) {
      return;
    }

    if (prompt?.metadata?.drinkInvolved && drinkingPlayers.length === 0) {
      return;
    }

    const gating = prompt?.metadata?.gating;
    if (gating) {
      if (typeof gating.desiredMin === 'number' && rawDesiredSlider < gating.desiredMin) {
        return;
      }
      if (typeof gating.desiredMax === 'number' && rawDesiredSlider > gating.desiredMax) {
        return;
      }
      if (typeof gating.currentMin === 'number' && rawCurrentSlider < gating.currentMin) {
        return;
      }
      if (typeof gating.currentMax === 'number' && rawCurrentSlider > gating.currentMax) {
        return;
      }
      if (typeof gating.familiarityMin === 'number' && rawFamiliaritySlider < gating.familiarityMin) {
        return;
      }
      if (typeof gating.familiarityMax === 'number' && rawFamiliaritySlider > gating.familiarityMax) {
        return;
      }
      if (typeof gating.requiresPlayers === 'number' && playerCount < gating.requiresPlayers) {
        return;
      }
      if (gating.requireDrinkers && drinkingPlayers.length === 0) {
        return;
      }
      if (typeof gating.rareChance === 'number') {
        const chance = clamp(gating.rareChance, 0, 1);
        if (Math.random() > chance) {
          return;
        }
      }
    }

    const bucketKey = toBucketKey(prompt);
    const bucket = buckets.get(bucketKey);
    if (bucket) {
      bucket.push(prompt);
    } else {
      overflowPool.push(prompt);
    }
  });

  buckets.forEach((bucket, level) => {
    const ordered = orderPromptsBySeenPriority(bucket);
    buckets.set(level, ordered);
    ordered.forEach((item) => overflowPool.push(item));
  });
  const orderedOverflow = orderPromptsBySeenPriority(overflowPool);
  overflowPool.length = 0;
  overflowPool.push(...orderedOverflow);

  const isSeen = (prompt) => getSeenSequence(THE_ONE_NAMESPACE, getPromptContentId(prompt)) >= 0;

  const deck = [];
  // Ein Abend hat selten mehr als 100 Karten. Ein kurzer Stapel ist schnell gebaut, und der
  // Anstieg von der jetzigen zur gewünschten Stimmung passiert wirklich innerhalb des Abends.
  // Ist der Stapel durch, baut das Spiel einen neuen.
  const maxCards = typeof options.maxCards === 'number' ? options.maxCards : 120;
  const total = Math.min(overflowPool.length, maxCards);

  for (let index = 0; index < total; index += 1) {
    const progress = clamp(index / (RAMP_CARDS - 1), 0, 1);
    const targetLevel = levelAt(preferences, index);
    // Im Lauf des Abends darf es etwas persönlicher werden als am Anfang
    const effectiveFamiliarity = clamp(familiarityPref + progress * 0.15, 0, 1);
    const desiredBucket = clamp(targetLevel, 1, 10);

    const predicate = (prompt) => {
      const familiarityFloor =
        typeof prompt?.metadata?.familiarityFloor === 'number'
          ? prompt.metadata.familiarityFloor
          : 0;
      return familiarityFloor <= effectiveFamiliarity + 0.15;
    };

    const lastPoolId = deck.length > 0 ? deck[deck.length - 1]?.pool?.id ?? null : null;
    const makeBucketPredicate = (respectLastPool) => (candidate) => {
      if (!predicate(candidate)) {
        return false;
      }
      if (respectLastPool && lastPoolId != null && candidate?.pool?.id === lastPoolId) {
        return false;
      }
      return true;
    };

    let chosenFromBucket = false;
    const tryBucket = (bucketKey, onlyUnseen = false) => {
      const bucket = buckets.get(bucketKey);
      if (!bucket) {
        return null;
      }
      const withSeen = (pred) => (onlyUnseen ? (c) => pred(c) && !isSeen(c) : pred);
      let candidate = popFairCandidate(bucket, withSeen(makeBucketPredicate(true)));
      if (!candidate && lastPoolId != null) {
        candidate = popFairCandidate(bucket, withSeen(makeBucketPredicate(false)));
      }
      if (candidate) {
        chosenFromBucket = true;
      }
      return candidate;
    };

    // Erst eine noch nie gespielte Karte auf der Zielstufe oder bis zu zwei Stufen daneben, bevor eine schon
    // gespielte Karte genau auf der Zielstufe drankommt. Sonst wiederholen sich bei den seltenen
    // wilden Stufen schon am dritten Abend dieselben Karten.
    let chosen = tryBucket(desiredBucket, true);
    for (let offset = 1; offset <= 2 && !chosen; offset += 1) {
      if (desiredBucket - offset >= 1) chosen = tryBucket(desiredBucket - offset, true);
      if (!chosen && desiredBucket + offset <= 10) chosen = tryBucket(desiredBucket + offset, true);
    }
    // Lieber eine neue Karte aus einer Kategorie, die schon öfter dran war, als eine Wiederholung
    for (let offset = 0; offset <= 2 && !chosen; offset += 1) {
      for (const key of offset === 0 ? [desiredBucket] : [desiredBucket - offset, desiredBucket + offset]) {
        if (chosen || key < 1 || key > 10) continue;
        const bucket = buckets.get(key);
        chosen = popMatching(bucket, (c) => predicate(c) && !isSeen(c) && c?.pool?.id !== lastPoolId)
          || popMatching(bucket, (c) => predicate(c) && !isSeen(c));
        if (chosen) chosenFromBucket = true;
      }
    }
    if (!chosen) chosen = tryBucket(desiredBucket);

    if (!chosen) {
      for (let offset = 1; offset < 10 && !chosen; offset += 1) {
        const lower = desiredBucket - offset;
        if (lower >= 1) {
          chosen = tryBucket(lower);
        }
        if (!chosen) {
          const higher = desiredBucket + offset;
          if (higher <= 10) {
            chosen = tryBucket(higher);
          }
        }
      }
    }

    if (!chosen) {
      chosen = popFairCandidate(overflowPool, makeBucketPredicate(true));
      if (!chosen) {
        chosen = popFairCandidate(overflowPool, makeBucketPredicate(false));
      }
    } else if (chosenFromBucket) {
      const overflowIndex = overflowPool.indexOf(chosen);
      if (overflowIndex !== -1) {
        overflowPool.splice(overflowIndex, 1);
      }
    }

    if (!chosen) {
      break;
    }

    deck.push(chosen);
    recordPoolSelection(chosen?.pool?.id ?? null);
  }

  // Enrich challenge/duel prompts with player names
  const language = options?.language || 'de';
  const enriched = deck.map((e) => enrichDuelIfNeeded(e, options.players || [], language));
  // Interleave dynamic team cards guided by slider intensity
  const result = [];
  const interval = 12;
  const usedTeamTemplates = new Set();
  for (let i = 0; i < enriched.length; i++) {
    result.push(enriched[i]);
    if ((i + 1) % interval === 0) {
      const targetLevel = levelAt(preferences, i + 1);
      const teamIntensity = clamp(Math.round(targetLevel), 1, 5);
      const teamCard = makeTeamCard(options.players || [], language, teamIntensity, usedTeamTemplates);
      if (teamCard) result.push(teamCard);
    }
  }
  return result;
};
