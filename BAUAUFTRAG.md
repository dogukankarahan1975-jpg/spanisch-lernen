# Bauauftrag: „Ich lerne Spanisch“

Eine Spanisch-Lern-App für Deutschsprachige. Sie ist **1:1 dieselbe App** wie „Almanca Öğreniyorum“ (Deutsch für Türkischsprachige). Anders sind nur die **Sprache der Oberfläche** (Deutsch statt Türkisch) und die **Lernsprache** (europäisches Spanisch statt Deutsch). Alles andere bleibt zu 100 % gleich.

> **Für die Claude-Sitzung, die das baut:** Lies dieses Dokument vollständig, bevor du anfängst. Es ist die verbindliche Grundlage. Wo es etwas offenlässt, gilt: **so machen wie in der Vorlage.**

---

## 0. Kurzfassung

| | |
|---|---|
| **Vorlage** | `dogukankarahan1975-jpg/deutsch-lernen` (öffentlich, Version 2.11.0 oder neuer). **Nur lesen, dort niemals etwas ändern, committen oder pushen.** |
| **Neues Projekt** | dieses Repository (`spanisch-lernen`) |
| **App-Name** | „Ich lerne Spanisch“ (Kurzname auf dem Home-Bildschirm: „Spanisch“) |
| **Lernende** | Erwachsene mit Muttersprache Deutsch, ohne Spanisch-Vorkenntnisse |
| **Oberfläche** | einfaches, klares Deutsch |
| **Lernsprache** | **europäisches Spanisch (Spanien, castellano)** – mit *vosotros*, Wortschatz aus Spanien, Aussprache mit *z/ce/ci* wie englisches „th“ |
| **Stufen** | Einstieg (unter A1), A1, A2, B1, B1+, B2 – wie in der Vorlage |
| **Technik** | genau wie die Vorlage: React 19, TypeScript (strict), Vite 8, Tailwind CSS 4, zustand 5, vite-plugin-pwa, Hash-Router, Vitest, Playwright, GitHub Actions, GitHub Pages |
| **Vorgehen** | Code der Vorlage übernehmen, Oberfläche ins Deutsche übertragen, sprachabhängige Stellen anpassen, dann **alle Inhalte neu für Spanisch schreiben** (nicht übersetzen), Stufe für Stufe |

---

## 1. Feste Regeln (nicht verhandelbar)

1. **Keine API-Schlüssel, keine kostenpflichtigen KI-Dienste**, kein Konto, kein Server. Alles läuft lokal im Browser; der Lernstand liegt nur auf dem Gerät.
2. **Absolut keine Sprechfunktion:** keine Aufnahme, kein Mikrofon, keine Spracherkennung, kein KI-Sprachchat, keine Hör-Aufgaben. Die **einzige** Ausnahme sind freiwillige Lautsprecher-Knöpfe zum Anhören (Sprachausgabe des Geräts, spanische Stimme). Hören ist nie Voraussetzung für eine Aufgabe.
3. **Offline-fähig** als PWA (installierbar auf dem iPhone über „Zum Home-Bildschirm“), veröffentlicht über **GitHub Pages**.
4. **Die Vorlage `deutsch-lernen` wird nie verändert.** Sie wird nur gelesen und kopiert. Die beiden Projekte bleiben komplett getrennt.
5. **Nur europäisches Spanisch.** Lateinamerikanische Formen erscheinen höchstens als gekennzeichneter Hinweis („In Lateinamerika sagt man …“), nie als Lernstoff.
6. **Nur Bekanntes verwenden:** Jede Aufgabe und jedes Beispiel enthält nur spanische Wörter, die bis dahin eingeführt wurden. Ein automatischer Test prüft das, wie in der Vorlage.
7. **Zusammenarbeit:** Schreib dem Nutzer auf **Deutsch**. Arbeite selbstständig, ohne bei jedem kleinen Schritt nachzufragen. **Frag aber vor Schritten nach außen:** vor dem Anlegen eines Pull Requests und vor dem Zusammenführen (Merge). Sei ehrlich bei Einschätzungen.
8. **Reihenfolge und Aufbau nach belegter Forschung** (Sprachlernforschung, Gedächtnisforschung, Spracherwerb des Spanischen) – mit Quellen im Lehrplan, wie in der Vorlage.

---

## 2. Was aus der Vorlage zu lesen ist

Lies in der Vorlage zuerst diese Dateien. Sie beschreiben **jede Funktion**, die du nachbaust:

- `README.md` – Funktionen, Lernsystem, Projektstruktur, „Neue Lektion / Wortlektion / Themenseite hinzufügen“
- `docs/ARCHITECTURE.md` – Schichten, Datenmodell, Lektionsablauf, Wiederholungssystem, Stufen-Pakete, Theoriebereich, Routing, Tests
- `docs/CURRICULUM.md` – didaktische Grundsätze, Forschungsgrundlage, Aufbau jeder Lektion, Theoriebereich
- `docs/TEST_REPORT.md` – was alles geprüft wird
- `CHANGELOG.md` – wie die App gewachsen ist und warum

Dann den Code: `src/` (engine, store, ui, components, pages, content), `tests/`, `e2e/`, `vite.config.ts`, `index.html`, `.github/workflows/`, `scripts/`, `public/`.

---

## 3. Was 1:1 gleich bleibt

Alles, was die Vorlage kann, kann die neue App genauso, mit derselben Bedienung, denselben Abläufen und Regeln:

