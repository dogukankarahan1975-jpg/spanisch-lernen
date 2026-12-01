# Architektur

Die Technik ist 1:1 die der Vorlage „Almanca Öğreniyorum“ (`deutsch-lernen`, Version 2.11.0). Dieses Dokument beschreibt sie für „Ich lerne Spanisch“ und nennt die Stellen, die sich durch die neue Lernsprache ändern.

> **Stand 1.2.0 (Etappe 2, Einstieg fertig; Technik seit 1.1.0):** Code und Abläufe sind übernommen, die Identität ist geändert, die Oberfläche ist deutsch, die Felder heißen `es`/`de`/`aus`, und alle sprachabhängigen Stellen (Artikel, Mehrzahl, Adjektive, Verbformen, Tippen, Satzbau, Vorlesen, Suche, Farbrollen) folgen den spanischen Regeln – siehe Abschnitt „Sprachabhängige Stellen“.

## Überblick

| Schicht | Ordner | Aufgabe |
|---|---|---|
| Inhalte | `src/content/` | Stufen, Kapitel, Unterkapitel, Lektionen, Wörter, Übungen – reine Daten, getrennt von der Oberfläche |
| Lernlogik | `src/engine/` | Lektionsablauf, automatische Wortübungen, Wiederholungssystem, Wiederholungen und Tests, Auswertungen |
| Lernstand | `src/store/` | Zustand (zustand) mit sofortiger Speicherung in `localStorage`, Sicherung |
| Oberfläche | `src/pages/`, `src/components/`, `src/ui/` | Seiten, Übungskomponenten, Designsystem |
| Theorie | `src/content/theory/` | Themenseiten „Grammatik erklärt“ – Daten wie die Lektionen, als eigenes Paket |
| Routing | `src/router.ts` | Kleiner Hash-Router (`#/kurs/…`) |
| PWA | `vite.config.ts` | Manifest, Service Worker (Workbox, Vorab-Cache aller Dateien) |

Technik: React 19, TypeScript (strict), Vite 8, Tailwind CSS 4, zustand 5, vite-plugin-pwa (Workbox), Vitest, Playwright, GitHub Actions, GitHub Pages. Keine Laufzeit-Abhängigkeit von externen Diensten, keine Schlüssel, keine KI-Dienste.

## Identität

| Stelle | Wert |
|---|---|
| Name (Manifest, `index.html`, Titel) | Ich lerne Spanisch |
| Kurzname (Home-Bildschirm) | Spanisch |
| Beschreibung | Spanisch von Anfang an – mit Erklärungen auf Deutsch. |
| `package.json` | `ich-lerne-spanisch`, Version 1.2.0 |
| Vite `base` / Pages-Pfad | `/spanisch-lernen/` (über `BASE_PATH` änderbar) |
| Speicherschlüssel (`STORAGE_KEY`), Kennung der Sicherung (`BACKUP_APP`) | `ich-lerne-spanisch` |
| Sprache der Seite (`<html lang>`, Manifest) | `de` |
| Sprache der Lerntexte (`lang`-Attribut) | `es` |
| Ladeanzeige | „Wird geladen …“ |
| Icons | `scripts/make-icons.mjs`: „ES“ mit Tilde (wie beim ñ), Farben wie die Vorlage |

**Gleicher Ursprung wie die Vorlage:** Beide Apps liegen unter `https://dogukankarahan1975-jpg.github.io/`. Sie stören sich nicht: Der Lernstand liegt unter verschiedenen Schlüsseln (`ich-lerne-spanisch` / `almanca-ogreniyorum`), die Service Worker haben verschiedene Bereiche (`/spanisch-lernen/` / `/deutsch-lernen/`), und die Vorab-Caches tragen den Bereich im Namen. Die Aufräum-Funktion der Vorlage für deren alte 1.x-Caches wurde nicht übernommen – sie würde fremde Caches berühren.

## Inhalte als Daten

`src/content/types.ts` beschreibt alle Inhalte. Eine Lektion (`LessonInput`) enthält:

