# Ich lerne Spanisch – Spanisch-Lern-App für Deutschsprachige

Eine mobile Web-App (PWA), die Erwachsene mit Muttersprache Deutsch **ohne Vorkenntnisse** Schritt für Schritt durch das **europäische Spanisch** führt – vom Einstieg (unter A1) über A1, A2, B1 und B1+ bis zur B2-Orientierung.

Die App ist **1:1 dieselbe App** wie „Almanca Öğreniyorum“ (Deutsch für Türkischsprachige, Repository `deutsch-lernen`). Anders sind nur die **Sprache der Oberfläche** (Deutsch) und die **Lernsprache** (europäisches Spanisch). Grundlage ist der [Bauauftrag](BAUAUFTRAG.md).

- **Oberfläche auf Deutsch**, einfach und freundlich. Spanisch ist nur die Lernsprache.
- **Europäisches Spanisch (castellano):** mit *vosotros*, Wortschatz aus Spanien (*ordenador, móvil, coche, zumo*), Aussprache mit *z/ce/ci* wie englisches „th“.
- **Kein Mikrofon, keine Hör- oder Sprechaufgaben.** Gelernt wird durch Lesen, Sehen, Auswählen, Zuordnen und Bauen.
- **Freiwillig anhören:** Lautsprecher-Knöpfe lesen Wörter und Beispielsätze mit der Sprachausgabe des Geräts vor. Hören ist nie Voraussetzung für eine Aufgabe.
- **Kein Konto, kein Server, keine KI-Dienste, keine API-Schlüssel, keine Kosten.** Der Lernstand bleibt auf dem Gerät.
- Funktioniert **offline** und lässt sich auf dem iPhone wie eine App installieren.

**App öffnen (nach der Veröffentlichung):** <https://dogukankarahan1975-jpg.github.io/spanisch-lernen/>

---

## Stand: Version 1.3.0 – Etappe 3 (A1)

Die App entsteht in Etappen (siehe Bauauftrag, Abschnitt 8). **Ehrlicher Zwischenstand:**