- **Startseite:** „Weiterlernen“ setzt genau an der letzten Stelle fort, Tagesstatistik, Hauptmenü.
- **Kurs:** Stufen → Kapitel → Unterkapitel → Lektionen, Fortschritt je Ebene, keine festen Sperren, nur der freundliche Hinweis „Mach am besten zuerst die vorherige Lektion“ mit „Trotzdem starten“.
- **Lektion in 7 Abschnitten:** Einführung, Neue Wörter, Erklärung, Übungen (Blöcke à 5), Wiederholung, Abschlusskontrolle, Zusammenfassung.
- **Alle Übungsarten:** Auswahl, Wort ↔ Bedeutung, Bild ↔ Wort, Lückentext, Satzbausteine ordnen, Fehler antippen, Satz korrigieren, Sätze vergleichen, Bedeutung eines Satzes, Situationen, Dialoge (als Lesetext), Lesetexte, Richtig/Falsch, Buchstaben legen, Tippen (mit Sondertasten).
- **Lernsystem:**
  - Leitner-Wiederholungssystem mit den Status *Neu → Wird gelernt → Wiederholen → Gelernt → Gefestigt*.
  - „Gelernt“ erst nach richtigen Antworten an **mindestens drei verschiedenen Tagen**.
  - Fehler werden in der Lektion einmal wiederholt.
  - Abschlusskontrolle mit 8 Fragen, bestanden ab 75 %.
  - Tests und Wiederholungen nur aus bearbeiteten Inhalten.
- **Wiederholen:** Tageswiederholung, nur Fehler, nur Wörter, nur Grammatik, zufällig, je Kapitel, Unterkapitel oder Stufe.
- **Test machen:** 8 Testarten (Allgemein, Kapitel, Thema, Stufe, Wörter, Grammatik, Aus meinen Fehlern, Gemischt), 10/15/20 Fragen, Auswertung je Thema, Vergleich mit dem letzten Test.
- **Mein Lernstand:** Status aller Wörter und Themen, „Das solltest du wiederholen“, Wortliste mit Suche, Aktivität der letzten 7 Tage.
- **Einstellungen:**
  - Schriftgröße (3 Stufen)
  - Aussprachehilfe an/aus
  - Anhören an/aus mit Tempo (normal/langsam) und „Stimme testen“
  - Sicherung als Datei oder Text, Wiederherstellung, Zurücksetzen
- **Hilfe-Seite** mit denselben Abschnitten, angepasst.
- **Theoriebereich** (in der Vorlage „Konu anlatımı“, hier **„Grammatik erklärt“**):
  - ausführliche Themenseiten in Gruppen, mit Kurzfassung, Inhaltsverzeichnis und Abschnitten (Wozu? Bildung? Vergleich mit dem Deutschen, Abgrenzung, typische Fehler, Regel-, Tipp- und Achtung-Kästen)
  - **farbige Satzglieder** mit Legende, Satzbau-Bausteine in Rollenfarben
  - Verweise auf leicht verwechselbare Themen und auf die Lektionen, und von den Lektionen zurück („Zurück zur Lektion“)
  - Suche und Lautsprecher-Knopf bei jedem Beispiel
  - **Sortieren** nach *Empfohlen* (nummerierter Lernweg), *Schwierigkeit* (nach Stufen) und *Gruppen*; die Wahl wird gespeichert, „Vorheriges / Nächstes Thema“ folgt ihr
  - eigenes, vorab gespeichertes Paket
- **Technik:**
  - jede Stufe als eigenes Paket, Laden beim Start mit verständlicher Fehlermeldung und „Erneut versuchen“
  - Service Worker mit Vorab-Cache
  - Lange Wörter umbrechen; breite Tabellen werden auf dem Handy zu Karten
  - Bei sehr großer Schrift gibt es nirgends Überbreite.
- **Qualität:** dieselben Testarten (Inhaltsprüfung, Engine, Aussprache, Theorie, Browser-Tests mit iPhone-13-Emulation), CI auf jedem Push, Deploy auf `main`.
- **Doku:** dieselben Dateien (README, ARCHITECTURE, CURRICULUM, TEST_REPORT, CHANGELOG, PRIVACY), auf Deutsch.

---

## 4. Was sich ändert – vollständige Liste

### 4.1 Identität der App

| Stelle | Vorlage | Neu |
|---|---|---|
| Name (Manifest, `index.html`, Titel) | Almanca Öğreniyorum | **Ich lerne Spanisch** |
| Kurzname | Almanca | **Spanisch** |
| Beschreibung | Türkçe açıklamalarla sıfırdan Almanca öğren. | **Spanisch von Anfang an – mit Erklärungen auf Deutsch.** |
| `package.json` `name` | almanca-ogreniyorum | **ich-lerne-spanisch** (Version **1.0.0**) |
| Vite `base` / Pages-Pfad | `/deutsch-lernen/` | **`/spanisch-lernen/`** |
| `STORAGE_KEY`, `BACKUP_APP` | almanca-ogreniyorum | **ich-lerne-spanisch** |
| `<html lang>`, Manifest `lang` | tr | **de** |
| `lang`-Attribut der Lernsprache | de | **es** |
| Ladeanzeige in `index.html` | „Yükleniyor…“ | **„Wird geladen …“** |
| Icons | Vorlage | eigene Icons (gleiches Skript `scripts/make-icons.mjs`, anderes Motiv/Kürzel, z. B. „ES“) |

### 4.2 Oberfläche: Türkisch → Deutsch