- `words`: neue Wörter (spanischer Lerntext `es`, Artikel `art`, weiblich mit *el* `fem`, Mehrzahl `pl`, weibliche Adjektivform `f`, deutsche Bedeutung `de`, Aussprachehilfe `aus`, Bild/Farbe, Beispiel, Hinweis, Formen, Kategorie, Synonymgruppe)
- `skills`: die Fähigkeiten der Lektion (Typ `grammar`, `vocab`, `letters`, `reading`, `communication`)
- `explain`: Erklärkarten (Text, Beispiele, Deutsch↔Spanisch-Paare, Buchstabenkarten, Tabellen, Tipp, typischer Fehler). Tabellen zeigt `src/components/ExplainTable.tsx`: Passt eine Tabelle nicht in die Bildschirmbreite (z. B. bei sehr großer Schrift), erscheinen ihre Zeilen als Karten untereinander; Satzbau-Tabellen (`layout: 'slots'`) erscheinen als Satz aus beschrifteten Bausteinen.
- `practice`, `review`, `test`: geschriebene Aufgaben für Übung, Wiederholung und Abschlusskontrolle/Tests
- `summary`, `reuse` (frühere Wörter, die wieder geübt werden), `known` (zusätzlich eingeführte Formen), `gen` (Optionen für automatische Übungen)

**Feldnamen:** Die Felder heißen nach ihrer Sprache: `es` ist der spanische Lerntext, `de` die deutsche Bedeutung oder Erklärung, `aus` die Aussprachehilfe; die Text-Komponenten heißen `Es` (Lerntext, `lang="es"`) und `De` (Erklärtext). Umbenannt wurde in Etappe 1 in dieser Reihenfolge: erst alles Lernsprachliche der Vorlage (`de`) auf `es`, dann `tr` auf `de`, `ok` auf `aus`.

Geplante Lektionen (`PlannedLesson`) haben nur Titel, Ziel und Stichpunkte. Sie werden angezeigt („Diese Lektion wird gerade geschrieben“), aber nie als gelernt gezählt und nie in Tests verwendet. Zurzeit hat jede Stufe von A2 bis B2 eine solche Lektion mit den geplanten Themen.

Schreibhilfen (`src/content/helpers.ts`): `noun`, `verb`, `adj`, `phrase` … für Wörter; `gap`, `meaning`, `translate`, `situation`, `compare`, `fix`, `pick`, `order`, `err`, `tf`, `match`, `spell`, `typeIn`, `read` für Aufgaben. `conj('tener', 'tengo', 'tiene')` liefert die Präsensformen eines Verbs für `forms` und `known` (tú und ellos aus der él-Form, nosotros und vosotros nach der Regel, bei reflexiven Verben mit den Pronomen).

Aufbau einer Stufe am Beispiel A1: Jedes Kapitel steht in einer eigenen Datei (`src/content/levels/a1/ch1.ts` … `ch13.ts`) mit seinen Grammatiklektionen (`A1_CHn`) und seinen Wortlektionen (`A1_CHn_VOCAB`, IDs `a1-k-…`). `index.ts` verteilt die Wortlektionen mit `withVocab` in die Kapitel; die Gesamtwiederholung im letzten Unterkapitel bleibt am Ende.

### Wortschatzlektionen (`src/content/vocab.ts`)

Wortschatzlektionen werden aus Wörtern mit Beispielsatz erzeugt (Erklärtabellen, Lückensätze, Satzverständnis, Satzbau; die übrigen Wortübungen erzeugt die Engine). `withVocab(chapter, byChapter)` verteilt sie gleichmäßig zwischen die Grammatiklektionen eines Kapitels (Wortlektion *j* folgt auf Grammatiklektion ⌊(j + ½) · G / W⌋); `after` legt fest, nach welcher Grammatiklektion eine Wortlektion frühestens kommt.

Wörter werden mit `N` (Nomen), `V` (Verb mit *yo*- und *él*-Form), `A` (Adjektiv), `D`, `P`, `O` angegeben. Die Erklärkarten entstehen automatisch:

- **Nomen: Artikel und Mehrzahl** – Einzahl mit *el/la*, Mehrzahl mit *los/las*; Ausnahmen (*el día*, *la mano*) und weibliche Nomen mit *el* (*el agua → las aguas*) stehen im Achtung-Kasten.
- **Verben** – Tabelle **Verb · yo · él/ella · Bedeutung**, ab A2 mit Perfecto (*he hablado*, reflexiv *me he levantado*), ab B1 mit Indefinido (*hablé*). Was von der Regel abweicht, ist markiert: Stammwechsel *qu{ie}ro, p{ue}do, p{i}do, j{ue}go* und unregelmäßige *yo*-Formen *ten{g}o, ha{g}o, sal{g}o, cono{z}co*. Reflexive Verben auf *-se* bekommen einen Hinweis (*levantarse → me levanto*).
- **Adjektive passen sich an** – männlich, weiblich, Mehrzahl (*rojo/roja/rojos/rojas*, *grande/grandes*, *azul/azules*, *trabajador/trabajadora*).