| Bereich | Stand |
|---|---|
| Technik | ✅ vollständig aus der Vorlage übernommen: Lektionsablauf, alle Übungsarten, Wiederholungssystem, Wiederholen, Test machen, Lernstand, Einstellungen, Sicherung, Theoriebereich, Stufen-Pakete, Offline-Betrieb |
| Identität | ✅ Name „Ich lerne Spanisch“, Kurzname „Spanisch“, Pfad `/spanisch-lernen/`, eigener Speicherschlüssel, eigene Icons („ES“ mit Tilde), Seitensprache Deutsch, Lernsprache `es` |
| Oberfläche | ✅ komplett **deutsch**: Seiten, Knöpfe, Meldungen, Hilfe, Aufgabenstellungen, Zusammenfassungen, Theorie-Beschriftungen, deutsche Adressen (`#/kurs`, `#/lektion/…`, `#/einstellungen` …) |
| Spanisch-Technik | ✅ Artikel *el/la* (Mehrzahl *los/las*) in Blau/Rot; Artikel-Übung mit 2 Optionen, Ausnahmen (*el día, la mano, el agua* …) werden gesondert geübt; Mehrzahl, Adjektivformen und Verbformen nach spanischen Regeln; Tippen mit *ñ á é í ó ú ü ¿ ¡*; fehlender Akzent zählt als richtig mit Hinweis, *ñ ≠ n*, *¿ ¡* freiwillig; *¿…?* und *¡…!* stehen beim Satzbau außen |
| Anhören | ✅ spanische Stimme, **es-ES bevorzugt** (auf dem iPhone z. B. Mónica oder Jorge); andere spanische Stimmen nur als Ersatz mit Hinweis; nie eine nicht-spanische Stimme |
| Einstieg | ✅ 6 Kapitel, 30 Lektionen, 191 Wörter mit Aussprachehilfe: Spanisch kennenlernen, Leseregeln (1), Erste Wörter (Grüße, Menschen, Familie, Zuhause, Essen, Farben, Zahlen bis 100), Wortarten, Erste Sätze, Leseregeln (2) |
| A1 | ✅ 13 Kapitel, 91 Lektionen (57 Grammatik-, 34 Wortlektionen), 750 neue Wörter mit Aussprachehilfe: Kennenlernen, Personen und Verben, Fragen und Verneinung, Familie, Wohnen (*hay*, *estar*, *ser*/*estar*), Einkaufen und Essen, Zeit, Tagesablauf und Freizeit (*gustar*), Stadt und Weg, Gesundheit, Kleidung, Pläne (*poder, querer, tener que, ir a*), Arbeit, Gesamtwiederholung |
| A2 bis B2 | ⏳ je eine geplante Lektion („wird gerade geschrieben“) mit den Themen der Stufe |
| Grammatik erklärt | 🧪 2 Platzhalter-Themenseiten: *Aussprache und Lesen* und *Soy und eres* |

Geplante Lektionen werden angezeigt, zählen aber nie als gelernt und erscheinen in keinem Test.

### Etappen

| Etappe | Inhalt | Stand |
|---|---|---|
| 0 – Grundgerüst | Code übernehmen, Identität ändern, Platzhalter-Inhalt, Build und Tests | ✅ 1.0.0 |
| 1 – Deutsch und Spanisch-Technik | Oberfläche Deutsch, Umbenennungen (`es`/`de`/`aus`), Artikel *el/la*, Tippen mit *ñ á é í ó ú ü ¿ ¡*, spanische Stimme | ✅ 1.1.0 |
| 2 – Einstieg | Lektionen mit Leseregeln (1) und (2), Aussprachehilfe für alle Wörter | ✅ 1.2.0 |
| 3 – A1 | Lektionen und Wortschatz auf A1-Niveau, Grammatik und Wörter abwechselnd | ✅ 1.3.0 |
| 4 – A2 · 5 – B1 · 6 – B1+ · 7 – B2 | Lektionen und Wortschatz je Stufe, Grammatik und Wörter abwechselnd | offen |
| 8 – Grammatik erklärt | rund 60–70 Themenseiten, Farbrollen, Sortierung, Verweise | offen |
| 9 – Abschluss | Doku mit Forschungsgrundlage, Lehrplan-Übersicht, Testbericht | offen |

---

## Was die App kann

| Bereich | Funktion |
|---|---|
| **Startseite** | „Weiterlernen“ setzt genau an der letzten Stelle fort, Tagesstatistik, Hauptmenü |
| **Kurs** | Stufen → Kapitel → Unterkapitel → Lektionen, Fortschritt je Ebene, keine festen Sperren – nur der Hinweis „Mach am besten zuerst die vorherige Lektion“ mit „Trotzdem starten“ |
| **Lektion** | 7 Abschnitte: Einführung, Neue Wörter, Erklärung, Übungen (Blöcke à 5), Wiederholung, Abschlusskontrolle, Zusammenfassung |
| **Übungsarten** | Auswahl, Wort ↔ Bedeutung, Bild ↔ Wort, Lückentext, Satzbausteine ordnen, Fehler antippen, Satz korrigieren, Sätze vergleichen, Bedeutung eines Satzes, Situationen, Dialoge (als Lesetext), Lesetexte, Richtig/Falsch, Buchstaben legen, Tippen (mit Sondertasten) |
| **Wiederholen** | Tageswiederholung, nur Fehler, nur Wörter, nur Grammatik, zufällig, je Kapitel, Unterkapitel oder Stufe |
| **Test machen** | 8 Testarten (Allgemein, Kapitel, Thema, Stufe, Wörter, Grammatik, Aus meinen Fehlern, Gemischt), 10/15/20 Fragen, Auswertung je Thema, Vergleich mit dem letzten Test |
| **Grammatik erklärt** | ausführliche Themenseiten mit Kurzfassung, Inhaltsverzeichnis, farbigen Satzgliedern, Vergleich mit dem Deutschen, typischen Fehlern; sortierbar nach *Empfohlen*, *Schwierigkeit* und *Gruppen*; Verweise auf ähnliche Themen und Lektionen (und zurück) |
| **Mein Lernstand** | Status aller Wörter und Themen, „Das solltest du wiederholen“, Wortliste mit Suche, Aktivität der letzten 7 Tage |
| **Einstellungen** | Schriftgröße (3 Stufen), Aussprachehilfe an/aus, Anhören an/aus mit Tempo (normal/langsam) und „Stimme testen“, Sicherung als Datei oder Text, Wiederherstellung, Zurücksetzen |

### Lernsystem
- **Wiederholungssystem (Leitner):** Status *Neu → Wird gelernt → Wiederholen → Gelernt → Gefestigt*. „Gelernt“ erst nach richtigen Antworten an **mindestens drei verschiedenen Tagen**. Mehrere richtige Antworten am selben Tag zählen einmal.
- **Fehler** werden in der Lektion einmal wiederholt, landen in der Fehlerliste und kommen in Wiederholungen bevorzugt dran.
- **Abschlusskontrolle:** 8 Fragen, ab 75 % gilt die Lektion als abgeschlossen.
- **Tests und Wiederholungen** verwenden **nur Inhalte aus bereits bearbeiteten Lektionen**, auch die falschen Antwortoptionen.
- **Aussprachehilfe:** ungefähre Aussprache in deutschen Buchstaben, betonte Silbe groß: *hola* [O-la], *gracias* [GRA-thjas], *buenas noches* [BWE-nas NO-tsches]. Die Regeln (th, ch wie in „Bach“, tsch, j, nj …) stehen in der Hilfe. Abschaltbar.
- **Nur Bekanntes:** Jede Aufgabe enthält nur spanische Wörter, die bis dahin eingeführt wurden. Ein automatischer Test prüft das.

Details: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) · Lehrplan: [docs/CURRICULUM.md](docs/CURRICULUM.md)

---

## 📱 Auf dem iPhone installieren

1. Den Link oben in **Safari** öffnen (nicht in Chrome oder in WhatsApp).
2. Unten auf **Teilen** tippen (Quadrat mit Pfeil nach oben).
3. **„Zum Home-Bildschirm“** wählen und **„Hinzufügen“** tippen.
4. Die App heißt auf dem Home-Bildschirm **„Spanisch“**. Immer von dort öffnen.
5. Ab und zu in den Einstellungen eine **Sicherung** anlegen (z. B. per Mail an dich selbst).

**Spanische Stimme laden (für „Anhören“):** Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Spanisch (Spanien) → eine Stimme laden (z. B. Mónica oder Jorge).

Hinweis: iOS kann Website-Daten von Safari-Tabs nach längerer Nichtnutzung löschen. Als Home-Bildschirm-App ist der Lernstand deutlich sicherer. Trotzdem gelegentlich eine Sicherung anlegen.

---

## 🚀 Veröffentlichen mit GitHub Pages

Die App wird mit **GitHub Actions** gebaut und veröffentlicht (`.github/workflows/deploy.yml`).

**Einmalige Einstellung im Repository:**
1. Auf GitHub: **Settings → Pages**.
2. Bei **Build and deployment → Source** die Option **„GitHub Actions“** wählen.
3. Die Änderungen in den Branch **`main`** übernehmen (Pull Request des Arbeits-Branches mergen).
4. Unter **Actions** läuft „Veröffentlichen (GitHub Pages)“: zuerst die Tests, dann Build, dann Veröffentlichung. Nach 1–2 Minuten ist die App unter `https://dogukankarahan1975-jpg.github.io/spanisch-lernen/` erreichbar.

Jeder weitere Push auf `main` veröffentlicht automatisch eine neue Version. Die installierte App lädt Updates im Hintergrund; der Lernstand bleibt erhalten.

- Der Pfad wird im Workflow automatisch aus dem Repository-Namen gesetzt (`BASE_PATH`). Für eine eigene Domain `BASE_PATH=/` verwenden.
- Es werden **Hash-Routen** verwendet (`…/#/kurs`). Dadurch gibt es auf GitHub Pages keine kaputten Routen beim Neuladen oder bei Direktlinks.
- Auf allen anderen Branches und in Pull Requests prüft `.github/workflows/ci.yml` Typen, Tests und Build.

---

## 🛠️ Entwicklung

Voraussetzung: Node.js 22.

```bash
npm install          # Abhängigkeiten (legacy-peer-deps ist in .npmrc gesetzt)
npm run dev          # Entwicklungsserver: http://localhost:5173/spanisch-lernen/
npm test             # Unit-Tests + automatische Inhaltsprüfung (Vitest)
npm run test:e2e     # Browser-Tests (Playwright/Chromium, iPhone-13-Emulation)
npm run build        # Typprüfung + Produktions-Build nach dist/
npm run preview      # Produktions-Build lokal ansehen
npm run icons        # App-Icons neu erzeugen (public/icons)
```

### Projektstruktur

```
src/
  content/            Lerninhalte (strikt getrennt von der Oberfläche)
    types.ts          Datentypen: Stufe, Kapitel, Unterkapitel, Lektion, Wort, Übung …
    helpers.ts        Kurze Schreibhilfen für Wörter und Übungen
    spanish.ts        Spanische Wortformen nach Regeln: Betonung, Mehrzahl, Artikel-Ausnahmen, Adjektive, Verbformen
    vocab.ts          Baukasten für Wortschatzlektionen (Nomen-, Verb- und Adjektivkarten nach spanischen Regeln)
    levels/einstieg/  Einstieg (unter A1) – 30 Lektionen in 6 Kapiteln (ch1–ch4, lesen1, lesen2)
    levels/a1 … b2/   A1, A2, B1, B1+, B2 – zurzeit je eine geplante Lektion
    levels/index.ts   Liste der Stufen-Pakete (jede Stufe = eigene Datei im Build)
    theory/           Grammatik erklärt: Themenseiten, eine Datei je Gruppe (eigenes Paket im Build)
    index.ts          Registry: lädt die Stufen beim Start, Nachschlagen von Lektionen, Wörtern, Übungen
  engine/             Lernlogik ohne Oberfläche (Lektionsablauf, Wortübungen, Wiederholungssystem, Tests)
  store/              Lernstand (zustand + localStorage), Sicherung
  components/         Übungskomponenten, Erklärtabellen
  pages/              Seiten (Startseite, Kurs, Lektion, Wiederholen, Test, …)
  ui/                 Designsystem (Knöpfe, Karten, Dialoge, Icons), Vorlesen
tests/                Unit-Tests und Inhaltsprüfung
e2e/                  Browser-Tests
docs/                 Lehrplan, Architektur, Testbericht
```

### Neue Lektion hinzufügen

Eine Lektion ist ein Datenobjekt (Beispiel: `src/content/levels/einstieg/ch2.ts`). Die Felder heißen nach ihrer Sprache: `es` = spanischer Lerntext, `de` = deutsche Bedeutung oder Erklärung, `aus` = Aussprachehilfe.

Angaben an einem Wort: `art` (*el* oder *la*, nur bei Nomen), `fem` (weibliches Nomen mit *el*, z. B. *el agua* → *las aguas*), `pl` (Mehrzahl, nur wenn sie nicht der Regel folgt; `'-'` = keine Mehrzahl), `f` (weibliche Form eines Adjektivs, wenn sie nicht der Regel folgt, z. B. *español → española*), `forms` (weitere Formen, die mit dem Wort als bekannt gelten).

```ts
const beispiel = lesson({
  id: 'e-beispiel',
  title: 'Deutscher Titel',
  goal: 'Was lernst du heute?',
  intro: ['Einführung auf Deutsch …'],
  words: [other('soy', 'soy', 'ich bin', { aus: 'SOI' }), noun('mesa', 'la', 'mesa', 'Tisch', { aus: 'ME-sa' })],
  skills: [{ id: 'beispiel', title: 'Name der Fähigkeit', type: 'grammar' }],
  explain: [{ title: '…', text: ['…'], examples: [{ es: '{Soy} Anna.', de: 'Ich bin Anna.' }], warn: 'Typischer Fehler …' }],
  practice: ex(gap('Yo ___ Anna.', ['soy', 'eres', 'de'], 0, 'Ich bin Anna.'), order('Soy de Madrid.', 'Ich bin aus Madrid.')),
  review: ex(/* neue Beispiele */),
  test: ex(/* Aufgaben für Abschlusskontrolle und Tests */),
  summary: ['Was gelernt wurde …'],
});
```

In Erklärtexten markieren Backticks Spanisch (`` `soy` ``), `**…**` ist fett. Die **Inhaltsprüfung** (`tests/content.test.ts`) meldet u. a. spanische Wörter, die bis zu dieser Lektion noch nicht eingeführt wurden (Konjugation, Mehrzahl, weibliche Adjektivformen und angegebene Formen zählen mit), ungültige Aufgaben, doppelte IDs, fehlende oder falsch geschriebene Aussprachehilfe in Einstieg und A1, Nomen ohne *el/la*, Fragen und Ausrufe ohne *¿ ¡*, nicht-deutsche Aufgabenstellungen, doppelte Wörter und Bilder, Gegensatzpaare in einer Wortlektion und Lektionen mit zu wenigen Übungen.

### Neue Themenseite (Grammatik erklärt) hinzufügen

Themenseiten stehen in `src/content/theory/` (eine Datei je Gruppe, z. B. `verben.ts`) und werden in `topics.ts` eingetragen; die empfohlene Reihenfolge steht in `theory/index.ts` (`THEORY_PATH`). Schreibhilfen aus `theory/build.ts`: `sec`, `p`, `ex`, `table`, `steps`, `list`, `cmp`, `wrong`, `rule`, `tip`, `warn`.

- Farben in spanischen Beispielen: `[v:…]` Verb, `[s:…]` Subjekt, `[a:…]` direktes Objekt, `[d:…]` indirektes Objekt, `[t:…]` Zeit/Ort/Art, `[k:…]` Konjunktion/Fragewort, `[n:…]` Verneinung; `{…}` hebt Endungen hervor. Eine Genitiv-Rolle wie in der Vorlage gibt es nicht, weil Spanisch keine Fälle hat.
- `confuse` verweist auf verwechselbare Themen, `lessons` auf Lektionen (die Lektionen zeigen dann automatisch einen Link zurück), `known` erlaubt zusätzliche Formen, die die Seite selbst erklärt.
- `tests/theory.test.ts` prüft Kurzfassung, Umfang, saubere Markierungen, gültige Verweise und nur bis zur Stufe eingeführte Wörter.

---

## Datenschutz

Siehe [PRIVACY.md](PRIVACY.md). Kurz: keine Server, kein Tracking, keine Weitergabe. Alles bleibt auf dem Gerät.

## Dokumentation

- [BAUAUFTRAG.md](BAUAUFTRAG.md) – verbindliche Grundlage
- [docs/CURRICULUM.md](docs/CURRICULUM.md) – Lehrplan und didaktische Grundsätze
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) – Technik und Lernsystem
- [docs/TEST_REPORT.md](docs/TEST_REPORT.md) – Testbericht
- [CHANGELOG.md](CHANGELOG.md) – Änderungen
