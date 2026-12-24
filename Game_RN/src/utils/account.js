// Freiwilliges Pubology-Konto in den Barspielen.
// Die Anmeldung läuft über den Pubology-Server, dasselbe Konto gilt in beiden Apps.
// Zum Spielen braucht man es nicht.
import * as SecureStore from 'expo-secure-store';
import { sha256 } from '@noble/hashes/sha2.js';
import { hexToBytes, utf8ToBytes } from '@noble/hashes/utils.js';

export const PUBOLOGY_API = 'https://pubology.bendlerstudios.de/api';
const KEY = 'pubology.session';

let session = null; // { accessToken, refreshToken }
let loaded = false;

async function loadSession() {
  if (loaded) return session;
  loaded = true;
  try {
    const raw = await SecureStore.getItemAsync(KEY);
    session = raw ? JSON.parse(raw) : null;
  } catch (_) {
    session = null;
  }
  return session;
}

async function saveSession(s) {
  session = s ? { accessToken: s.accessToken, refreshToken: s.refreshToken } : null;
  loaded = true;
  if (session) await SecureStore.setItemAsync(KEY, JSON.stringify(session));
  else await SecureStore.deleteItemAsync(KEY).catch(() => {});
}

export class AccountError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

async function request(path, { method = 'POST', body, auth = false, retry = true } = {}) {
  const headers = { 'content-type': 'application/json' };
  if (auth) {
    await loadSession();
    if (!session) throw new AccountError(401, 'unauthorized');
    headers.authorization = `Bearer ${session.accessToken}`;
  }
  let res;
  try {
    res = await fetch(PUBOLOGY_API + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch (_) {
    throw new AccountError(0, 'offline');
  }
  if (res.status === 401 && auth && retry && session?.refreshToken) {
    // Zugangstoken abgelaufen: einmal erneuern und wiederholen
    const r = await fetch(PUBOLOGY_API + '/auth/refresh', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ refreshToken: session.refreshToken }),
    }).catch(() => null);
    if (r && r.ok) {
      await saveSession(await r.json());
      return request(path, { method, body, auth, retry: false });
    }
    await saveSession(null);
    throw new AccountError(401, 'signed_out');
  }
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw new AccountError(res.status, data?.error ?? 'error');
  return data;
}

// Bot-Schutz wie in der Pubology-App: kleine Rechenaufgabe vom Server lösen
async function solvePow(kind) {
  const ch = await request(`/auth/challenge?kind=${kind}`, { method: 'GET' });
  const target = hexToBytes(ch.challenge);
  const base = sha256.create().update(utf8ToBytes(ch.salt));
  for (let n = 0; n <= ch.maxnumber; n++) {
    const h = base.clone().update(utf8ToBytes(String(n))).digest();
    let same = true;
    for (let i = 0; i < 32; i++) {
      if (h[i] !== target[i]) {
        same = false;
        break;
      }
    }
    if (same) return btoa(JSON.stringify({ ...ch, number: n }));
    // zwischendurch Luft lassen, damit die Oberfläche nicht hängt
    if (n % 2000 === 1999) await new Promise((r) => setTimeout(r, 0));
  }
  throw new AccountError(400, 'captcha_failed');
}

// Aufgaben gelten 10 Minuten, wir nehmen sie bis 8 Minuten. Schon beim Öffnen der Seite rechnen.
const powCache = new Map();
export function warmPow(kind) {
  const c = powCache.get(kind);
  if (c && Date.now() - c.at < 8 * 60_000) return;
  const p = solvePow(kind);
  p.catch(() => powCache.delete(kind));
  powCache.set(kind, { at: Date.now(), p });
}
async function takePow(kind) {
  const c = powCache.get(kind);
  powCache.delete(kind);
  const pow = c && Date.now() - c.at < 8 * 60_000 ? await c.p.catch(() => solvePow(kind)) : await solvePow(kind);
  // gleich die nächste vorbereiten
  setTimeout(() => warmPow(kind), 500);
  return pow;
}

export async function isSignedIn() {
  return !!(await loadSession());
}

export async function requestCode(login, locale) {
  await request('/auth/code', { body: { login, locale, pow: await takePow('code') } });
}

/** true = angemeldet, sonst { signupToken, email } für ein neues Konto */
export async function verifyCode(login, code) {
  const res = await request('/auth/code/verify', { body: { login, code } });
  if (res.signupToken) return res;
  await saveSession(res);
  return true;
}

export async function registerWithCode({ signupToken, username, displayName, password, locale }) {
  const body = { signupToken, username, locale };
  if (displayName) body.displayName = displayName;
  if (password) body.password = password;
  await saveSession(await request('/auth/code/register', { body }));
}

export async function registerWithPassword({ email, username, displayName, password, locale }) {
  await saveSession(await request('/auth/register', {
    body: { email, username, displayName: displayName || username, password, locale, pow: await takePow('register') },
  }));
}

/** Link zum Passwort-Setzen per Mail, klappt auch für Konten ohne Passwort */
export async function forgotPassword(email, locale) {
  await request('/auth/forgot', { body: { email, locale, pow: await takePow('forgot') } });
}

export async function loginWithPassword(login, password) {
  await saveSession(await request('/auth/login', { body: { login, password, pow: await takePow('login') } }));
}

export async function getMe() {
  return request('/me', { method: 'GET', auth: true });
}

export async function logout() {
  await loadSession();
  if (session?.refreshToken) await request('/auth/logout', { body: { refreshToken: session.refreshToken } }).catch(() => {});
  await saveSession(null);
}

export async function sendConfirmCode() {
  await request('/me/code', { body: {}, auth: true });
}

/** Konto endgültig löschen, mit Passwort oder Code bestätigt. Gilt auch für Pubology. */
export async function deleteAccount({ password, code }) {
  await request('/me', { method: 'DELETE', body: code ? { code } : { password }, auth: true });
  await saveSession(null);
}

/** Sicherung der Barspiele-Daten im Konto (siehe utils/backup.js) */
export async function getBackup() {
  return request('/me/backup/barspiele', { method: 'GET', auth: true });
}

export async function putBackup(data) {
  await request('/me/backup/barspiele', { method: 'PUT', body: { data }, auth: true });
}
