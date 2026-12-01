# Architektur

Die Technik ist 1:1 die der Vorlage „Almanca Öğreniyorum“ (`deutsch-lernen`, Version 2.11.0). Dieses Dokument beschreibt sie für „Ich lerne Spanisch“ und nennt die Stellen, die sich durch die neue Lernsprache ändern.

> **Stand 1.0.0 (Etappe 0):** Code und Abläufe sind übernommen, die Identität ist geändert. Oberflächentexte, Feldnamen (`de`/`tr`/`ok`) und die sprachabhängigen Stellen (Artikel, Tippen, Vorlesen, Suche, Farbrollen) folgen in Etappe 1 – siehe Abschnitt „Sprachabhängige Stellen“.

## Überblick

| Schicht | Ordner | Aufgabe |
|---|---|---|
| Inhalte | `src/content/` | Stufen, Kapitel, Unterkapitel, Lektionen, Wörter, Übungen – reine Daten, getrennt von der Oberfläche |
| Lernlogik | `src/engine/` | Lektionsablauf, automatische Wortübungen, Wiederholungssystem, Wiederholungen und Tests, Auswertungen |
| Lernstand | `src/store/` | Zustand (zustand) mit sofortiger Speicherung in `localStorage`, Sicherung |
| Oberfläche | `src/pages/`, `src/components/`, `src/ui/` | Seiten, Übungskomponenten, Designsystem |
| Theorie | `src/content/theory/` | Themenseiten „Grammatik erklärt“ – Daten wie die Lektionen, als eigenes Paket |
| Routing | `src/router.ts` | Kleiner Hash-Router (`#/dersler/…`) |
| PWA | `vite.config.ts` | Manifest, Service Worker (Workbox, Vorab-Cache aller Dateien) |

Technik: React 19, TypeScript (strict), Vite 8, Tailwind CSS 4, zustand 5, vite-plugin-pwa (Workbox), Vitest, Playwright, GitHub Actions, GitHub Pages. Keine Laufzeit-Abhängigkeit von externen Diensten, keine Schlüssel, keine KI-Dienste.

## Identität

| Stelle | Wert |
|---|---|
| Name (Manifest, `index.html`, Titel) | Ich lerne Spanisch |
| Kurzname (Home-Bildschirm) | Spanisch |
| Beschreibung | Spanisch von Anfang an – mit Erklärungen auf Deutsch. |
| `package.json` | `ich-lerne-spanisch`, Version 1.0.0 |
| Vite `base` / Pages-Pfad | `/spanisch-lernen/` (über `BASE_PATH` änderbar) |
| Speicherschlüssel (`STORAGE_KEY`), Kennung der Sicherung (`BACKUP_APP`) | `ich-lerne-spanisch` |
| Sprache der Seite (`<html lang>`, Manifest) | `de` |
| Sprache der Lerntexte (`lang`-Attribut) | `es` |
| Ladeanzeige | „Wird geladen …“ |
| Icons | `scripts/make-icons.mjs`: „ES“ mit Tilde (wie beim ñ), Farben wie die Vorlage |

**Gleicher Ursprung wie die Vorlage:** Beide Apps liegen unter `https://dogukankarahan1975-jpg.github.io/`. Sie stören sich nicht: Der Lernstand liegt unter verschiedenen Schlüsseln (`ich-lerne-spanisch` / `almanca-ogreniyorum`), die Service Worker haben verschiedene Bereiche (`/spanisch-lernen/` / `/deutsch-lernen/`), und die Vorab-Caches tragen den Bereich im Namen. Die Aufräum-Funktion der Vorlage für deren alte 1.x-Caches wurde nicht übernommen – sie würde fremde Caches berühren.

## Inhalte als Daten

`src/content/types.ts` beschreibt alle Inhalte. Eine Lektion (`LessonInput`) enthält:

- `words`: neue Wörter (spanischer Lerntext, Artikel, Mehrzahl, deutsche Bedeutung, Aussprachehilfe, Bild/Farbe, Beispiel, Hinweis, Formen, Kategorie, Synonymgruppe)
- `skills`: die Fähigkeiten der Lektion (Typ `grammar`, `vocab`, `letters`, `reading`, `communication`)
- `explain`: Erklärkarten (Text, Beispiele, Deutsch↔Spanisch-Paare, Buchstabenkarten, Tabellen, Tipp, typischer Fehler). Tabellen zeigt `src/components/ExplainTable.tsx`: Passt eine Tabelle nicht in die Bildschirmbreite (z. B. bei sehr großer Schrift), erscheinen ihre Zeilen als Karten untereinander; Satzbau-Tabellen (`layout: 'slots'`) erscheinen als Satz aus beschrifteten Bausteinen.
- `practice`, `review`, `test`: geschriebene Aufgaben für Übung, Wiederholung und Abschlusskontrolle/Tests
- `summary`, `reuse` (frühere Wörter, die wieder geübt werden), `known` (zusätzlich eingeführte Formen), `gen` (Optionen für automatische Übungen)

