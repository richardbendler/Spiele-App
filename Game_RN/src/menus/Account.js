// Freiwilliges Pubology-Konto: Code per E-Mail (Standard) oder Passwort.
// Dasselbe Konto gilt auch in der Pubology-App. Zum Spielen braucht man es nicht.
import React, { useContext, useEffect, useRef, useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator, Linking, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { initialWindowMetrics } from 'react-native-safe-area-context';
import { VariablesContext } from '../../VariablesContext';
import { colors, fonts, radius } from '../theme';
import { ScreenHeader, Card, PrimaryButton, GhostButton } from '../components/ui';
import * as A from '../utils/account';
import { restoreAndMerge } from '../utils/backup';

const SAFE = initialWindowMetrics?.insets ?? { top: 0, bottom: 0 };
// Code per E-Mail anbieten? Vorerst nur auf Android und als Test, bis die Mails über einen Versanddienst schnell ankommen.
const CODE_LOGIN_ENABLED = Platform.OS === 'android';
const PRIVACY = { de: 'https://trinkspielbar.bendlerstudios.de/datenschutz.html', en: 'https://trinkspielbar.bendlerstudios.de/privacy.html' };

const ERR = {
  de: {
    offline: 'Keine Verbindung. Bitte prüf dein Internet.',
    invalid_code: 'Der Code stimmt nicht oder ist abgelaufen.',
    too_many_attempts: 'Zu viele Versuche. Lass dir einen neuen Code schicken.',
    too_many_codes: 'Zu viele Codes in kurzer Zeit. Versuch es in einer Stunde noch einmal.',
    invalid_email: 'Das sieht nicht nach einer E-Mail-Adresse aus.',
    invalid_token: 'Das hat zu lange gedauert. Bitte fang noch einmal von vorn an.',
    username_taken: 'Der Benutzername ist leider vergeben.',
    email_taken: 'Diese E-Mail ist schon registriert.',
    username_chars: 'Nur Buchstaben, Zahlen, Punkt und Unterstrich (3 bis 24 Zeichen).',
    password_short: 'Das Passwort braucht mindestens 8 Zeichen.',
    invalid_credentials: 'E-Mail/Benutzername oder Passwort stimmt nicht.',
    no_password: 'Dieses Konto hat noch kein Passwort. Leg es über „Passwort vergessen?“ an.',
    wrong_password: 'Das Passwort stimmt nicht.',
    captcha_failed: 'Die Sicherheitsprüfung hat nicht geklappt. Bitte versuch es noch einmal.',
    error: 'Das hat nicht geklappt. Bitte versuch es später noch einmal.',
  },
  en: {
    offline: 'No connection. Please check your internet.',
    invalid_code: 'That code is wrong or has expired.',
    too_many_attempts: 'Too many attempts. Request a new code.',
    too_many_codes: 'Too many codes in a short time. Please try again in an hour.',
    invalid_email: "That doesn't look like an email address.",
    invalid_token: 'That took too long. Please start again.',
    username_taken: 'That username is already taken.',
    email_taken: 'This email is already registered.',
    username_chars: 'Only letters, numbers, dot and underscore (3 to 24 characters).',
    password_short: 'The password needs at least 8 characters.',
    invalid_credentials: 'Email/username or password is wrong.',
    no_password: 'This account has no password yet. Set one with “Forgot password?”.',
    wrong_password: 'The password is wrong.',
    captcha_failed: "The security check didn't work. Please try again.",
    error: "That didn't work. Please try again later.",
  },
};

const Input = (props) => <TextInput placeholderTextColor={colors.faint} style={styles.input} autoCapitalize="none" autoCorrect={false} {...props} />;
const Link = ({ label, onPress, disabled }) => (
  <TouchableOpacity onPress={onPress} disabled={disabled} hitSlop={8} activeOpacity={0.7}>
    <Text style={[styles.link, disabled && { color: colors.faint }]}>{label}</Text>
  </TouchableOpacity>
);

const Account = ({ navigation }) => {
  const { language, setDrinkLog, setDrinkCatalog } = useContext(VariablesContext);
  const de = language === 'de';
  const L = (d, e) => (de ? d : e);
  const errText = (e) => (ERR[de ? 'de' : 'en'][e?.code] ?? ERR[de ? 'de' : 'en'].error);

  const [me, setMe] = useState(undefined); // undefined = lädt, null = abgemeldet
  const [step, setStep] = useState('password'); // password | register | enter (Code) | code | profile | delete
  const [login, setLogin] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [signup, setSignup] = useState(null);
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [wait, setWait] = useState(0);
  const [codeSent, setCodeSent] = useState(false);
  const timer = useRef(null);

  const refresh = async () => {
    try {
      setMe((await A.isSignedIn()) ? await A.getMe() : null);
    } catch (e) {
      setMe(e?.status === 0 ? { offline: true } : null);
    }
  };
  useEffect(() => { refresh(); }, []);
  // nach dem Anmelden: Getränkezähler mit der Sicherung im Konto zusammenführen
  const afterSignIn = async () => {
    try {
      const merged = await restoreAndMerge();
      if (Array.isArray(merged.log)) setDrinkLog(merged.log);
      if (Array.isArray(merged.catalog)) setDrinkCatalog(merged.catalog);
    } catch (_) { /* Sicherung klappt beim nächsten Mal */ }
    await refresh();
  };
  // Bot-Schutz im Hintergrund vorrechnen, solange abgemeldet
  useEffect(() => { if (me === null) A.warmPow('code'); }, [me]);
  useEffect(() => { if (me === null && step === 'password') A.warmPow('login'); }, [me, step]);
  useEffect(() => { if (me === null && step === 'register') A.warmPow('register'); }, [me, step]);
  useEffect(() => {
    if (wait <= 0) return;
    timer.current = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(timer.current);
  }, [wait]);

  const run = async (fn) => {
    setBusy(true);
    setError(null);
    try { await fn(); } catch (e) { setError(errText(e)); } finally { setBusy(false); }
  };

  const send = () => run(async () => {
    await A.requestCode(login.trim(), de ? 'de' : 'en');
    setCode('');
    setStep('code');
    setWait(30);
  });
  const check = (value = code) => {
    if (!/^\d{6}$/.test(value)) return;
    run(async () => {
      const res = await A.verifyCode(login.trim(), value);
      if (res === true) { setStep('enter'); await afterSignIn(); }
      else { setSignup(res); setStep('profile'); }
    });
  };
  const create = () => {
    if (!/^[a-zA-Z0-9_.]{3,24}$/.test(username.trim())) return setError(errText({ code: 'username_chars' }));
    if (password && password.length < 8) return setError(errText({ code: 'password_short' }));
    run(async () => {
      try {
        await A.registerWithCode({ signupToken: signup.signupToken, username: username.trim(), displayName: displayName.trim(), password, locale: de ? 'de' : 'en' });
      } catch (e) {
        if (e?.code === 'invalid_token') setStep('enter');
        throw e;
      }
      setPassword('');
      setStep('enter');
      await afterSignIn();
    });
  };
  const signInPassword = () => run(async () => {
    try {
      await A.loginWithPassword(login.trim(), password);
    } catch (e) {
      if (e?.code === 'no_password' && CODE_LOGIN_ENABLED) { setStep('enter'); }
      throw e;
    }
    setPassword('');
    setStep('enter');
    await afterSignIn();
  });
  const registerPassword = () => {
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError(errText({ code: 'invalid_email' }));
    if (!/^[a-zA-Z0-9_.]{3,24}$/.test(username.trim())) return setError(errText({ code: 'username_chars' }));
    if (password.length < 8) return setError(errText({ code: 'password_short' }));
    run(async () => {
      await A.registerWithPassword({ email: email.trim(), username: username.trim(), displayName: displayName.trim(), password, locale: de ? 'de' : 'en' });
      setPassword('');
      setStep('password');
      await afterSignIn();
    });
  };
  const forgot = () => {
    if (!/^\S+@\S+\.\S+$/.test(login.trim())) return setError(errText({ code: 'invalid_email' }));
    run(async () => {
      await A.forgotPassword(login.trim(), de ? 'de' : 'en');
      Alert.alert(
        L('Mail ist unterwegs', 'Email on its way'),
        L('Falls es ein Konto mit dieser Adresse gibt, bekommst du einen Link, mit dem du ein Passwort festlegst. Die Mail kann ein paar Minuten dauern.', 'If there is an account with this address, you will get a link to set a password. The email can take a few minutes.'),
      );
    });
  };
  const signOut = () => run(async () => { await A.logout(); setMe(null); setStep('password'); });
  const startDelete = () => { setStep('delete'); setPassword(''); setCodeSent(false); setError(null); };
  const reallyDelete = () => {
    Alert.alert(
      L('Konto wirklich löschen?', 'Really delete your account?'),
      L('Das löscht dein Pubology-Konto mit allen Daten endgültig, auch in der Pubology-App.', 'This permanently deletes your Pubology account and all its data, in the Pubology app too.'),
      [
        { text: L('Abbrechen', 'Cancel'), style: 'cancel' },
        {
          text: L('Löschen', 'Delete'),
          style: 'destructive',
          onPress: () => run(async () => {
            await A.deleteAccount(me?.hasPassword === false ? { code: password.trim() } : { password });
            setMe(null);
            setStep('password');
            Alert.alert(L('Dein Konto ist gelöscht.', 'Your account has been deleted.'));
          }),
        },
      ],
    );
  };

  const errorView = error ? <Text style={styles.error}>{error}</Text> : null;
  let body;

  if (me === undefined) {
    body = <ActivityIndicator color={colors.accent} style={{ marginTop: 40 }} />;
  } else if (me && me.offline) {
    body = (
      <Card>
        <Text style={styles.text}>{ERR[de ? 'de' : 'en'].offline}</Text>
        <PrimaryButton label={L('Nochmal versuchen', 'Try again')} onPress={refresh} style={{ marginTop: 16 }} />
      </Card>
    );
  } else if (me && step === 'delete') {
    const noPw = me.hasPassword === false;
    body = (
      <Card>
        <Text style={styles.h2}>{L('Konto löschen', 'Delete account')}</Text>
        <Text style={styles.text}>
          {noPw
            ? L('Zur Bestätigung schicken wir dir einen Code an deine E-Mail-Adresse.', "To confirm, we'll email you a code.")
            : L('Gib zur Bestätigung dein Passwort ein.', 'Enter your password to confirm.')}
        </Text>
        {noPw && !codeSent ? (
          <PrimaryButton label={L('Code schicken', 'Send code')} disabled={busy} onPress={() => run(async () => { await A.sendConfirmCode(); setCodeSent(true); })} style={{ marginTop: 16 }} />
        ) : (
          <>
            {noPw ? (
              <Input value={password} onChangeText={(v) => setPassword(v.replace(/\D/g, '').slice(0, 6))} keyboardType="number-pad" maxLength={6} placeholder={L('Code aus der E-Mail', 'Code from the email')} textContentType="oneTimeCode" autoComplete="one-time-code" />
            ) : (
              <Input value={password} onChangeText={setPassword} secureTextEntry placeholder={L('Passwort', 'Password')} />
            )}
            <TouchableOpacity style={[styles.danger, (!password || busy) && { opacity: 0.5 }]} disabled={!password || busy} onPress={reallyDelete}>
              <Text style={styles.dangerLabel}>{L('Endgültig löschen', 'Delete permanently')}</Text>
            </TouchableOpacity>
          </>
        )}
        {errorView}
        <GhostButton label={L('Abbrechen', 'Cancel')} onPress={() => { setStep('enter'); setError(null); }} style={{ marginTop: 10 }} />
      </Card>
    );
  } else if (me) {
    body = (
      <>
        <Card>
          <Text style={styles.label}>{L('Angemeldet als', 'Signed in as')}</Text>
          <Text style={styles.name}>{me.displayName}</Text>
          <Text style={styles.text}>@{me.username} · {me.email}</Text>
          <Text style={[styles.text, { marginTop: 14 }]}>
            {L('Dein Getränkezähler wird in deinem Konto gesichert und ist auf einem neuen Handy nach dem Anmelden wieder da. Das Konto gilt auch in der Pubology-App.', 'Your drink counter is backed up to your account and comes back after signing in on a new phone. The account also works in the Pubology app.')}
          </Text>
        </Card>
        <PrimaryButton label={L('Abmelden', 'Sign out')} disabled={busy} onPress={signOut} style={{ marginTop: 16 }} />
        <GhostButton label={L('Konto löschen', 'Delete account')} onPress={startDelete} style={{ marginTop: 10 }} />
        {errorView}
      </>
    );
  } else if (step === 'code') {
    body = (
      <Card>
        <Text style={styles.text}>
          {login.includes('@')
            ? L(`Wir haben einen Code an ${login.trim()} geschickt.`, `We sent a code to ${login.trim()}.`)
            : L('Falls es das Konto gibt, ist ein Code an die hinterlegte E-Mail-Adresse unterwegs.', 'If the account exists, a code is on its way to the email address on file.')}
          {' '}{L('Die Mail kann ein paar Minuten dauern, schau auch im Spam-Ordner nach. Das Anmelden per Code ist noch ein Test. Dauert es zu lange, melde dich stattdessen mit Passwort an. Hast du noch keins, leg es über „Passwort vergessen?“ an.', 'The email can take a few minutes, check your spam folder too. Signing in with a code is still a test. If it takes too long, sign in with your password instead. No password yet? Set one with “Forgot password?”.')}
        </Text>
        <Input
          value={code}
          onChangeText={(v) => { const d = v.replace(/\D/g, '').slice(0, 6); setCode(d); if (d.length === 6) check(d); }}
          keyboardType="number-pad"
          maxLength={6}
          autoFocus
          placeholder={L('6-stelliger Code', '6-digit code')}
          textContentType="oneTimeCode"
          autoComplete="one-time-code"
        />
        {errorView}
        <PrimaryButton label={L('Weiter', 'Continue')} disabled={code.length !== 6 || busy} onPress={() => check()} style={{ marginTop: 16 }} />
        <View style={styles.row}>
          <Link label={L('Andere Adresse', 'Different address')} onPress={() => { setStep('enter'); setError(null); }} />
          <Link label={wait > 0 ? L(`Neuer Code in ${wait} s`, `New code in ${wait} s`) : L('Neuen Code schicken', 'Send a new code')} disabled={wait > 0 || busy} onPress={send} />
        </View>
      </Card>
    );
  } else if (step === 'profile') {
    body = (
      <Card>
        <Text style={styles.h2}>{L('Fast geschafft', 'Almost done')}</Text>
        <Text style={styles.text}>
          {L(`Deine Adresse ${signup?.email ?? ''} ist bestätigt. Wähl noch einen Benutzernamen.`, `Your address ${signup?.email ?? ''} is confirmed. Pick a username.`)}
        </Text>
        <Input value={username} onChangeText={setUsername} placeholder={L('Benutzername', 'Username')} autoFocus autoComplete="username-new" />
        <Input value={displayName} onChangeText={setDisplayName} autoCapitalize="words" placeholder={L(`Anzeigename (sonst ${username || 'Benutzername'})`, `Display name (otherwise ${username || 'username'})`)} />
        <Input value={password} onChangeText={setPassword} secureTextEntry placeholder={L('Passwort (freiwillig)', 'Password (optional)')} autoComplete="new-password" />
        <Text style={styles.hint}>{L('Ohne Passwort meldest du dich immer mit einem Code per E-Mail an.', 'Without a password, you always sign in with an email code.')}</Text>
        <TouchableOpacity onPress={() => Linking.openURL(PRIVACY[de ? 'de' : 'en'])}>
          <Text style={styles.hint}>{L('Mit der Registrierung akzeptierst du die Datenschutzerklärung von Pubology.', 'By signing up you accept the Pubology privacy policy.')}</Text>
        </TouchableOpacity>
        {errorView}
        <PrimaryButton label={L('Konto erstellen', 'Create account')} disabled={!username.trim() || busy} onPress={create} style={{ marginTop: 16 }} />
      </Card>
    );
  } else if (step === 'register') {
    body = (
      <Card>
        <Input value={email} onChangeText={setEmail} placeholder={L('E-Mail', 'Email')} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
        <Input value={username} onChangeText={setUsername} placeholder={L('Benutzername', 'Username')} autoCapitalize="none" autoComplete="username-new" />
        <Input value={displayName} onChangeText={setDisplayName} autoCapitalize="words" placeholder={L(`Anzeigename (sonst ${username || 'Benutzername'})`, `Display name (otherwise ${username || 'username'})`)} />
        <Input value={password} onChangeText={setPassword} secureTextEntry placeholder={L('Passwort (mindestens 8 Zeichen)', 'Password (at least 8 characters)')} autoComplete="new-password" onSubmitEditing={registerPassword} />
        <TouchableOpacity onPress={() => Linking.openURL(PRIVACY[de ? 'de' : 'en'])}>
          <Text style={styles.hint}>{L('Mit der Registrierung akzeptierst du die Datenschutzerklärung von Pubology.', 'By signing up you accept the Pubology privacy policy.')}</Text>
        </TouchableOpacity>
        {errorView}
        <PrimaryButton label={L('Konto erstellen', 'Create account')} disabled={!email.trim() || !username.trim() || !password || busy} onPress={registerPassword} style={{ marginTop: 16 }} />
        <GhostButton label={L('Ich habe schon ein Konto', 'I already have an account')} onPress={() => { setStep('password'); setError(null); }} style={{ marginTop: 10 }} />
        {CODE_LOGIN_ENABLED && <GhostButton label={L('Stattdessen Code per E-Mail (Test)', 'Use an email code instead (test)')} onPress={() => { setStep('enter'); setError(null); }} style={{ marginTop: 4 }} />}
      </Card>
    );
  } else if (step === 'password') {
    body = (
      <>
      <Card>
        <Text style={styles.text}>
          {L(
            'Mit einem Pubology-Konto sicherst du deinen Getränkezähler, damit nichts verloren geht, wenn das Handy weg ist. Das Konto gilt auch in der Pubology-App.',
            'A Pubology account backs up your drink counter, so nothing is lost if your phone is gone. The account also works in the Pubology app.',
          )}
        </Text>
        <Input value={login} onChangeText={setLogin} placeholder={L('E-Mail oder Benutzername', 'Email or username')} keyboardType="email-address" autoComplete="username" />
        <Input value={password} onChangeText={setPassword} secureTextEntry placeholder={L('Passwort', 'Password')} autoComplete="password" onSubmitEditing={signInPassword} />
        {errorView}
        <PrimaryButton label={L('Anmelden', 'Sign in')} disabled={!login.trim() || !password || busy} onPress={signInPassword} style={{ marginTop: 16 }} />
        <Link label={L('Passwort vergessen? (E-Mail eingeben)', 'Forgot password? (enter your email)')} disabled={busy} onPress={forgot} />
        <GhostButton label={L('Noch kein Konto? Registrieren', 'No account yet? Sign up')} onPress={() => { setStep('register'); setError(null); }} style={{ marginTop: 10 }} />
        {CODE_LOGIN_ENABLED && <GhostButton label={L('Stattdessen Code per E-Mail (Test)', 'Use an email code instead (test)')} onPress={() => { setStep('enter'); setError(null); }} style={{ marginTop: 4 }} />}
      </Card>
      <Text style={[styles.hint, { marginTop: 14 }]}>
        {L('Das Konto ist freiwillig. Alle Spiele funktionieren auch ohne.', 'The account is optional. All games work without it.')}
      </Text>
      </>
    );
  } else {
    body = (
      <>
        <Card>
          <Text style={styles.text}>
            {L(
              'Mit einem Pubology-Konto sicherst du deinen Getränkezähler, damit nichts verloren geht, wenn das Handy weg ist. Das Konto gilt auch in der Pubology-App. Gib deine E-Mail-Adresse oder deinen Benutzernamen ein, wir schicken dir einen Code. Ist die Adresse neu, legen wir dir ein Konto an. Das ist noch ein Test, die Mail kann ein paar Minuten dauern. Mit Passwort geht es schneller.',
              'A Pubology account backs up your drink counter, so nothing is lost if your phone is gone. The account also works in the Pubology app. Enter your email or username and we will send you a code. If the address is new, we create an account for you. This is still a test and the email can take a few minutes. Using a password is quicker.',
            )}
          </Text>
          <Input value={login} onChangeText={setLogin} placeholder={L('E-Mail oder Benutzername', 'Email or username')} keyboardType="email-address" autoComplete="email" onSubmitEditing={send} />
          {errorView}
          <PrimaryButton label={L('Code schicken', 'Send code')} disabled={login.trim().length < 3 || busy} onPress={send} style={{ marginTop: 16 }} />
          <GhostButton label={L('Mit Passwort anmelden', 'Sign in with password')} onPress={() => { setStep('password'); setError(null); }} style={{ marginTop: 10 }} />
        </Card>
        <Text style={[styles.hint, { marginTop: 14 }]}>
          {L('Das Konto ist freiwillig. Alle Spiele funktionieren auch ohne.', 'The account is optional. All games work without it.')}
        </Text>
      </>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={[styles.scroll, { paddingTop: SAFE.top + 16, paddingBottom: SAFE.bottom + 32 }]} keyboardShouldPersistTaps="handled">
        <ScreenHeader onBack={() => navigation.goBack()} backLabel={L('Zurück', 'Back')} title={L('Konto', 'Account')} subtitle={L('Freiwillig, gilt auch für Pubology', 'Optional, also works for Pubology')} />
        {body}
        {busy && step !== 'code' ? <ActivityIndicator color={colors.accent} style={{ marginTop: 16 }} /> : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  scroll: { paddingHorizontal: 20, width: '100%', maxWidth: 560, alignSelf: 'center' },
  text: { color: colors.muted, fontFamily: fonts.medium, fontSize: 15, lineHeight: 22 },
  hint: { color: colors.faint, fontFamily: fonts.medium, fontSize: 13, lineHeight: 19, marginTop: 10 },
  h2: { color: colors.text, fontFamily: fonts.head, fontSize: 24, textTransform: 'uppercase', marginBottom: 8 },
  label: { color: colors.faint, fontFamily: fonts.semibold, fontSize: 12, letterSpacing: 1, textTransform: 'uppercase' },
  name: { color: colors.text, fontFamily: fonts.head, fontSize: 28, marginTop: 4 },
  input: {
    marginTop: 14,
    height: 52,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radius.md,
    backgroundColor: colors.bgDeep,
    color: colors.text,
    fontFamily: fonts.medium,
    fontSize: 17,
    paddingHorizontal: 14,
  },
  error: { color: colors.red, fontFamily: fonts.medium, fontSize: 14, marginTop: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 },
  link: { color: colors.accentLight, fontFamily: fonts.semibold, fontSize: 14 },
  danger: { marginTop: 16, height: 52, borderRadius: radius.lg, borderWidth: 1.5, borderColor: colors.red, alignItems: 'center', justifyContent: 'center' },
  dangerLabel: { color: colors.red, fontFamily: fonts.head, fontSize: 19, letterSpacing: 1.2, textTransform: 'uppercase' },
});

export default Account;