Die Regeln dafür stehen in `src/content/spanish.ts`: Betonung und Silbenkerne, Mehrzahl (*-s* nach Vokal, *-es* nach Konsonant, *z → ces*, Akzentwechsel *canción → canciones*, *joven → jóvenes*, unveränderlich *el lunes → los lunes*), Artikel-Ausnahmen, Adjektivformen, regelmäßiges Präsens, Partizip (mit Liste der unregelmäßigen: *hecho, dicho, visto, escrito, puesto, vuelto, abierto, roto, muerto* und Zusammensetzungen), Indefinido (mit *-qué/-gué/-cé*, *-yó/-yeron* und starken Formen aus den Angaben). Was keine Regel abdeckt, gibt die Lektion an (`pl`, `f`, `part`, `indef`). Alle Formen, die eine Karte zeigt, gelten für die Inhaltsprüfung als eingeführt (`forms`).

### Stufen-Pakete und Laden beim Start

Jede Stufe ist ein eigenes Paket: `src/content/levels/index.ts` listet sie als `import()`-Aufrufe (`LEVEL_LOADERS`), Vite baut daraus je Stufe eine eigene Datei (`einstieg-….js`, `a1-….js`, `a2-….js`, `b1-….js`, `b1p-….js`, `b2-….js`). Die Stufen-Dateien hängen nur von den kleinen Schreibhilfen ab, nicht vom übrigen App-Code.

- `main.tsx` ruft beim Start `loadContent()` auf: alle Stufen-Pakete werden **gleichzeitig** geladen, danach baut `registerLevels()` die Registry auf, und erst dann erscheint die App. Bis dahin bleibt „Wird geladen …“ aus `index.html` stehen. Deshalb bleiben alle Nachschlage-Funktionen (`lessonById`, `wordsUpTo` …) synchron.
- Schlägt das Laden fehl (erster Start ohne Internet, Verbindung bricht ab), erscheint „Die Lektionen konnten nicht geladen werden.“ mit dem Knopf „Erneut versuchen“. Der Lernstand ist davon nicht betroffen.
- Ändert sich nur der Inhalt einer Stufe, bekommen nur deren Datei und die kleine Startdatei einen neuen Namen; der Service Worker lädt nur diese neu.
- Die Unit-Tests laden die Inhalte genauso (`tests/setup.ts`).

### Übungsarten

| Art (`kind`) | Darstellung |
|---|---|
| `choice` | Auswahl – Bedeutung, Übersetzung, Lückentext, Situation, Dialog, Lesetext, Sätze vergleichen, Satz korrigieren, Bild ↔ Wort |
| `tf` | Richtig/Falsch (Bild oder deutsche Bedeutung gegenüber spanischem Satz) |
| `match` | Paare zuordnen (Wort ↔ Bedeutung, Wort ↔ Bild, Person ↔ Verbform) |
| `order` | Satzbausteine ordnen; *¿* und *¡* stehen fest am Satzanfang, *?* und *!* am Ende – sie sind keine Bausteine |
| `error` | Falsches Wort im Satz antippen, danach die Korrektur sehen |
| `spell` | Wort aus Buchstaben legen |
| `type` | Wort eintippen, mit Sondertasten *ñ á é í ó ú ü ¿ ¡* und ⇧ für Großbuchstaben. Vergleich (`compareTyped`): Groß/Klein egal; fehlende oder falsche Akzente gelten als richtig, mit Hinweis („Richtig! Achte auf den Akzent: „tú“.“); *ñ* ist ein eigener Buchstabe (*año ≠ ano*); *¿ ¡* und Satzzeichen am Ende sind freiwillig |

## Lektionsablauf (`engine/lessonPlan.ts`)

`buildLessonPlan(lesson, seed, finalAttempt)` erzeugt die Schritte:
Einführung → Wortkarten → Wortübersicht → (kurzer Wiedererkennungsblock) → Erklärungen → Übungsblöcke à 5 → Wiederholung → Abschlusskontrolle → Zusammenfassung.