**Feldnamen:** Bis Etappe 1 heißen die Felder wie in der Vorlage – `de` ist der spanische Lerntext, `tr` die deutsche Bedeutung oder Erklärung, `ok` die Aussprachehilfe; die Text-Komponenten heißen `De` (Lerntext) und `Tr` (Erklärtext). In Etappe 1 werden sie umbenannt: erst alles Lernsprachliche auf `es` (Komponente `Es`), dann `tr` auf `de` (Komponente `De`), `ok` auf `aus`. Der TypeScript-Compiler findet alle Stellen.

Geplante Lektionen (`PlannedLesson`) haben nur Titel, Ziel und Stichpunkte. Sie werden angezeigt („Bu ders hazırlanıyor“, ab Etappe 1 deutsch), aber nie als gelernt gezählt und nie in Tests verwendet. Zurzeit hat jede Stufe von A1 bis B2 eine solche Lektion mit den geplanten Themen.

Schreibhilfen (`src/content/helpers.ts`): `noun`, `verb`, `adj`, `phrase` … für Wörter; `gap`, `meaning`, `translate`, `situation`, `compare`, `fix`, `pick`, `order`, `err`, `tf`, `match`, `spell`, `typeIn`, `read` für Aufgaben.

### Wortschatzlektionen (`src/content/vocab.ts`)

Wortschatzlektionen werden aus Wörtern mit Beispielsatz erzeugt (Erklärtabellen, Lückensätze, Satzverständnis, Satzbau; die übrigen Wortübungen erzeugt die Engine). `withVocab(chapter, byChapter)` verteilt sie gleichmäßig zwischen die Grammatiklektionen eines Kapitels (Wortlektion *j* folgt auf Grammatiklektion ⌊(j + ½) · G / W⌋); `after` legt fest, nach welcher Grammatiklektion eine Wortlektion frühestens kommt.

Der Baukasten ist noch der deutsche der Vorlage (Verbformen *ich/er*, Perfekt, Dativ-Mehrzahl …). Er wird in Etappe 1 auf Spanisch umgestellt: Tabelle **Verb · yo · él/ella · Bedeutung**, ab A2 mit Partizip, ab B1 mit Indefinido, reflexive Verben auf *-se*, Markierung von Stammwechsel und unregelmäßigen *yo*-Formen, Mehrzahl- und Adjektivformen nach spanischen Regeln.

### Stufen-Pakete und Laden beim Start

Jede Stufe ist ein eigenes Paket: `src/content/levels/index.ts` listet sie als `import()`-Aufrufe (`LEVEL_LOADERS`), Vite baut daraus je Stufe eine eigene Datei (`einstieg-….js`, `a1-….js`, `a2-….js`, `b1-….js`, `b1p-….js`, `b2-….js`). Die Stufen-Dateien hängen nur von den kleinen Schreibhilfen ab, nicht vom übrigen App-Code.

- `main.tsx` ruft beim Start `loadContent()` auf: alle Stufen-Pakete werden **gleichzeitig** geladen, danach baut `registerLevels()` die Registry auf, und erst dann erscheint die App. Bis dahin bleibt „Wird geladen …“ aus `index.html` stehen. Deshalb bleiben alle Nachschlage-Funktionen (`lessonById`, `wordsUpTo` …) synchron.
- Schlägt das Laden fehl (erster Start ohne Internet, Verbindung bricht ab), erscheint eine Meldung mit dem Knopf „Erneut versuchen“ (bis Etappe 1 noch türkisch). Der Lernstand ist davon nicht betroffen.
- Ändert sich nur der Inhalt einer Stufe, bekommen nur deren Datei und die kleine Startdatei einen neuen Namen; der Service Worker lädt nur diese neu.
- Die Unit-Tests laden die Inhalte genauso (`tests/setup.ts`).

### Übungsarten