Alle Texte der Oberfläche werden Deutsch: Seiten, Knöpfe, Meldungen, Hilfe, Fehlermeldungen, Hinweise der Engine, Aufgabenstellungen, Zusammenfassungen und Theorie-Beschriftungen. Der Ton ist einfach, freundlich und duzend, mit kurzen Sätzen; jeder Fachbegriff wird erklärt.

**Verbindliche Begriffe** (überall gleich verwenden):

| Vorlage (Türkisch) | Neu (Deutsch) |
|---|---|
| Ana sayfa | Startseite |
| Dersime devam et | Weiterlernen |
| Derslerim / Dersler | Kurs |
| Başlangıç (Stufe) | **Einstieg** |
| Bölüm / Ünite | Kapitel / Unterkapitel |
| Giriş · Yeni kelimeler · Açıklama · Alıştırmalar · Tekrar · Son kontrol · Özet | Einführung · Neue Wörter · Erklärung · Übungen · Wiederholung · Abschlusskontrolle · Zusammenfassung |
| Tekrar et | Wiederholen |
| Test yap | Test machen |
| Öğrendiklerim · Kelime listem | Mein Lernstand · Meine Wörter |
| Konu anlatımı | **Grammatik erklärt** |
| Ayarlar · Yardım | Einstellungen · Hilfe |
| Okunuş | **Aussprachehilfe** |
| Dinle · Sesi dene | Anhören · Stimme testen |
| Yeni · Öğreniliyor · Tekrar edilmeli · Öğrenildi · Pekiştirildi | Neu · Wird gelernt · Wiederholen · Gelernt · Gefestigt |
| Kısaca | Kurz gesagt |
| Renklerin anlamı | Was die Farben bedeuten |
| Kural · İpucu · Dikkat | Regel · Tipp · Achtung |
| Sık yapılan hatalar | Typische Fehler |
| Karıştırılan konular | Leicht zu verwechseln |
| Bu konuyu şu derslerde çalışırsın | Hier übst du das |
| Derse dön | Zurück zur Lektion |
| Sıralama: Önerilen · Zorluk · Gruplar | Sortieren: Empfohlen · Schwierigkeit · Gruppen |
| Önceki / Sonraki konu | Vorheriges / Nächstes Thema |
| Önce önceki dersi yapmanı öneririm · Yine de bu dersi başlat | Mach am besten zuerst die vorherige Lektion · Trotzdem starten |
| Dersler yüklenemedi. · Tekrar dene | Die Lektionen konnten nicht geladen werden. · Erneut versuchen |

### 4.3 Datenmodell und Code-Namen

Die Vorlage nennt deutsche Lerntexte `de` und türkische Bedeutungen `tr`. Im neuen Projekt sollen die Namen die Sprachen richtig benennen:

- Spanische Lerntexte heißen **`es`**, deutsche Bedeutungen und Erklärungen **`de`**.
- Die Aussprachehilfe heißt **`aus`** (statt `ok`).
- Die Komponente für Lerntexte heißt **`Es`** (statt `De`), die für Erklärtexte **`De`** (statt `Tr`).
- **Reihenfolge beim Umbenennen:** erst alles Deutsche der Vorlage auf `es` umbenennen, dann `tr` auf `de`. Sonst gibt es Namenskonflikte. Der TypeScript-Compiler findet alle Stellen.
- In türkischen Erklärtexten markieren Backticks Deutsch. Im neuen Projekt markieren sie **Spanisch**.

### 4.4 Sprachabhängige Stellen im Code

