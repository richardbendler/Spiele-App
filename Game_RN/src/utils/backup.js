// Sicherung des Getränkezählers im Pubology-Konto, nur wenn man angemeldet ist.
// Lokal bleibt alles in AsyncStorage wie bisher, der Server bekommt nach Änderungen den ganzen Stand.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { isSignedIn, getBackup, putBackup } from './account';

const KEYS = ['drinkCounter_log', 'drinkCounter_catalog', 'drinkCounter_userName', 'drinkCounter_bodyWeightKg'];
const HINT_KEY = '@account_hint_dismissed_at';
const HINT_EVERY_MS = 3 * 24 * 60 * 60 * 1000;

async function readLocal() {
  const pairs = await AsyncStorage.multiGet(KEYS);
  const v = Object.fromEntries(pairs);
  const parse = (s, fallback) => {
    try { return s ? JSON.parse(s) : fallback; } catch (_) { return fallback; }
  };
  return {
    log: parse(v.drinkCounter_log, []),
    catalog: parse(v.drinkCounter_catalog, null),
    userName: v.drinkCounter_userName ?? '',
    bodyWeightKg: v.drinkCounter_bodyWeightKg ?? '',
  };
}

let timer = null;
/** Nach jeder Änderung aufrufen. Lädt gebündelt nach ein paar Sekunden hoch. */
export function scheduleBackup() {
  clearTimeout(timer);
  timer = setTimeout(() => { backupNow().catch(() => {}); }, 4000);
}

export async function backupNow() {
  if (!(await isSignedIn())) return;
  await putBackup(await readLocal());
}

const byId = (list) => new Map((Array.isArray(list) ? list : []).filter((x) => x && x.id).map((x) => [x.id, x]));

/**
 * Nach dem Anmelden: Gesichertes und Lokales zusammenführen (Einträge nach id vereinigt,
 * bei gleicher id gewinnt das Gerät), lokal speichern und wieder hochladen.
 * Gibt den neuen Stand zurück, damit die Oberfläche ihn übernehmen kann.
 */
export async function restoreAndMerge() {
  const local = await readLocal();
  const remote = (await getBackup())?.data;
  if (!remote) {
    await putBackup(local);
    return local;
  }
  const log = new Map([...byId(remote.log), ...byId(local.log)]);
  const mergedLog = [...log.values()].sort((a, b) => String(a.timestamp).localeCompare(String(b.timestamp)));
  let catalog = local.catalog;
  if (Array.isArray(remote.catalog)) {
    const c = new Map([...byId(remote.catalog), ...byId(local.catalog)]);
    catalog = [...c.values()];
  }
  const merged = {
    log: mergedLog,
    catalog,
    userName: local.userName || remote.userName || '',
    bodyWeightKg: local.bodyWeightKg || remote.bodyWeightKg || '',
  };
  const sets = [['drinkCounter_log', JSON.stringify(merged.log)]];
  if (merged.catalog) sets.push(['drinkCounter_catalog', JSON.stringify(merged.catalog)]);
  if (merged.userName) sets.push(['drinkCounter_userName', String(merged.userName)]);
  if (merged.bodyWeightKg) sets.push(['drinkCounter_bodyWeightKg', String(merged.bodyWeightKg)]);
  await AsyncStorage.multiSet(sets);
  await putBackup(merged);
  return merged;
}

/** Hinweis „Konto anlegen“ zeigen? Nur ohne Konto, mit Einträgen, und höchstens alle 3 Tage nach dem Wegtippen. */
export async function shouldShowAccountHint(entryCount) {
  if (!entryCount || (await isSignedIn())) return false;
  const at = Number(await AsyncStorage.getItem(HINT_KEY));
  return !at || Date.now() - at > HINT_EVERY_MS;
}

export async function dismissAccountHint() {
  await AsyncStorage.setItem(HINT_KEY, String(Date.now()));
}
