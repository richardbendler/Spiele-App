# The One: Angaben für Google Play und den App Store

Stand 22.12.2026. Was die App tatsächlich tut (geprüft im Code): Sie hat kein Konto und keinen Server, und sie sendet nichts ins Netz. Die Backend-Aufrufe in `Game_RN/src/general.js` sind auskommentiert. Gespeichert wird nur lokal auf dem Gerät (AsyncStorage): Spielernamen, Einstellungen, gezeigte Karten, Getränkezähler, Altersbestätigung. Kein Analytics, keine Absturzberichte über Drittanbieter, keine Werbung.

## Links

- Webseite: https://trinkspielbar.bendlerstudios.de
- Datenschutz: https://trinkspielbar.bendlerstudios.de/datenschutz (englisch: `/privacy`)
- Support: https://trinkspielbar.bendlerstudios.de/support
- Impressum: https://trinkspielbar.bendlerstudios.de/impressum
- Die alte Adresse `datenschutz-theone.blankiball.de` liefert 404 und darf nirgends mehr stehen.

## Google Play: App-Inhalte

- **Datenschutzerklärung:** https://trinkspielbar.bendlerstudios.de/datenschutz
- **App-Zugriff:** Alle Funktionen ohne besonderen Zugriff verfügbar
- **Anzeigen:** Nein, die App enthält keine Werbung
- **Zielgruppe und Inhalte:** nur „18 und älter“. Die App spricht Kinder nicht an
- **Nachrichten-App, Behörden-App, Finanzfunktionen, Gesundheit:** jeweils Nein
- **Konto löschen:** entfällt, die App hat keine Konten (bei der Frage „Können Nutzer ein Konto erstellen?“ Nein)

### Einstufung (IARC-Fragebogen)

- Kategorie: **Spiel** (bzw. „Unterhaltung“, wenn die App dort als App eingetragen ist)
- Gewalt: Nein
- Angst / Horror: Nein
- Sexualität: **Ja, nur Andeutungen** (bei Wahrheit oder Pflicht gibt es Fragen und Aufgaben wie „Kuss auf die Wange, wenn beide einverstanden sind“). Keine Nacktheit
- Glücksspiel: Nein (Würfel und Karten ohne Einsatz, kein echtes Geld)
- Sprache / Vulgärsprache: **Ja, mild** (gelegentlich derbe Wörter in den Karten)
- **Alkohol, Tabak, Drogen: Ja.** Die App ist ein Trinkspiel, es wird zum Trinken aufgefordert (Alkohol, „wird dargestellt bzw. dazu angeregt“). Kein Tabak, keine Drogen
- Nutzer können miteinander interagieren oder Inhalte austauschen: Nein
- Standort wird geteilt: Nein
- Digitale Käufe: Nein
- Unbeschränkter Internetzugang: Nein

Erwartetes Ergebnis: USK 18 bzw. PEGI 18, „Mature 17+“ / „Adults only 18+“ je nach System.

### Datensicherheit

- „Erhebt oder teilt deine App erforderliche Nutzerdaten?“ **Nein**
- Damit entfallen alle weiteren Fragen. Die Daten bleiben auf dem Gerät und gelten nach Googles Definition nicht als „erhoben“.

## App Store Connect: App-Datenschutz

- „Erfasst du oder deine Drittanbieter Daten aus dieser App?“ **Nein, wir erfassen keine Daten**
- Danach „Veröffentlichen“

## App Store Connect: Altersfreigabe

Von Claude per API gesetzt: Alkohol, Tabak oder Drogen „häufig/intensiv“, anzügliche Themen „selten/mild“, sexuelle Inhalte „selten/mild“, derber Humor „selten/mild“, alles andere „keine“. Dazu Override auf **18+**.

## Store-Texte

Die Texte für beide Stores stehen in `C:\Users\richa\.pubology\store-tools\apps\theone_asc.py` (Apple) und `play_listing.py` (Google). Apple: gesetzt am 22.12.2026. Google: wartet auf die Berechtigung „Store-Eintrag verwalten“ für das Dienstkonto (siehe TODO).

## Apple-Richtlinie 1.4.3 (Alkohol)

Was die App für die Prüfung mitbringt:

- Altersabfrage beim ersten Start („Bist du 18 oder älter?“, bei Nein geht es nicht weiter)
- Hinweis auf dem Startbildschirm zum verantwortungsvollen Umgang mit Link zu kenn-dein-limit.de (BZgA)
- Pro Spieler einstellbar, ob er Alkohol trinkt. Wer nicht trinkt, bekommt keine Trinkaufgaben
- Viele Spiele funktionieren ganz ohne Getränke
- Keine Alkoholmarken, keine Werbung, keine Aufforderung zu schnellem oder übermäßigem Trinken in den Store-Texten

Lehnt Apple trotzdem ab, wären die nächsten Schritte: Trinkaufgaben standardmäßig aus („alkoholfreier Modus“ als Voreinstellung) und in den Store-Texten das Wort „Trinkspiel“ vermeiden.

## Grafiken

- Symbol 512 × 512: `docs/store/icon-512.png`
- Vorabgrafik 1024 × 500: `docs/store/feature-1024x500.png`
- Screenshots: `docs/store/` (neu ab 22.12.2026, iPhone 6,9 Zoll und iPad 13 Zoll)