| Bereich | Vorlage | Neu |
|---|---|---|
| **Artikel** (`content/types.ts` `Article`, `ui/kit.tsx`) | der / die / das in Blau / Rot / Grün | **el / la** (Mehrzahl **los / las**) in **Blau / Rot**; Farben als Tokens wie in der Vorlage |
| **Artikel-Übung** (`engine/generate.ts`) | 3 Optionen | **2 Optionen (el / la)**; Ausnahmen gesondert üben: *el agua, el aula, el día, el mapa, el problema, el idioma, la mano, la foto, la moto, la radio* |
| **Mehrzahl** | deutsche Pluralformen, ab A1 auf Wortkarten | spanische Regeln: *-s* nach Vokal, *-es* nach Konsonant, *z → ces* (*lápiz → lápices*), Akzentwechsel (*canción → canciones*, *joven → jóvenes*); Mehrzahl mit *los/las* anzeigen |
| **Verbformen in Wortlektionen** (`content/vocab.ts`) | *ich / er* + Perfekt; Vorsilbe, *sich* | Tabelle **Verb · yo · él/ella · Bedeutung**. Ab A2 mit Partizip (*he hablado*), ab B1 mit Indefinido (*hablé*). Reflexiv: **-se** (*levantarse → me levanto*). Stammwechsel (e→ie, o→ue, e→i) und unregelmäßige *yo*-Formen (*tengo, hago, salgo, conozco*) markieren. Unregelmäßige Partizipien (*hecho, dicho, visto, escrito, puesto, vuelto, abierto, roto, muerto*). |
| **Adjektive** | deutsche Endungen | **Angleichung an das Nomen:** *-o/-a/-os/-as*; *-e/-es*; Konsonant + *-es*; *-or → -ora* |
| **Aussprachehilfe** (statt okunuş) | Aussprache in türkischen Buchstaben, z. B. *Wasser [vasır]* | Aussprache in **deutschen Buchstaben** mit Silben-Bindestrichen, **betonte Silbe in Großbuchstaben**: *hola [O-la]*, *gracias [GRA-thjas]*, *llamar [ja-MAR]*, *jamón [cha-MON]* (ch wie in „Bach“), *niño [NI-njo]*, *queso [KE-so]*, *vino [BI-no]*, *ciudad [thju-DAD]*. Die Regeln stehen in der Hilfe. |
| **Sondertasten beim Tippen** (`ExerciseView.tsx` `SPECIAL`) | ä ö ü ß | **ñ á é í ó ú ü ¿ ¡** (und Großbuchstaben Ñ Á É Í Ó Ú) |
| **Nachsichtiger Vergleich beim Tippen** (`engine/text.ts`) | Groß/Klein egal, ä→ae, ß→ss | Groß/Klein egal. Fehlende Akzente gelten als richtig, aber mit Hinweis („Richtig! Achte auf den Akzent: **está**“). **ñ ≠ n** (*año* ist nicht *ano*). *¿ ¡* sind optional. |
| **Satzzeichen / Wortzerlegung** (`engine/text.ts` `PUNCT`, `orderTiles`) | — | **¿ ¡** ergänzen. Bei Satzbausteinen gehören ¿…? und ¡…! außen an den Satz. |
| **Vorlesen** (`ui/speech.ts`, `ui/Speak.tsx`) | deutsche Stimme (de-DE) | **spanische Stimme, es-ES bevorzugt** (auf dem iPhone z. B. Mónica oder Jorge). Andere *es-*-Stimmen (es-MX, es-US) nur als Ersatz, mit Hinweis. Ohne spanische Stimme: deutscher Hinweis statt falscher Aussprache. Tests mit nachgebildeten Stimmen wie in der Vorlage. |
| **Suche** (Theorie, Wortliste) | türkische Buchstaben angleichen | Akzente, ñ, ä/ö/ü/ß angleichen, Groß/Klein egal |
| **Erlaubte Eigennamen** (`tests/names.ts`) | türkische und deutsche Namen und Städte | **spanische und deutsche Namen**, spanische Städte: z. B. *Carmen, Lucía, María, Ana, José, Javier, Pablo, Pedro, Sergio, Elena, Laura, Miguel, García, López, Martínez, Fernández; Anna, Thomas, Lena; Madrid, Barcelona, Sevilla, Valencia, Málaga, Bilbao, Granada, Toledo, Salamanca; Berlin, München, Hamburg, Köln* |
| **Farbrollen in der Theorie** (`engine/text.ts`, `ui/kit.tsx`) | v Verb, s Subjekt, a Akkusativ, d Dativ, g Genitiv, t Zeit/Ort/Art, k Konjunktion/Fragewort, n Verneinung | **v** Verb · **s** Subjekt · **a** direktes Objekt (*complemento directo*: wen? was?) · **d** indirektes Objekt (*complemento indirecto*: wem?) · **t** Zeit/Ort/Art · **k** Konjunktion/Fragewort · **n** Verneinung. **g entfällt**, weil Spanisch keine Fälle hat. Die Legende ist auf Deutsch. |
| **Inhaltsprüfung** (`tests/content.test.ts`) | türkische Aufgabenstellungen, Okunuş in Vor-A1, Artikel der/die/das | deutsche Aufgabenstellungen, Aussprachehilfe in Einstieg und A1, Artikel el/la bei jedem Nomen, Nur-bekannte-Wörter-Regel mit spanischen Wortformen (Konjugation, Mehrzahl, weibliche Adjektivformen, Pronomen) |

---

## 5. Inhalte: neu für Spanisch schreiben

**Wichtig:** Die Inhalte werden **nicht aus der Vorlage übersetzt.** Spanisch hat andere Grammatikthemen und andere Schwierigkeiten für Deutschsprachige. Aufbau, Umfang, Tiefe, Lektionsformat und Didaktik sind dieselben, die Themen folgen dem Spanischen.

### 5.1 Umfang (wie die Vorlage)

| Stufe | Lektionen (ungefähr) | Wörter insgesamt (ungefähr) |
|---|---|---|
| Einstieg | 30 | 170 |
| A1 | 85 | 900 |
| A2 | 80 | 1 600 |
| B1 | 86 | 2 400 |
| B1+ | 36 | 2 700 |
| B2 | 128 | 4 000 |

- Grammatik- und Wortschatzlektionen wechseln sich ab (Interleaving wie in der Vorlage, `withVocab` mit `after`).
- Höchstens 12 Wörter je Wortlektion; 4–8 neue Wörter je Grammatiklektion.
- 15–60 Übungen je Lektion.
- Bilder sind Emojis; jedes Emoji gehört zu genau einem Wort.
- Kein Wort wird zweimal mit derselben Bedeutung eingeführt.
- Keine Gegensatzpaare oder Fast-Synonyme gleichzeitig neu in derselben Wortlektion (*abrir/cerrar*, *grande/pequeño*).
- Wortfamilien bleiben zusammen.
- Wortauswahl nach Häufigkeit und nach dem Plan curricular des Instituto Cervantes (*nociones específicas*), mit Wortschatz aus Spanien: *ordenador, móvil, coche, zumo, patata, gafas, vale, conducir, piso, autobús*.

### 5.2 Lebenswelt (wie in der Vorlage, nur in Spanien)

Die Vorlage bildet den Alltag in Deutschland ab (Bürgeramt, Arzt, Arbeit, Wohnung, Schule). Die neue App bildet den **Alltag in Spanien** genauso ab, so als lebte man dort:

- **Behörden:** *ayuntamiento, empadronamiento, NIE, cita previa*
- **Gesundheit:** *centro de salud, médico de cabecera, tarjeta sanitaria, farmacia de guardia*
- **Geld und Arbeit:** Bank, *nómina, contrato, Seguridad Social*
- **Wohnen:** Wohnungssuche, *alquiler, comunidad de vecinos*
- **Familie und Alltag:** Schule, *reunión de padres*, Verkehr (*Renfe, metro, abono*), Einkaufen (*mercado, supermercado*)
- **Freizeit und Kultur:** Essen und Uhrzeiten in Spanien

**Notrufnummer:** 112. Höflichkeitsformen: *tú* im Alltag, *usted* bei Behörden und gegenüber Älteren.

### 5.3 Lehrplan-Gerüst (Grammatik je Stufe)

Die genaue Einteilung in Kapitel und Lektionen legst du fest, wie in der Vorlage. Sie folgt dem Plan curricular des Instituto Cervantes (Niveles de referencia A1–B2) und der Forschung zur Erwerbsreihenfolge (Abschnitt 6).

**Einstieg (unter A1)**
- Was ist ein Wort?
- Bekannte Wörter (*hotel, taxi, chocolate, música*)
- Alphabet und Buchstaben
- **Leseregeln (1) früh:** Vokale (immer klar und kurz), *c/z*, *g/j*, *h* stumm, *ll/y*, *ñ*, *qu/gu*, *r/rr*, *v = b*
- Erste Wörter: Begrüßung, Menschen, Familie, Zuhause, Essen, Farben, Zahlen 0–100
- Wortarten: Nomen mit *el/la*, Verb, Adjektiv
- Erste Sätze: *Es un/una …*, *Soy …*, *Eres / Es …*
- **Leseregeln (2) am Ende:** Betonung und Akzentzeichen, Doppellaute, Fremdwörter

**A1**
- Kennenlernen: *Me llamo …*, *ser*, Herkunft, Nationalität (männlich/weiblich), Sprachen, Alter (*tener … años*), Adresse, Formulare
- Subjektpronomen **und ihr Weglassen** (*trabajo* statt *yo trabajo*)
- Präsens der Verben auf *-ar*, dann *-er/-ir*, alle Personen mit *vosotros*; *tener*
- Fragewörter mit Akzent (*qué, quién, dónde, cuándo, cómo, cuánto/a/os/as, por qué*), Ja/Nein-Fragen mit *¿…?*
- Verneinung mit *no* und doppelte Verneinung (*no … nada / nadie / nunca*)
- Possessivbegleiter (*mi, tu, su, nuestro/a, vuestro/a, su*), Mehrzahl, Familie, Wohnung
- *hay* oder *estar* (*Hay un banco. – El banco está …*); *ser* oder *estar* (Grundlagen)
- Einkaufen: *quería* (höflich), Mengen, Preise, direktes Objekt und *lo/la/los/las* (Grundlagen), *este/esta*
- Uhrzeit (*es la una, son las dos y media*), Wochentage, Monate, Termine (*a las …, el lunes, en mayo*), Häufigkeit (*siempre, a veces, nunca*)
- Tagesablauf: reflexive Verben (*levantarse*), Stammwechsel (e→ie, o→ue, e→i), *gustar* (*me gusta / me gustan*), Freizeit
- Stadt und Weg: *ir a*, Präpositionen (*en, a, de*, Verschmelzung *al/del*), Ortsangaben, Verkehr, bejahter Imperativ für Wegbeschreibungen
- Körper und Gesundheit: *me duele(n)*, *tener dolor de*, *estar enfermo*, Arzt, Apotheke
- Kleidung: Farben, Angleichung der Adjektive, *¿Qué talla …?*
- **Modalverben und Pläne:** *poder, querer, tener que, hay que, ir a* + Infinitiv
- Berufe (männlich/weiblich), Arbeit, A1-Gesamtwiederholung

**A2**
- Pretérito perfecto (*he hablado*; heute, diese Woche, schon/noch nicht) mit unregelmäßigen Partizipien
- Pretérito indefinido (regelmäßig, dann die häufigsten unregelmäßigen: *ser/ir, tener, estar, hacer, poder, poner, venir, decir*)
- Perfecto oder Indefinido (Zeitraum-Regel in Spanien)
- Pretérito imperfecto (Beschreibungen, Gewohnheiten: *antes, de niño*)
- Direkte und indirekte Objektpronomen, *se lo*
- *estar* + Gerundio (Verlaufsform), *acabar de, volver a, empezar a*
- Bejahter Imperativ (*tú/usted/vosotros*) mit Pronomen (*dímelo*)
- Vergleich (*más … que, tan … como, mejor/peor*), Superlativ
- Konnektoren: *y, pero, porque, por eso, como*; *cuando* + Indikativ; *que*-Sätze (*creo que …*)
- *desde / hace / desde hace*; *por* und *para* (Grundlagen)
- Futuro simple
- Themen: Arzttermin, Beschwerden, Medikamente, Behörden (*empadronamiento, NIE*), Bank, Verträge, Arbeitssuche, Kollegen, Schichtarbeit, Wohnungssuche, Miete, Probleme in der Wohnung, Telefon als Lesetext, WhatsApp, E-Mail, Hobbys, Gefühle, Reisen, Reklamationen