- Automatische Wortübungen (`engine/generate.ts`): Wort→Bedeutung, Bedeutung→Wort, Bild→Wort, Wort→Bild, Richtig/Falsch, Zuordnen, Buchstaben, Artikel.
- **Artikel-Übung:** zwei Optionen *el / la* in fester Reihenfolge, mit Erklärung (Regel *-o* meist männlich, *-a* meist weiblich, oder die Ausnahme). Mit `gen.article` werden die ersten Nomen einer Lektion geübt und zusätzlich **jede Ausnahme** (*el día, el mapa, el problema, el idioma, la mano, la foto, la moto, la radio, el agua, el aula* …). Wortlektionen schalten die Artikel-Übung ab drei Nomen ein und immer, wenn eine Ausnahme dabei ist. Ohne `gen.article` gibt es keine Artikel-Übung – so wird im Einstieg nichts abgefragt, bevor die Artikel erklärt sind.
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
- **Stimmenwahl** (`pickSpanishVoice()`): nur spanische Stimmen (`es`, `es-*`; Katalanisch, Baskisch, Galicisch zählen nicht). Stimmen aus Spanien (`es-ES`) stehen **immer** vor allen anderen; danach zählen bessere Qualität („Enhanced“, „Premium“), bekannte gute Stimmen (Mónica, Jorge …) und Stimmen auf dem Gerät; Spaßstimmen kommen zuletzt. Gibt es nur andere spanische Stimmen (es-MX, es-US …), liest eine davon vor, und einmal je Sitzung erscheint ein Hinweis (`ok-fallback`). Gibt es gar keine spanische Stimme, wird nichts vorgelesen – mit einem deutschen Hinweis, wie man eine lädt. Tempo: normal 0,9, langsam 0,6.
- **Stimme testen** (Einstellungen): liest „¡Hola! Aprendo español.“ vor und zeigt die benutzte Stimme, die spanischen Stimmen des Geräts und – falls nötig – den Weg zur Stimme aus Spanien (iPhone: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Spanisch (Spanien)).
- Knöpfe: Wortkarte, Wortübersicht, Zusammenfassung, Wortliste, Beispielsätze in den Erklärungen und auf den Themenseiten. **Nicht** in Übungen – Hören ist nie Voraussetzung.

## Theoriebereich „Grammatik erklärt“ (`content/theory/`, `pages/TheoryPages.tsx`)

- **Daten:** `types.ts` beschreibt eine Themenseite (`TheoryTopic`): Gruppe, Stufe (`Einstieg` bis `B2`), Titel, spanischer Fachbegriff, Kurzfassung, Abschnitte aus Bausteinen (Absatz, Beispiele, Tabelle, Schritte, Liste, Gegenüberstellung, typische Fehler, Regel-/Tipp-/Achtung-Kasten), Verweise (`confuse`), Lektionen (`lessons`), Zusatzwörter (`known`) und Suchwörter. Eine Datei je Gruppe, Reihenfolge in `topics.ts`, Gruppen und empfohlene Reihenfolge (`THEORY_PATH`) in `index.ts`.
- **Zurzeit:** 2 Platzhalter-Seiten in den Gruppen „Verben“ und „Alltag“. Die übrigen Gruppen aus dem Bauauftrag (Satzbau, Zeiten, Fragen, Nomen und Pronomen, Ergänzungen, Präpositionen, Adjektive und Adverbien, Nebensätze, Modi und Stil) kommen mit ihren Seiten in Etappe 8 dazu.
- **Laden:** `loadTheory()` lädt `topics.ts` per `import()` als eigenes Paket, erst beim ersten Öffnen eines Themas oder einer Lektion mit Themenverweis. Der Service Worker speichert es vorab.
- **Farbrollen:** In spanischen Texten markiert `[v:…]` usw. das Satzglied (`engine/text.ts`): Verb, Subjekt, direktes Objekt (*complemento directo*: wen? was?), indirektes Objekt (*complemento indirecto*: wem?), Zeit/Ort/Art, Konjunktion/Fragewort, Verneinung. Eine Genitiv-Rolle gibt es nicht, weil Spanisch keine Fälle hat. Die deutsche Farblegende zeigt nur die Farben, die auf der Seite vorkommen. In Satzbau-Tabellen bekommt ein Baustein, der ganz aus einer Rolle besteht, deren Farbe.
- **Reihenfolgen:** `sortTopics(topics, sort)` liefert die Themen als empfohlene Reihenfolge (`empfohlen`), nach Stufe (`schwierigkeit`) oder nach Gruppe (`gruppen`). Die Wahl steht in den Einstellungen (`settings.themenSortierung`), bleibt also gespeichert; „Vorheriges / Nächstes Thema“ folgt ihr.
- **Suche** (Themen und Wortliste, `foldText`): Groß/Klein egal, Akzente und *ñ* wie einfache Buchstaben (*cancion* findet *canción*), ebenso *ä/ö/ü/ß*.
- **Seiten:** Themenliste mit Suche und Themenseite mit Kurzfassung, Farblegende, Inhaltsverzeichnis, Abschnitten, Verwechslungen, Lektionen sowie vorherigem und nächstem Thema. Aus einer Lektion geöffnet, führt „Zurück zur Lektion“ wieder dorthin.