| Art (`kind`) | Darstellung |
|---|---|
| `choice` | Auswahl – Bedeutung, Übersetzung, Lückentext, Situation, Dialog, Lesetext, Sätze vergleichen, Satz korrigieren, Bild ↔ Wort |
| `tf` | Richtig/Falsch (Bild oder deutsche Bedeutung gegenüber spanischem Satz) |
| `match` | Paare zuordnen (Wort ↔ Bedeutung, Wort ↔ Bild, Person ↔ Verbform) |
| `order` | Satzbausteine ordnen |
| `error` | Falsches Wort im Satz antippen, danach die Korrektur sehen |
| `spell` | Wort aus Buchstaben legen |
| `type` | Wort eintippen (mit Sondertasten; ab Etappe 1 *ñ á é í ó ú ü ¿ ¡*) |

## Lektionsablauf (`engine/lessonPlan.ts`)

`buildLessonPlan(lesson, seed, finalAttempt)` erzeugt die Schritte:
Einführung → Wortkarten → Wortübersicht → (kurzer Wiedererkennungsblock) → Erklärungen → Übungsblöcke à 5 → Wiederholung → Abschlusskontrolle → Zusammenfassung.

- Automatische Wortübungen (`engine/generate.ts`): Wort→Bedeutung, Bedeutung→Wort, Bild→Wort, Wort→Bild, Richtig/Falsch, Zuordnen, Buchstaben, Artikel.
- **Ablenker** stammen nur aus Wörtern, die bis zu dieser Lektion eingeführt wurden, bevorzugt aus derselben Kategorie. Ausgeschlossen sind Wörter derselben Synonymgruppe und Wörter mit überschneidender Bedeutung (z. B. *buenos días* / *buenas tardes*, beide „guten Tag“).
- Reihenfolge: vom Wiedererkennen zum Zuordnen/Übersetzen zum Bilden.
- **Deterministisch:** Der Ablauf hängt nur vom Startwert ab. Der Startwert wird gespeichert, deshalb geht eine unterbrochene Lektion genau an derselben Aufgabe weiter.

Im Block wird eine falsche Antwort einmal hinten wieder eingereiht. In der Abschlusskontrolle gibt es keine Wiederholung; gewertet werden die ersten Versuche, ab 75 % ist die Lektion abgeschlossen.

## Wiederholungssystem (`engine/srs.ts`)

Jedes Wort (`w:<id>`) und jede Fähigkeit (`s:<id>`) hat Statistik und einen Leitner-Kasten 0–6 (Abstände 0, 1, 3, 7, 14, 30, 60 Tage).

- Erste richtige Antwort: Kasten 1, fällig morgen.
- Beförderung nur, wenn das Element fällig ist **und** heute noch nicht befördert wurde.
- Falsche Antwort: Kasten −2 (mindestens 1), sofort fällig. Die nächste richtige Antwort plant nur „morgen“, befördert aber nicht.
- Status: **Neu** (nie geübt), **Wird gelernt** (Kasten 1–2), **Wiederholen** (fällig oder letzter Versuch falsch), **Gelernt** (Kasten ≥ 3, also an mindestens drei Tagen richtig), **Gefestigt** (Kasten ≥ 5).

## Wiederholungen und Tests (`engine/sessions.ts`)

Als „bearbeitet“ gilt eine Lektion, die abgeschlossen ist oder in der die Übungen erreicht wurden. Nur diese Lektionen liefern Aufgaben – auch die Ablenker kommen nur aus ihren Wörtern.

- **Wiederholen:** `due`, `mistakes`, `words`, `grammar`, `random`, `level`/`chapter`/`topic`/`lesson`. Falsche Antworten werden einmal wiederholt.
- **Test machen:** `all`, `level`, `chapter`, `topic`, `vocab`, `grammar`, `mistakes`, `random`. Gleichmäßige Verteilung auf die Lektionen, etwa halb geschriebene Aufgaben und halb Wortaufgaben, keine langen Folgen derselben Aufgabenart. Jeder Test wird neu zusammengestellt.
- **Ergebnis:** richtig/falsch, Prozent, Auswertung je Lektion und Bereich, Vergleich mit dem letzten Test derselben Art, Empfehlungen.

## Anhören (`ui/speech.ts`, `ui/Speak.tsx`)

