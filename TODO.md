# To-dos (The One)

Stand: 22.12.2026. Ganz oben stehen die offenen Schritte in der richtigen Reihenfolge, mit **Ich** (Richard, manuell) oder **Claude**. Erledigtes steht ganz unten mit Datum. Antworten für die Store-Formulare in [docs/play-store.md](docs/play-store.md).

## Stand in Kürze

- **Google Play:** schon lange öffentlich in Produktion (versionCode 56). Dazu kommen Version 61 im internen Test und ein alter Entwurf 62 im Produktions-Track. Einen 14-Tage-Test braucht es nicht, die App ist schon freigegeben
- **App Store:** Die App gab es schon in App Store Connect (App-ID 6759197408, Bundle-ID `trinkspiel-01`). Die Bundle-ID bleibt, eine neue hieße eine neue App. Version 1.1.0 mit Texten, Kategorie, Altersfreigabe 18+ und Prüfungsangaben ist eingerichtet
- **Webseite:** https://trinkspielbar.bendlerstudios.de (Vorstellung, Impressum, Datenschutz, Support)
- **Server:** Der alte Rocket-Server unter dem Nutzer `trinkspielapp` läuft noch, die App nutzt ihn aber nicht (Backend-Aufrufe sind abgeschaltet). Für die Stores ist er nicht nötig
- **Neu in 1.1.0:** Altersabfrage beim ersten Start, Link zu kenn-dein-limit.de, Bewertungsknopf führt auf dem iPhone in den App Store statt in den Play Store, URL-Schema `theone://` (Pubology öffnet The One darüber)

## Offene Schritte