## Lernstand (`store/`)

`useProgress` (zustand + `persist`) speichert unter dem Schlüssel `ich-lerne-spanisch` in `localStorage`: Einstellungen (`font`, `aussprachehilfe`, `anhoeren`, `tempo` = `normal`/`langsam`, `themenSortierung`; `readSettings()` prüft sie beim Laden und übernimmt die Namen aus 1.0.0), letzte Position, Stand je Lektion (inkl. laufendem Durchgang), Statistik je Wort/Fähigkeit, Fehlerliste (max. 150), Testergebnisse (max. 60), Tagesaktivität (max. 400 Tage) und eine laufende Wiederholung/Test.

Jede Antwort wird **sofort** gespeichert. Ist der Speicher nicht verfügbar (z. B. privater Modus), zeigt die Startseite eine Warnung.

**Sicherung** (`store/backup.ts`): JSON mit Kennung `ich-lerne-spanisch`, Format 1, Dateiname `spanisch-lernstand-JJJJ-MM-TT.json`. Export über das Teilen-Menü, Download oder als kopierbarer Text; Import aus Datei oder Text, mit Prüfung und Bestätigung. Sicherungen der Vorlage werden abgelehnt (andere Kennung).

## Routing und Veröffentlichung

- Hash-Routen mit deutschen Namen (`#/`, `#/kurs`, `#/kurs/<stufe>`, `#/kapitel/<kapitel>`, `#/lektion/<lektion>`, `#/wiederholen`, `#/wiederholen/sitzung`, `#/test`, `#/test/sitzung`, `#/test/ergebnis/<id>`, `#/grammatik`, `#/grammatik/<thema>?lektion=<lektion>`, `#/lernstand`, `#/lernstand/woerter`, `#/einstellungen`, `#/hilfe`). Unbekannte Adressen zeigen „Seite nicht gefunden“ mit Weg zurück.
- „Zurück“ führt immer zur logischen übergeordneten Seite (nicht zur Browser-Historie), damit es auch in der installierten iPhone-App funktioniert.
- Vite-`base` = `/spanisch-lernen/`. Der Service Worker speichert alle Dateien vorab; neue Versionen werden im Hintergrund geladen und aktiviert.

## Sprachabhängige Stellen (umgesetzt in Etappe 1)

| Bereich | Vorlage | Jetzt |
|---|---|---|
| Artikel (`content/types.ts`, `ui/kit.tsx`) | der / die / das in Blau / Rot / Grün | *el / la* (Mehrzahl *los / las*) in Blau / Rot (Farb-Tokens `--color-el`, `--color-la`) |
| Artikel-Übung (`engine/generate.ts`) | 3 Optionen | 2 Optionen (*el / la*), Ausnahmen werden bei jeder Artikel-Übung zusätzlich geübt und erklärt |
| Mehrzahl (`content/spanish.ts`) | deutsche Pluralformen | spanische Regeln, auf Wortkarten ab A1 mit *los/las* |
| Verbformen (`content/vocab.ts`) | *ich / er* + Perfekt | *yo · él/ella*, ab A2 Perfecto, ab B1 Indefinido, *-se*, Markierungen |
| Adjektive (`content/spanish.ts`, Wortkarte ab A1) | deutsche Endungen | *-o/-a/-os/-as*, *-e/-es*, Konsonant + *-es*, *-or → -ora* |
| Aussprachehilfe | türkische Buchstaben | deutsche Buchstaben, Silben mit Bindestrich, betonte Silbe groß; Regeln in der Hilfe, Format von der Inhaltsprüfung geprüft |
| Sondertasten beim Tippen (`ExerciseView.tsx`) | ä ö ü ß | *ñ á é í ó ú ü ¿ ¡* und ⇧ für *Ñ Á É Í Ó Ú* |
| Vergleich beim Tippen (`engine/text.ts`) | Groß/Klein egal, ä→ae, ß→ss | Groß/Klein egal; fehlende Akzente richtig mit Hinweis; *ñ ≠ n*; *¿ ¡* freiwillig |
| Satzzeichen, Satzbausteine (`engine/text.ts`) | — | *¿ ¡* ergänzt; *¿…?* und *¡…!* stehen außen am Satz |
| Vorlesen (`ui/speech.ts`) | deutsche Stimme | spanische Stimme, es-ES bevorzugt, Ersatz mit Hinweis |
| Suche (Theorie, Wortliste) | türkische Buchstaben angleichen | Akzente, ñ, ä/ö/ü/ß angleichen |
| Farbrollen | mit Genitiv | ohne Genitiv, direktes/indirektes Objekt |