- Vorgelesen wird mit der **eingebauten Sprachausgabe des Geräts** (Web Speech API): kein Server, kein Schlüssel, keine Kosten, kein Mikrofon, keine Aufnahme.
- `speechText()` bildet den Vorlesetext (Artikel + Wort, ohne Platzhalter und Markierungen). `tests/speech.test.ts` prüft das für alle Wörter und Beispielsätze.
- **Stimmenwahl:** Zurzeit noch wie in der Vorlage `pickGermanVoice()` (nur `de-*`). **Etappe 1:** spanische Stimme, `es-ES` bevorzugt (auf dem iPhone z. B. Mónica oder Jorge); andere `es-*`-Stimmen (es-MX, es-US) nur als Ersatz mit Hinweis; ohne spanische Stimme ein deutscher Hinweis statt falscher Aussprache.
- Knöpfe: Wortkarte, Wortübersicht, Zusammenfassung, Wortliste, Beispielsätze in den Erklärungen und auf den Themenseiten. **Nicht** in Übungen – Hören ist nie Voraussetzung.

## Theoriebereich „Grammatik erklärt“ (`content/theory/`, `pages/TheoryPages.tsx`)

- **Daten:** `types.ts` beschreibt eine Themenseite (`TheoryTopic`): Gruppe, Stufe (`Einstieg` bis `B2`), Titel, spanischer Fachbegriff, Kurzfassung, Abschnitte aus Bausteinen (Absatz, Beispiele, Tabelle, Schritte, Liste, Gegenüberstellung, typische Fehler, Regel-/Tipp-/Achtung-Kasten), Verweise (`confuse`), Lektionen (`lessons`), Zusatzwörter (`known`) und Suchwörter. Eine Datei je Gruppe, Reihenfolge in `topics.ts`, Gruppen und empfohlene Reihenfolge (`THEORY_PATH`) in `index.ts`.
- **Zurzeit:** 2 Platzhalter-Seiten in den Gruppen „Verben“ und „Alltag“. Die übrigen Gruppen aus dem Bauauftrag (Satzbau, Zeiten, Fragen, Nomen und Pronomen, Ergänzungen, Präpositionen, Adjektive und Adverbien, Nebensätze, Modi und Stil) kommen mit ihren Seiten in Etappe 8 dazu.
- **Laden:** `loadTheory()` lädt `topics.ts` per `import()` als eigenes Paket, erst beim ersten Öffnen eines Themas oder einer Lektion mit Themenverweis. Der Service Worker speichert es vorab.
- **Farbrollen:** In spanischen Texten markiert `[v:…]` usw. das Satzglied (`engine/text.ts`). Die Farblegende zeigt nur die Farben, die auf der Seite vorkommen. In Satzbau-Tabellen bekommt ein Baustein, der ganz aus einer Rolle besteht, deren Farbe. **Etappe 1:** Rollen für Spanisch (Verb, Subjekt, direktes Objekt, indirektes Objekt, Zeit/Ort/Art, Konjunktion/Fragewort, Verneinung), die Genitiv-Rolle entfällt, Legende auf Deutsch.
- **Reihenfolgen:** `sortTopics(topics, sort)` liefert die Themen als empfohlene Reihenfolge, nach Stufe oder nach Gruppe. Die Wahl steht in den Einstellungen (`settings.konuSira`), bleibt also gespeichert; „Vorheriges / Nächstes Thema“ folgt ihr.
- **Seiten:** Themenliste mit Suche und Themenseite mit Kurzfassung, Farblegende, Inhaltsverzeichnis, Abschnitten, Verwechslungen, Lektionen sowie vorherigem und nächstem Thema. Aus einer Lektion geöffnet, führt „Zurück zur Lektion“ wieder dorthin.

## Lernstand (`store/`)

`useProgress` (zustand + `persist`) speichert unter dem Schlüssel `ich-lerne-spanisch` in `localStorage`: Einstellungen, letzte Position, Stand je Lektion (inkl. laufendem Durchgang), Statistik je Wort/Fähigkeit, Fehlerliste (max. 150), Testergebnisse (max. 60), Tagesaktivität (max. 400 Tage) und eine laufende Wiederholung/Test.

Jede Antwort wird **sofort** gespeichert. Ist der Speicher nicht verfügbar (z. B. privater Modus), zeigt die Startseite eine Warnung.

**Sicherung** (`store/backup.ts`): JSON mit Kennung `ich-lerne-spanisch`, Format 1, Dateiname `spanisch-lernstand-JJJJ-MM-TT.json`. Export über das Teilen-Menü, Download oder als kopierbarer Text; Import aus Datei oder Text, mit Prüfung und Bestätigung. Sicherungen der Vorlage werden abgelehnt (andere Kennung).

## Routing und Veröffentlichung