- [ ] **1. Ich, dringend: Datenschutz-URL in der Play Console reparieren** (1 Minute)
  - Die alte Adresse `https://datenschutz-theone.blankiball.de` liefert einen Fehler (404). Google kann die App deshalb jederzeit wegen fehlender Datenschutzerklärung sperren
  - Play Console (https://play.google.com/console) → **The One – Trinkspielbar** → links **Richtlinien und Programme → App-Inhalte** → **Datenschutzerklärung** → „Verwalten“
  - Eintragen: `https://trinkspielbar.bendlerstudios.de/datenschutz` → **Speichern**

- [ ] **2. Ich: dem Dienstkonto erlauben, Store-Eintrag und Testerlisten zu ändern** (2 Minuten)
  - Play Console → links unten **Nutzer und Berechtigungen** → `play-console-releases@play-console-access-504713.iam.gserviceaccount.com` anklicken → Tab **App-Berechtigungen** → bei **The One – Trinkspielbar** und **Sport for Screen Time** „Berechtigungen bearbeiten“
  - Zusätzlich anhaken: **„App-Präsenz im Play Store verwalten“** und **„Test-Tracks verwalten und Testerlisten bearbeiten“** → **Anwenden** → **Änderungen speichern**
  - Claude Bescheid sagen. Claude spielt dann die neuen Texte ein: Deutsch überarbeitet, Englisch neu (bisher gab es nur Deutsch)

- [ ] **3. Ich: App-Datenschutz bei Apple ausfüllen** (2 Minuten, vor der Prüfung nötig)
  - App Store Connect (https://appstoreconnect.apple.com) → Apps → **The One - Trinkspielbar** → links **App-Datenschutz** → „Los geht's“ bzw. „Bearbeiten“
  - Frage „Erfasst du oder deine Drittanbieter Daten aus dieser App?“: **„Nein, wir erfassen keine Daten aus dieser App“** → **Speichern** → oben rechts **Veröffentlichen**
  - Begründung: Die App hat kein Konto und keinen Server und sendet nichts ins Netz. Alles bleibt auf dem Handy

- [ ] **4. Claude: Android-Version mit Altersabfrage und Schema bauen, testen, in den internen Test; Produktion nach deinem OK**
  - Lokal in WSL, Emulator-Durchlauf, dann in den **internen Test**. In die Produktion erst nach deinem OK. Der alte Entwurf 62 im Produktions-Track wird dabei ersetzt

- [ ] **5. Claude: neuer iOS-Build, an Version 1.1.0 hängen, zur Prüfung einreichen** (wartet auf dein OK)
  - Build 3 (22.12.) hat noch kein `theone://` und noch nicht die Korrekturen für iPhone und iPad vom 22.12. Texte und alle Bilder (iPhone und iPad, Deutsch und Englisch) sind schon hochgeladen. **Vor jedem iOS-Build fragt Claude dich** (15 im Monat für alle drei Apps zusammen, am 22.12. noch 7 übrig). Veröffentlichung automatisch nach Freigabe

- [ ] **6. Claude, sobald The One im App Store steht:** in Pubology `APP_THEONE_IOS_ID` setzen und deployen, damit die Karte in Pubology auch auf dem iPhone erscheint

- [ ] **7. Ich: Entscheiden, ob The One umbenannt wird** (Vorschläge von Claude im Bericht vom 22.12.). Name und Untertitel lassen sich bei Apple mit der nächsten Version ändern, bei Google jederzeit. Paketname und Bundle-ID bleiben

## Antworten auf deine Fragen

**Muss die App noch in den 14-Tage-Test?** Nein. The One ist im Konto „BendlerStudios“ schon in Produktion, der Test ist nur vor der ersten Produktionsfreigabe Pflicht. Kein geschlossener Test, keine Testergruppe. Updates gehen in den internen Test und nach deinem OK in die Produktion.

**Kennungen:** Android `com.felsbend.Trinkspiel_RN` bleibt (Pubology öffnet The One darüber). Neues bekommt `de.bendlerstudios.…`.

**Bundle-ID `trinkspiel-01`:** Sie ist keine Reverse-DNS-ID, Apple hat sie aber angenommen, und die App ist damit in App Store Connect angelegt. Ändern ginge nur mit einer komplett neuen App. Für Nutzer ist sie unsichtbar. Deshalb kein `de.bendlerstudios.theone`: Die App existiert schon, es wird nichts neu angelegt (mit dir abgestimmt am 22.12.).

## TestFlight

- Interne Gruppe „Intern“ und externe Gruppe **„Freunde“** mit öffentlichem Link: https://testflight.apple.com/join/mTZKkVVv
- Jeder Build geht automatisch an „Freunde“ und in die Beta-Prüfung

## Auf echten Handys testen (im Emulator nicht möglich)

- [ ] **iPhone (TestFlight):** Beim ersten Start kommt „Bist du 18 oder älter?“. „Nein“ zeigt „Leider erst ab 18“, „Zurück“ fragt erneut. Nach „Ja“ kommt die Frage nie wieder
- [ ] **iPhone:** „Dir gefällt die App? Bewerte uns im App Store“ öffnet die Bewertungsseite im App Store
- [ ] **Pubology → The One:** In Pubology auf die The-One-Karte tippen. Mit installierter App öffnet sich The One auf dem Startbildschirm, ohne App der Store
- [ ] **iPad:** Sieht der Startbildschirm im Hochformat ordentlich aus?

---

## Erledigt

- **22.12.2026** Claude: Stand in beiden Stores erfasst (Google: Produktion, Apple: Version 1.0 leer, Builds abgelaufen)
- **22.12.2026** Claude: Altersabfrage beim ersten Start, Hinweis mit Link zu kenn-dein-limit.de, Bewertungsknopf je nach Plattform, Version 1.1.0, URL-Schema `theone://`
- **22.12.2026** Claude: App Store Connect: Version 1.1.0, Texte Deutsch und Englisch, Untertitel, Schlüsselwörter, Kategorie Spiele (Karten, Gelegenheitsspiele) und Unterhaltung, Altersfreigabe 18+, Prüfungsangaben mit Hinweisen zu Richtlinie 1.4.3
- **22.12.2026** Claude: TestFlight mit Gruppen „Intern“ und „Freunde“, Build 3 in der Beta-Prüfung
- **22.12.2026** Claude: Webseite https://trinkspielbar.bendlerstudios.de live (statisch in Apache, `/var/www/trinkspielbar.bendlerstudios.de`, Vhost `14-…`, Zertifikat von Let's Encrypt)
- **22.12.2026** Claude: Store-Angaben in `docs/play-store.md`, Grafiken in `docs/store/`
- **22.12.2026** Claude: Spiele halten Abstand zu Notch, Dynamic Island und Home-Balken (vorher lagen „Tutorial an“ und „Nächste Karte“ darunter). Der Kingscup-Ring passt jetzt aufs iPad. iPad-Bilder 13 Zoll hochgeladen, Bilder auf der Webseite
- **22.12.2026** Claude: Emulator-Durchlauf (Altersabfrage, Spielauswahl, Kingscup, Mäxchen, „Wer würde am ehesten“), iPhone-Bilder 6,9 Zoll auf Deutsch und Englisch in App Store Connect hochgeladen (`docs/store/ios/`)

## Anleitungen

### Webseite aktualisieren

`python C:\Users\richa\.pubology\store-tools\apps\site.py theone website` erzeugt die Seiten neu. Hochladen nach `/var/www/trinkspielbar.bendlerstudios.de` (macht Claude).

### iOS-Cloud-Builds

15 pro Monat für das ganze Expo-Konto (Pubology, The One und Sport zusammen). Stand 22.12.2026 nach Build 3: noch 7 übrig.