**Deutsche Oberfläche und lange Wörter:** Deutsche Wörter sind oft lang („Tageswiederholung“, „Abschlusskontrolle“). Kopfzeilen-Knöpfe zeigen bei großer Schrift nur ihr Symbol (der Name bleibt für Screenreader), „Zurück“ und „Erklärung“ brechen nie um, und deutscher Text wird mit Silbentrennung umbrochen (`hyphens: auto`, Seitensprache `de`). Spanischer Lerntext wird nicht getrennt, damit kein Trennstrich wie ein Teil des Wortes aussieht. Eine Aussprachehilfe wie [KE-so] bricht nie am Bindestrich um – weder auf der Wortkarte noch im Fließtext.

## Qualitätssicherung

- `tests/content.test.ts`: Struktur, eindeutige IDs, gültige Aufgaben, **nur bekannte spanische Wörter je Lektion** (mit Konjugation, Mehrzahl, Adjektivformen, Pronomen – siehe `tests/known.ts`), deutsche Aufgabenstellungen (keine spanischen, keine türkischen Reste), Artikel *el/la* bei jedem Nomen, Aussprachehilfe in Einstieg und A1 im richtigen Format, *¿…?* und *¡…!* in spanischen Fragen und Ausrufen, 15–60 Übungen, keine doppelten Wörter und Bilder, Aufbau (Gegensatzpaare, Wechsel von Wort- und Grammatiklektionen).
- `tests/spanish.test.ts`: Betonung, Mehrzahl, Artikel-Ausnahmen, Adjektivformen, Verbformen (Präsens, Partizip, Indefinido, Markierungen) und die Erklärkarten der Wortlektionen.
- `tests/theory.test.ts`: jede Themenseite ausführlich, saubere Markierungen, gültige Gruppen, Stufen, Verweise und Lektionen, nur bis zur Stufe eingeführte Wörter; empfohlene Reihenfolge vollständig, Stufen werden nie wieder leichter.
- `tests/speech.test.ts`: Vorlesetexte aller Wörter und Beispielsätze, Stimmenwahl (es-ES vor allem anderen, Ersatz, nie nicht-spanisch) und `speak()` mit nachgebildeten Stimmen.
- `tests/engine.test.ts`: Wiederholungssystem, Text-Hilfen, Generatoren, Lektionsablauf, Wiederholung/Test nur aus bearbeiteten Inhalten, Speicherlogik, Sicherung.
- `e2e/app.test.cjs`: Browser-Tests (Chromium mit iPhone-13-Emulation) gegen den E2E-Build (`--mode e2e`), in dem richtige Antworten als `data-correct` markiert sind. Der Produktions-Build enthält diese Markierungen nicht.

## Bekannte Grenzen

- Getestet wurde in Chromium mit iPhone-Emulation, nicht in echtem Safari/WebKit. Auf echten iPhones bitte einmal durchklicken.
- Die Aussprachehilfe ist eine **ungefähre** Lesehilfe in deutschen Buchstaben, keine exakte Lautschrift.
- Klang der Vorlesestimme hängt vom Gerät ab. Im Test-Chromium gibt es keine Stimmen; die Browser-Tests bilden die Sprachausgabe nach.
- Bilder sind Emojis; ihr Aussehen hängt vom Betriebssystem ab.
- iOS kann Daten von Websites, die lange nicht geöffnet wurden, löschen. Als Home-Bildschirm-App ist das deutlich seltener. Regelmäßige Sicherung wird empfohlen.
- Satzbausteine prüfen die Reihenfolge des Hauptsatzes; alternative Wortstellungen werden nur akzeptiert, wenn sie in der Aufgabe hinterlegt sind.