- Hash-Routen wie in der Vorlage (`#/`, `#/dersler`, `#/dersler/<stufe>`, `#/bolum/<kapitel>`, `#/ders/<lektion>`, `#/tekrar`, `#/test`, `#/konular`, `#/konular/<thema>`, `#/ogrendiklerim`, `#/ayarlar`, `#/yardim` …). Unbekannte Adressen zeigen eine Seite mit Weg zurück.
- „Zurück“ führt immer zur logischen übergeordneten Seite (nicht zur Browser-Historie), damit es auch in der installierten iPhone-App funktioniert.
- Vite-`base` = `/spanisch-lernen/`. Der Service Worker speichert alle Dateien vorab; neue Versionen werden im Hintergrund geladen und aktiviert.

## Sprachabhängige Stellen (Etappe 1)

| Bereich | Vorlage (zurzeit) | Ziel |
|---|---|---|
| Artikel (`content/types.ts`, `ui/kit.tsx`) | der / die / das in Blau / Rot / Grün | *el / la* (Mehrzahl *los / las*) in Blau / Rot |
| Artikel-Übung (`engine/generate.ts`) | 3 Optionen | 2 Optionen (*el / la*), Ausnahmen gesondert üben |
| Sondertasten beim Tippen (`ExerciseView.tsx`) | ä ö ü ß | *ñ á é í ó ú ü ¿ ¡* (und Großbuchstaben) |
| Vergleich beim Tippen (`engine/text.ts`) | Groß/Klein egal, ä→ae, ß→ss | Groß/Klein egal; fehlende Akzente richtig mit Hinweis; *ñ ≠ n*; *¿ ¡* optional |
| Satzzeichen, Satzbausteine (`engine/text.ts`) | — | *¿ ¡* ergänzen; *¿…?* und *¡…!* gehören außen an den Satz |
| Vorlesen (`ui/speech.ts`) | deutsche Stimme | spanische Stimme, es-ES bevorzugt |
| Suche (Theorie, Wortliste) | türkische Buchstaben angleichen | Akzente, ñ, ä/ö/ü/ß angleichen |
| Farbrollen | mit Genitiv | ohne Genitiv, direktes/indirektes Objekt |

## Qualitätssicherung

- `tests/content.test.ts`: Struktur, eindeutige IDs, gültige Aufgaben, **nur bekannte spanische Wörter je Lektion**, keine spanischen Aufgabenstellungen, Artikel bei Nomen, Aussprachehilfe im Einstieg, 15–60 Übungen, keine doppelten Wörter und Bilder, Aufbau (Gegensatzpaare, Wechsel von Wort- und Grammatiklektionen).
- `tests/theory.test.ts`: jede Themenseite ausführlich, saubere Markierungen, gültige Gruppen, Stufen, Verweise und Lektionen, nur bis zur Stufe eingeführte Wörter; empfohlene Reihenfolge vollständig, Stufen werden nie wieder leichter.
- `tests/speech.test.ts`: Vorlesetexte aller Wörter und Beispielsätze, Stimmenwahl.
- `tests/engine.test.ts`: Wiederholungssystem, Text-Hilfen, Generatoren, Lektionsablauf, Wiederholung/Test nur aus bearbeiteten Inhalten, Speicherlogik, Sicherung.
- `e2e/app.test.cjs`: Browser-Tests (Chromium mit iPhone-13-Emulation) gegen den E2E-Build (`--mode e2e`), in dem richtige Antworten als `data-correct` markiert sind. Der Produktions-Build enthält diese Markierungen nicht.

## Bekannte Grenzen

- Getestet wurde in Chromium mit iPhone-Emulation, nicht in echtem Safari/WebKit. Auf echten iPhones bitte einmal durchklicken.
- Die Aussprachehilfe ist eine **ungefähre** Lesehilfe in deutschen Buchstaben, keine exakte Lautschrift.
- Klang der Vorlesestimme hängt vom Gerät ab. Im Test-Chromium gibt es keine Stimmen; die Browser-Tests bilden die Sprachausgabe nach.
- Bilder sind Emojis; ihr Aussehen hängt vom Betriebssystem ab.
- iOS kann Daten von Websites, die lange nicht geöffnet wurden, löschen. Als Home-Bildschirm-App ist das deutlich seltener. Regelmäßige Sicherung wird empfohlen.
- Satzbausteine prüfen die Reihenfolge des Hauptsatzes; alternative Wortstellungen werden nur akzeptiert, wenn sie in der Aufgabe hinterlegt sind.