**B1**
- Indefinido oder Imperfecto (Kontrast, Erzählen), Pluscuamperfecto
- **Subjuntivo presente:** Bildung; Auslöser Wunsch (*quiero que*), Gefühl (*me alegra que*), Zweifel und verneinte Meinung (*no creo que*), Aufforderung; *para que*; *cuando* + Subjuntivo für die Zukunft; verneinter Imperativ (*no hables*)
- Condicional (Höflichkeit, Ratschläge: *deberías*); *si*-Sätze Typ 1
- Relativsätze (*que, quien, donde, lo que, el/la que*)
- Passiv und *se* (*se vende, se habla*; *ser* + Partizip in Nachrichten)
- Indirekte Rede (Gegenwart; Vergangenheit mit den wichtigsten Zeitverschiebungen)
- Konnektoren: *aunque* + Indikativ, *sin embargo, por lo tanto, mientras*, *antes de / después de* + Infinitiv
- *por* oder *para* (vertieft), Verben mit Präposition (*pensar en, soñar con, depender de*)
- Themen: Meinung, Vor- und Nachteile, Begründen, formelle E-Mail, Beschwerde, Behördenbriefe, Nachrichten, Arztbriefe, Versicherungen, Arbeitsvertrag, Gehaltsabrechnung (*nómina*), Medien, Betrug im Internet, Gesellschaft

**B1+**
- Subjuntivo imperfecto, *si*-Sätze Typ 2
- *ser/estar* vertieft (*está cerrado*, Bedeutungswechsel *listo, aburrido, malo*)
- Zweiteilige Konnektoren (*o … o, ni … ni, no solo … sino también*)
- Wiederholung aller Zeiten, Modi und langer Sätze
- Lesestrategien (Überschrift, Hauptaussage, Details, Fahrplan)
- **Typische Fehler Deutschsprachiger** (*ser/estar*, *por/para*, Subjuntivo, Artikel und Genus, falsche Freunde, Objektpronomen)
- Online-Kauf und Rückgabe, Schule, Konflikte mit Nachbarn und Kollegen, Mischaufgaben

**B2**
- Subjuntivo nach Konjunktionen (*aunque* + Subj., *a menos que, con tal de que, sin que*), Subjuntivo im Relativsatz (*busco a alguien que hable …*)
- *si*-Sätze Typ 3, Condicional compuesto
- Vermutungen mit Futuro und Condicional (*serán las tres, habrá salido*)
- Indirekte Rede vollständig
- Amtssprache und Nominalstil (*realizar una solicitud*), weitere Passivformen
- Perífrasis (*llevar / seguir* + Gerundio, *dejar de*)
- Gesprächswörter (*pues, bueno, vale, venga, vaya, o sea*), Redewendungen
- Arbeitswelt, Bewerbung, Wirtschaft, Beziehungen, Gesundheit, Vielfalt, Datenschutz und KI, Umwelt, Nachrichtensprache, Politik (neutral)
- Argumentieren, schriftlich diskutieren, Zusammenfassen, selbstständiges Lesen
- Ehrlicher Hinweis am Ende: Der Abschluss der Lektionen ist keine bestandene B2-Prüfung (DELE B2).

### 5.4 Theoriebereich „Grammatik erklärt“ (rund 60–70 Themenseiten)

Es gelten dieselben Gruppen, dieselbe Seitenstruktur und dieselben Prüfungen wie in der Vorlage. Vorschlag für Gruppen und Themen (Stufe in Klammern):

1. **Satzbau:** Grundwortstellung und Weglassen des Subjekts (A1) · Adjektiv nach dem Nomen (A1) · Verneinung mit *no* und doppelte Verneinung (A1) · Stellung der Objektpronomen (A2) · Konjunktionen und Satzverbindung (A2) · Hervorheben (*lo que, es … quien*) (B2)
2. **Zeiten:** Überblick (A2) · Presente (A1) · Pretérito perfecto (A2) · Indefinido (A2) · Imperfecto (A2) · **Indefinido oder Imperfecto?** (B1) · Pluscuamperfecto (B1) · Futuro simple und *ir a* (A2) · Futuro compuesto (B2)
3. **Fragen:** Fragewörter mit Akzent (A1) · Ja/Nein-Fragen (A1) · indirekte Fragen (B1) · höfliche Bitten (A2/B1)
4. **Verben:** **ser oder estar** (A1) · *hay* oder *estar* (A1) · regelmäßige Verben (A1) · Stammwechsel (A1) · unregelmäßige Verben (A1/A2) · reflexive Verben (A1) · ***gustar* und ähnliche Verben** (A1) · Imperativ (A2) · Gerundio und Perífrasis (A2) · Modalverben (*poder, querer, deber, tener que, hay que*) (A1) · Infinitiv-Konstruktionen (B1)
5. **Nomen und Pronomen:** Artikel (A1) · Genus (A1) · Mehrzahl (A1) · Subjektpronomen (A1) · Objektpronomen (A2) · Possessiv (A1) · Demonstrativ (A1) · *algo/nada, alguien/nadie, algún/ningún* (A2)
6. **Ergänzungen (statt Fälle):** direktes und indirektes Objekt (A2) · *a* vor Personen (A2) · *al/del* (A1)
7. **Präpositionen:** **por oder para** (B1) · Ort und Richtung (A1) · Zeitangaben (*desde, hace, desde hace, durante*) (A2)
8. **Adjektive und Adverbien:** Angleichung und Stellung (A1) · Vergleich und *-ísimo* (A2) · Adverbien auf *-mente*, *muy* oder *mucho* (A2)
9. **Nebensätze:** *que*-Sätze (A2) · Gründe und Folgen (A2) · Zeitsätze (B1) · *aunque* (B1) · Zweck (*para* / *para que*) (B1) · Relativsätze (B1) · *si*-Sätze 1–3 (B1–B2) · zweiteilige Konnektoren (B1+)
10. **Modi und Stil:** Subjuntivo bilden (B1) · **Subjuntivo: wann?** (B1) · Subjuntivo imperfecto (B1+) · Condicional (B1) · Passiv und *se* (B1) · indirekte Rede (B1) · Vermutungen (B2) · Amtssprache (B2) · Gesprächswörter (B2)
11. **Alltag:** Aussprache und Lesen (Einstieg) · Betonung und Akzente (Einstieg) · Zahlen (Einstieg) · ***tú/usted/vosotros/ustedes*** (A1) · Uhrzeit und Datum (A1) · formelle E-Mails und Briefe (B1)

Dazu kommen eine **empfohlene Reihenfolge** (Lernweg, Stufe für Stufe, Grundlagen zuerst, per Test gesichert) und die Verweise Lektion ↔ Thema.

### 5.5 Vergleich mit dem Deutschen (Kern der Erklärungen)

In der Vorlage erklärt jede Seite den Unterschied zum Türkischen. Hier erklärt sie den Unterschied zum **Deutschen**. Die wichtigsten Stolpersteine für Deutschsprachige:

- ***ser* oder *estar*** – im Deutschen beides „sein“.
- ***Indefinido* oder *Imperfecto*** – entspricht **nicht** Präteritum und Perfekt; im Deutschen gibt es keinen Aspekt-Unterschied.
- **Subjuntivo** – hat kein deutsches Gegenstück; der deutsche Konjunktiv ist etwas anderes.
- ***por* oder *para*** – beides oft „für“.
- **Subjektpronomen fallen weg** (*Trabajo en Madrid.*).
- **Doppelte Verneinung** ist richtig (*No veo nada.*); im Deutschen wäre das falsch.
- ***gustar*** funktioniert umgekehrt (*Me gustan las flores.* – wörtlich: „Mir gefallen die Blumen“).
- ***a* vor Personen** als Objekt (*Veo a María.*).
- **Objektpronomen vor dem konjugierten Verb** (*Lo veo.* – „Ich sehe ihn.“).
- **Genus anders als im Deutschen:**
  - *el coche* – das Auto
  - *la mesa* – der Tisch
  - *el puente* – die Brücke
  - *la sal* – das Salz
  - *el mar* – das Meer
- **Adjektiv meist nach dem Nomen**, mit Bedeutungsunterschied (*un gran hombre / un hombre grande*).
- **Fragezeichen am Anfang** (*¿…?*), Fragen oft ohne Umstellung.
- **Uhrzeit:** *las dos y media* = 2:30. Achtung: Das deutsche „halb drei“ ist ebenfalls 2:30, aber die Logik ist umgekehrt.
- **Zahlen:** *veintiuno* = „zwanzig und eins“ (im Deutschen umgekehrt: „einundzwanzig“).
- **Falsche Freunde:**
  - *embarazada* = schwanger
  - *constipado* = erkältet
  - *gimnasio* = Fitnessstudio
  - *mantel* = Tischdecke
  - *carta* = Brief / Speisekarte
  - *largo* = lang
  - *éxito* = Erfolg
  - *renta* = Einkommen
- **Aussprache:**
  - *z/ce/ci* wie englisches „th“
  - *j/ge/gi* wie „ch“ in „Bach“
  - *ll* = „j“
  - *v* = „b“
  - *h* stumm
  - *r/rr* gerollt
  - Akzent zeigt die Betonung

---

## 6. Didaktik und Forschungsgrundlage

**Es gelten alle zehn didaktischen Grundsätze der Vorlage** (siehe `docs/CURRICULUM.md` dort), übertragen auf Deutsch → Spanisch:
- unten anfangen
- kein Fachbegriff ohne Beispiel
- Beispiel vor Regel
- Muttersprache als Brücke
- kleine Portionen
- Lesen statt Hören
- nur Bekanntes verwenden
- alltagsnah
- ehrliche Fortschrittsanzeige
- Schreiben schrittweise

**Allgemeine Befunde wie in der Vorlage** (Quellen dort übernehmen):
- Spacing und Interleaving (Cepeda u. a. 2006; Nakata & Suzuki 2019; **Pan u. a. 2019 – diese Studie untersuchte sogar spanische Verbkonjugation**)
- Testeffekt (Roediger & Karpicke 2006)
- keine Gegensätze in derselben Wortlektion (Tinkham 1993/1997; Waring 1997; Nation 2000)
- Wortfamilien (Bauer & Nation 1993; Nation 2013)
- explizite Erklärung (Norris & Ortega 2000; Spada & Tomita 2010)
- Vergleich mit der Muttersprache (Odlin 1989; Jarvis & Pavlenko 2008)
- Vergleiche (Alfieri u. a. 2013)
- Hervorhebung (Sharwood Smith 1993; Lee & Huang 2008)
- bekannter Wortschatz (Hu & Nation 2000)
- systematische Leseregeln früh (National Reading Panel 2000; Ehri u. a. 2001; Seymour u. a. 2003; Spanisch ist sehr regelmäßig geschrieben)

**Spanisch-spezifisch** (vor dem Zitieren prüfen und vollständig angeben):
- **Niveaus und Inhalte:** Instituto Cervantes (2006), *Plan curricular del Instituto Cervantes. Niveles de referencia para el español*.
- **Wortschatz nach Häufigkeit:** Davies, M. (2006), *A Frequency Dictionary of Spanish*. Routledge.
- **Indefinido und Imperfecto (Aspekt-Hypothese):** Lernende verwenden das Indefinido zuerst bei abgeschlossenen Handlungen und das Imperfecto zuerst bei Zuständen. Unterricht und Beispiele sollten diesen Weg nutzen: erst typische Fälle, dann Mischfälle (Andersen 1991; Bardovi-Harlig 2000).
- ***ser* und *estar*** werden in Stufen erworben; Lernende übergeneralisieren zuerst *ser*. Deshalb *estar* für Ort und Befinden früh und getrennt einführen, die Abgrenzung später (VanPatten 1987; Geeslin 2003).
- **Subjuntivo** setzt Nebensätze voraus. Deshalb zuerst *que*-Sätze mit Indikativ, dann Subjuntivo mit klaren Auslösern, zuletzt schwierigere Fälle (Collentine 1995).
- **Objektpronomen (Klitika)** brauchen lange. Deshalb früh als feste Wendungen (*me gusta, lo siento*), später systematisch.

---

## 7. Qualität und Tests

Dieselben Prüfungen wie in der Vorlage, angepasst:

- **Inhaltsprüfung** (`tests/content.test.ts`):
  - Struktur, eindeutige IDs, gültige Aufgaben
  - **nur bekannte spanische Wörter je Lektion**
  - deutsche Aufgabenstellungen, Artikel bei Nomen, Aussprachehilfe
  - 15–60 Übungen, Ablauf mit festen Startwerten
  - keine doppelten Wörter, ein Emoji je Wort
  - Aufbau-Tests: Interleaving, keine Gegensatzpaare, Erwerbsreihenfolge (z. B. *estar* für Ort vor der *ser/estar*-Abgrenzung; Subjuntivo erst nach *que*-Sätzen; Indefinido vor dem Kontrast mit Imperfecto), Leseregeln früh
- **Engine-Tests:** Wiederholungssystem, Generatoren (Artikel el/la, Ablenker), Vergleich beim Tippen (Akzente, ñ), Lektionsablauf, Wiederholung und Test nur aus Bearbeitetem, Sicherung.
- **Aussprache-Tests:** Vorlesetext für alle Wörter und Beispielsätze; Wahl der spanischen Stimme (es-ES vor anderen, nie eine nicht-spanische).
- **Theorie-Tests:** Umfang, saubere Markierungen, gültige Verweise und Lektionen, nur bekannte Wörter bis zur Stufe, empfohlene Reihenfolge vollständig mit nie leichter werdenden Stufen.
- **Browser-Tests** (Playwright, iPhone 13):
  - Startseite, Navigation, Lektion komplett, Fortsetzen, Abschlusskontrolle, Wiederholen, Test, Lernstand, Einstellungen
  - sehr große Schrift ohne Überbreite, offline, Ladefehler, Anhören
  - Theoriebereich mit Sortierung, jede Themenseite bei sehr großer Schrift
- **Sichtprüfung:** Bildschirmfotos im iPhone-Format bei normaler und sehr großer Schrift. Nach jeder Stufe neue Lektionen vollständig durchspielen.
- **CI:** `.github/workflows/ci.yml` (Prüfen) und `deploy.yml` (GitHub Pages) wie in der Vorlage.

---

## 8. Vorgehen in Etappen

Jede Etappe endet so:
- alle Tests grün
- Doku aktualisiert (CHANGELOG, Testbericht)
- Version erhöht
- Commit und Push auf den Arbeits-Branch
- **dann den Nutzer fragen, ob ein Pull Request angelegt werden soll**

| Etappe | Inhalt |
|---|---|
| **0 – Grundgerüst** | Vorlage nur lesend anhängen (`add_repo`, Zugriff „read“). Code übernehmen: alles außer `src/content/levels/*` und `src/content/theory/*`-Inhalten. Identität ändern (4.1). Platzhalter-Inhalt mit 1–2 Lektionen. Build, Tests und Browser-Tests laufen. |
| **1 – Deutsch und Spanisch-Technik** | Oberfläche komplett auf Deutsch (4.2), Umbenennungen (4.3), sprachabhängige Stellen (4.4), Tests und Namen angepasst. |
| **2 – Einstieg** | Lektionen inklusive Leseregeln (1) und (2), Aussprachehilfe für alle Wörter. |
| **3 – A1** | Lektionen und Wortschatz auf A1-Niveau, Interleaving. |
| **4 – A2** | wie 3. |
| **5 – B1** | wie 3. |
| **6 – B1+** | wie 3. |
| **7 – B2** | wie 3. |
| **8 – Grammatik erklärt** | Themenseiten, Farbrollen, Sortierung, Verweise Lektion ↔ Thema. |
| **9 – Abschluss** | Doku mit Forschungsgrundlage, Lehrplan-Übersicht, Testbericht. Hinweis an den Nutzer, GitHub Pages einzuschalten. |

**Ehrlichkeit:** Wenn etwas nicht geht oder fehlt, sag es klar, z. B. eine Lücke im Lehrplan oder eine Stimme, die auf einem Gerät nicht verfügbar ist. Das Ziel ist B2-Orientierung, keine Prüfungsgarantie.

---

## 9. Einmalige Schritte für den Nutzer (sagt die Sitzung rechtzeitig an)

- **GitHub Pages einschalten**, sobald der erste Stand auf `main` ist: Repository → *Settings* → *Pages* → *Source*: **GitHub Actions**. Danach ist die App unter `https://dogukankarahan1975-jpg.github.io/spanisch-lernen/` erreichbar.
- **Auf dem iPhone installieren:** die Adresse in Safari öffnen → Teilen → „Zum Home-Bildschirm“.
- **Spanische Stimme auf dem iPhone laden** (für „Anhören“): Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Spanisch (Spanien).
