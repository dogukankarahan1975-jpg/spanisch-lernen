# Testbericht

**Datum:** 01.12.2026 · **Version:** 1.3.0 (Etappe 3 – A1)
**Umgebung:** Node.js 22.23, Vitest 4.1, Playwright 1.63 (Chromium) mit Geräteprofil **iPhone 13** (390 × 844, Touch, Safari-User-Agent)

## Ergebnisse

| Prüfung | Befehl | Ergebnis |
|---|---|---|
| Typprüfung + Produktions-Build | `npm run build` | ✅ ohne Fehler, eigene Datei je Stufe (`einstieg` 120 kB, gzip 37 kB; `a1` jetzt 339 kB, gzip 109 kB; `a2`, `b1`, `b1p`, `b2`) und für die Themenseiten, Service Worker mit 25 vorab gespeicherten Dateien |
| Unit-Tests + Inhaltsprüfung | `npm test` | ✅ 990 / 990 (Inhalt 740, Engine 156, Spanisch-Regeln 54, Anhören 28, Theorie 12) |
| Browser-Tests (E2E) | `npm run test:e2e` | ✅ 16 / 16 |
| Smoke-Test Produktions-Build | Playwright gegen `vite preview` | ✅ Titel „Ich lerne Spanisch“, `lang="de"`, Manifest „Ich lerne Spanisch“ / „Spanisch“ (standalone, `lang: de`, Bereich `/spanisch-lernen/`), Service Worker registriert, Speicherschlüssel `ich-lerne-spanisch`, keine Antwort-Markierungen, keine Konsolenfehler |

### Inhaltsprüfung (`tests/content.test.ts`)
Für **jede** fertige Lektion – jetzt **121 Lektionen**: 30 im Einstieg (191 Wörter) und 91 in A1 (750 Wörter), zusammen rund 6 000 Übungen je Durchgang:
- vollständiger Aufbau (Titel, Ziel, Einführung, Fähigkeit, Erklärung, Zusammenfassung, Wiederholungs- und Testpool)
- gültige Aufgaben (Lösungsindex, keine doppelten Optionen, Satzbausteine, Fehlerindex, Tipp-Antworten)
- **nur bereits eingeführte spanische Wörter** – in Wortbeispielen, Erklärungen, Aufgaben, Antwortoptionen, Lesetexten und Dialogen. Als eingeführt gelten mit einem Wort auch seine angegebenen Formen (Konjugation, Pronomen), ab A1 seine Mehrzahl mit *los/las* und bei Adjektiven die weiblichen und Mehrzahlformen – genau das, was die Wortkarte zeigt (`tests/known.ts`); in A1-Lektionen gilt das auch für die Wörter aus dem Einstieg, denn A1 erklärt Mehrzahl und Angleichung. Zahlen und Datumsangaben (*12/05/1990*, *18:30*) zählen nicht als Wörter. Erlaubt sind zusätzlich Eigennamen aus `tests/names.ts`.
- **deutsche Aufgabenstellungen:** keine spanischen Wörter in der Aufgabenstellung, keine türkischen Reste in Aufgabenstellungen und Bedeutungen
- **Artikel *el* oder *la* bei jedem Nomen** (und nur bei Nomen); `fem` nur bei weiblichen Nomen mit *el*, `f` nur bei Adjektiven
- **Aussprachehilfe in Einstieg und A1** bei jedem Wort, überall im richtigen Format: Silben mit Bindestrich, jede Silbe ganz groß oder ganz klein, genau eine betonte Silbe je mehrsilbigem Wort, keine Buchstaben, die Deutschsprachige anders lesen (*z, v, y, c, q, h, ñ* – außer in *ch, tsch, th*), kein *ie, ei, eu, ue*
- **spanische Fragen und Ausrufe** haben gleich viele *¿* wie *?* und *¡* wie *!* – in Beispielen, Texten, Dialogen und richtigen Antworten; absichtlich falsche Antwortoptionen (z. B. „Qué tal?“ bei „Welcher Satz ist richtig?“) und der falsche Satz einer Korrekturaufgabe sind ausgenommen
- Ablauf mit Startwerten 1, 42, 99999: **15 bis 60 Übungen** (neu: Obergrenze), Abschlusskontrolle mit ≥ 5 Aufgaben, keine doppelten Aufgaben im Block, Wortübungen nur mit bekannten Wörtern
- Kursstruktur, Wörter, Aufbau wie in Etappe 0 (6 Stufen, eindeutige IDs, kein Wort doppelt, jedes Bild einmal, keine Gegensatzpaare in einer Wortlektion, Wechsel von Wort- und Grammatiklektionen)
- **Lage der Leseregeln** – Leseregeln (1) direkt nach „Spanisch kennenlernen“ und vor den ersten Wortfeldern, Leseregeln (2) als letztes Kapitel des Einstiegs; jede Leseregel-Lektion übt Buchstaben (National Reading Panel 2000; Ehri u. a. 2001)
- **neu: Erwerbsreihenfolge** – *estar* für das Befinden (`a1-estar`) und für den Ort (`a1-estar-donde`) vor der Abgrenzung „*ser* oder *estar*“ (`a1-ser-estar`); *hay* und *estar* für den Ort vor „*hay* oder *estar*“ (VanPatten 1987; Geeslin 2003); Objektpronomen erst als feste Wendung (*lo siento, me llamo, me gusta*), dann systematisch (*lo/la*, reflexive Verben, *me duele*)
- **neu: Umfang der Grammatiklektionen** – ab A1 führt jede Grammatiklektion 4–8 neue Wörter ein (die Gesamtwiederholung keine), jede Wortlektion höchstens 12
- **neu: keine Rohmarkierungen** in Titeln und Beschreibungen von Stufen, Kapiteln, Unterkapiteln und Lektionen (dort zeigt die App Text ohne Formatierung – Backticks wären sichtbar)
- Wechsel von Wort- und Grammatiklektionen jetzt auch in allen 13 A1-Kapiteln geprüft (höchstens 4 Wortlektionen hintereinander, kein Kapitel beginnt mit einer Wortlektion)

Gegenprobe der neuen Formatprüfung: Falsche Schreibungen (*GRA-zias*, *BIEN*, *ka-sa*, *KA-SA*, *Ola*, *ho-LA*, *ni-ÑO*, *ca-SA*, *ka_sa*, Leerzeichen am Ende) werden erkannt; die richtigen Beispiele aus dem Bauauftrag (*GRA-thjas, BJEN, cha-MON, ja-MAR, NI-njo, KE-so, BI-no, thju-DAD, por fa-BOR, SEJS, PE-rro, A-gwa*) gehen durch. Eine falsche Silbentrennung wie *se-IS* ist formal gültig und fällt nur beim Lesen auf.

### Spanische Regeln (`tests/spanish.test.ts`, neu)
- **Betonung:** betonte Silbe nach den Regeln (Vokal/n/s → vorletzte, sonst letzte) und am Akzent; Doppellaute (*ciudad*), stummes *u* in *que/gui*, *ü* in *pingüino*
- **Mehrzahl** (29 Wörter): *casas, cafés, menús, papeles, ciudades, mujeres, reyes, meses, buses, lápices, luces, raíces, canciones, autobuses, ingleses, alemanes, jardines, países, jóvenes, exámenes, imágenes, órdenes, árboles, móviles*; unverändert *lunes, crisis, cumpleaños, tórax*; *fines de semana*. Angaben der Lektion gehen vor (*caracteres*), `'-'` = keine Mehrzahl; *los/las*, auch *las aguas*
- **Artikel-Ausnahmen:** *el día, el mapa, el problema, el idioma* (männlich auf *-a*), *la mano, la foto, la moto, la radio* (weiblich auf *-o*), *el agua, el aula* (weiblich mit *el*); regelmäßige Nomen sind keine Ausnahme
- **Adjektive:** *rojo/roja/rojos/rojas*, *grande/grandes*, *azul/azules*, *felices*, *jóvenes*, *trabajador/trabajadora*, *mejor* ohne weibliche Form, Herkunft mit Angabe (*española, alemana, inglesa*)
- **Verben:** regelmäßiges Präsens (*-ar/-er/-ir*), reflexive Infinitive; Partizipien regelmäßig (*hablado, comido, vivido, leído, oído, levantado*) und unregelmäßig (*hecho, dicho, visto, escrito, puesto, vuelto, abierto, roto, muerto, devuelto*), aber *movido, llovido*; Indefinido (*hablé … hablaron, comí … comieron, busqué, llegué, empecé, leyó, construyó*) und aus Angaben (*tuve/tuviste/tuvieron, hice/hiciste/hicieron, dijeron, pedí/pidió/pidieron, durmieron, fui/fueron, di/dieron*); Markierungen *qu{ie}ro, s{ie}nto, emp{ie}zo, p{ue}do, j{ue}go, p{i}do, ten{g}o, ha{g}o, sal{g}o, cono{z}co*
- **Wortlektionen:** Verbtabelle *Verb · yo · él/ella · Bedeutung*, ab A2 mit Perfecto (*he hablado*, *me he levantado*), ab B1 mit Indefinido (*hablé*); Nomenkarte (*la mesa – las mesas*, *el lápiz – los lápices*, Ausnahme *el día* im Hinweis); Adjektivkarte (*rojos / rojas*, *españoles / españolas*); alle gezeigten Formen gelten als eingeführt

### Lern-Engine (`tests/engine.test.ts`)
- Wiederholungssystem wie in Etappe 0 (Status jetzt auf Deutsch benannt: Neu, Wird gelernt, Wiederholen, Gelernt, Gefestigt)
- **Text-Hilfen:** Wortzerlegung mit *¿ ¡* und Farbrollen; Satzbausteine – *¿* und *¡* gehören außen an den Satz (`start`), *?* und *!* ans Ende; **Vergleich beim Tippen:** *está* exakt, *Está* Groß/Klein, *esta* / *Cancion* / *pinguino* Akzent (richtig mit Hinweis), *ano* ≠ *año*, *Espana* ≠ *España*, *n + Tilde* = *ñ*, *¿ ¡* und Satzzeichen freiwillig, Leerzeichen egal; **Suche:** Akzente, *ñ*, *ä/ö/ü/ß*, Markierungen; Überschneidung deutscher Bedeutungen (*guten Tag*, *Mädchen*, aber nicht *Tag/Feiertag*)
- **Generatoren** (jetzt mit echten Einstiegswörtern): Ablenker ohne überschneidende Bedeutungen (*buenos días / buenas tardes*, *soy / yo*) und nur aus bekannten Wörtern; Auswahlaufgaben „Was bedeutet dieses Wort?“ und „Wie heißt das auf Spanisch?“; Zuordnungen ohne Wörter gleicher Bedeutung; **Artikel-Übung:** genau zwei Optionen *el / la* in fester Reihenfolge, Lücke *___ mesa*, Übersetzung, nur bei Nomen; Erklärungen für Regel (*-o* meist männlich, *-a* meist weiblich) und Ausnahmen (*el día, la mano, el agua → las aguas*); **erst ab der Artikel-Lektion:** in „Essen und Trinken“ (mit *el agua*) und „Wörter, die du schon kennst“ keine Artikel-Übung, in „Was ist ein Nomen?“ mit *coche* und den Ausnahmen *día* und *mano*
- Lektionsablauf, Wiederholung/Test nur aus Bearbeitetem (geprüft mit den ersten zwei Lektionen als bearbeitet), Speicher, Sicherung wie in Etappe 0; fremde Sicherungen werden mit deutscher Meldung abgelehnt
- **Einstellungen aus Version 1.0.0:** die alten Namen (`okunus`, `ses`, `sesHizi: 'yavas'`, `konuSira: 'zorluk'`) werden übernommen – im Speicher und aus einer Sicherung; neue Namen gehen vor; ungültige Werte (`'riesig'`, `'schnell'`, `'constructor'`, `'ja'`) und kaputte Angaben ergeben den Standard

### Anhören (`tests/speech.test.ts`)
- **Vorlesetext** (15 Fälle + alle Wörter und Beispielsätze): Artikel + Wort (*la mesa*), Platzhalter „…“ und „___“, Schrägstriche, Klammerzusätze, Hervorhebungen und Farbrollen werden sauber entfernt; *¿ ¡* bleiben für die Satzmelodie erhalten
- **Stimmenwahl:** nie eine nicht-spanische Stimme – auch nicht Katalanisch (*ca-ES*), Baskisch (*eu-ES*), Galicisch (*gl-ES*); spanische Stimmen in allen Schreibweisen (*es*, *es_ES*, *ES-es*); **Mónica (es-ES)** vor Spaßstimmen und fremden Sprachen; eine Stimme aus Spanien hat immer Vorrang, auch vor einer verbesserten aus Mexiko; unter den Stimmen aus Spanien verbesserte Qualität zuerst; ohne Stimme aus Spanien eine andere spanische als Ersatz
- **`speak()` mit nachgebildeten Stimmen:** liest mit Mónica (`es-ES`, Tempo 0,6 bei „langsam“); nur mexikanische Stimme → `ok-fallback` mit Paulina (`es-MX`); nur deutsche/englische Stimmen → `no-spanish-voice`, nichts wird vorgelesen; noch keine Stimmenliste → Sprache `es-ES`; ohne Sprachausgabe → `unsupported`

### Themenseiten (`tests/theory.test.ts`)
Wie in Etappe 0, mit den neuen Sortierwerten `empfohlen`, `schwierigkeit`, `gruppen` und den spanischen Wortformen aus `tests/known.ts`. Die zwei Platzhalter-Themenseiten verweisen jetzt auf echte Lektionen (Leseregeln (1); „Soy“ und „Eres, es“).

### Browser-Tests (`e2e/app.test.cjs`, iPhone 13)
1. Startseite: Titel „Ich lerne Spanisch“, `lang="de"`, „Hallo! Lass uns weiter Spanisch lernen.“, „Erste Lektion starten“, alle Hauptmenüs, kein horizontaler Scroll, keine Fehler
2. Navigation: Kurs → Einstieg → Kapitel 1 → Lektion „Was ist ein Wort?“ → Zurück → Startseite; alle Bereiche mit deutscher Überschrift und Zurück; geplante Lektion „Diese Lektion wird gerade geschrieben“ (jetzt in A2); „Seite nicht gefunden“ mit „Zur Startseite“; **Hilfe:** mindestens 10 Regeln der Aussprachehilfe (mit *gracias [GRA-thjas]*) und der Weg zur Stimme aus Spanien
3. Lektion 1 („Was ist ein Wort?“) komplett mit absichtlichen Fehlern: „Lektion abgeschlossen!“, „Was hast du gelernt?“, Status, „Weiterlernen“ mit der nächsten Lektion „Wörter, die du schon kennst“, Tagesstatistik
4. Neuladen mitten in einer Lektion: gleiche Stelle; Startseite zeigt „Hier warst du zuletzt“
5. Abschlusskontrolle nicht bestanden („Noch nicht ganz …“) in „Ich bin … – Soy …“ (mit dem Hinweis auf die vorherige Lektion) → neuer Versuch → abgeschlossen
6. Wiederholen: Tageswiederholung bis „Wiederholung geschafft!“, Kapitel-Wiederholung starten und beenden
7. Test machen: allgemeiner Test → Ergebnis in Prozent (z. B. „60 %“), zweiter Test → Vergleich, vorzeitig beenden
8. Mein Lernstand („Abgeschlossene Lektionen“) und Meine Wörter: Suche nach *gracias*, **ohne Akzent und groß** (*ADIOS* findet *adiós*) und nach der deutschen Bedeutung (*tschüss*)
9. Einstellungen: Schriftgröße; **Aussprachehilfe** in der Wortliste sichtbar („Aussprache: [O-la]“), nach dem Ausschalten nicht mehr; Sicherung als Text → löschen → wiederherstellen; fehlerhafte Sicherung mit deutscher Meldung
10. Sehr große Schrift: ganze Lektion „Menschen“ ohne Überbreite, breite Tabelle („Mann · Frau · Deutsch“) als Karten; alle Wortkarten von „Wörter, die du schon kennst“ passen, auch *restaurante*; **neu:** die A1-Wortlektion „Küche und Bad“ (*lavavajillas*, *microondas*, Nomen-Tabelle) komplett ohne Überbreite
11. Grammatik erklärt: Sortierung *Empfohlen / Schwierigkeit / Gruppen* (gespeichert), Suche, Themenseite mit Farblegende und Satzbau-Bausteinen, Position „Empfohlene Reihenfolge · 2 / 2“, Verweise, Themenseite → Lektion „Soy“ → Thema → „Zurück zur Lektion“
12. Jede Themenseite bei sehr großer Schrift ohne Rohmarkierungen und ohne Überbreite
13. Offline: nach dem ersten Laden ohne Netz neu laden und navigieren
14. Tippen in „Du bist, er ist, sie ist – eres, es“: Sondertasten *ñ á é í ó ú ü ¿ ¡* vorhanden, *é* wird an der Cursorstelle eingefügt, ⇧ zeigt *Ñ*; *el* statt *él* gilt als richtig mit „Achte auf den Akzent: „él““; Satzbau *¿Eres de Madrid?*: nur 3 Bausteine, *¿* steht fest vorn, *?* hinten
15. **Anhören (mit nachgebildeten Stimmen):** Wortkarte mit Aussprachehilfe *[O-la]* und Knopf „Spanische Aussprache anhören“ → Mónica, `es-ES`, Tempo 0,9; Einstellungen: „Langsam“ und „Stimme testen“ → „¡Hola! Aprendo español.“ mit 0,6, „Die Stimme funktioniert ✓ (Mónica, es-ES)“, Liste nur spanischer Stimmen („Mónica (Spanien)“, „Paulina (es-MX)“); Gerät nur mit mexikanischer Stimme → Paulina liest vor, Hinweis „keine Stimme aus Spanien“; Gerät ohne spanische Stimme → nichts vorgelesen, Hinweis; ausgeschaltet → kein Knopf; keine Überbreite bei sehr großer Schrift
16. Ladefehler: „Die Lektionen konnten nicht geladen werden.“ → „Erneut versuchen“ lädt die App

### Sichtprüfung
**Etappe 3:** Bildschirmfotos im iPhone-Format bei normaler und sehr großer Schrift aus „Wir, ihr, sie – alle Personen und ser“, „Wörter: Verben auf -ar“ (Verbtabelle als Karten), „¿Qué hora es?“ (Uhrzeit-Tabellen), „Me gusta, me gustan“, „Gira a la derecha“ (Imperativ *tú/usted*), „Wörter: Wohnung suchen“ (Nomen- und Adjektivtabellen) und „Una falda roja …“ (Farben); dazu Kurs- und Kapitelseite (A1 mit 91 Lektionen, Kapitel 6 mit 11 Lektionen). Keine Überbreite.

Gefunden und behoben (Etappe 3):
- **Rohe Backticks in Kapitelbeschreibungen** („`este` und `ese`“): Diese Texte zeigt die App ohne Formatierung. Die Markierungen sind entfernt, eine neue Prüfung verhindert sie.
- Ein Umbruch mitten in einer Endung („-a wird zu -“ / „e“) in der Imperativ-Erklärung: umformuliert („Aus **a** wird **e**“).

**Etappe 2:** 44 Bildschirmfotos neuer Lektionen bei normaler und sehr großer Schrift (Wortkarten, Buchstabenkarten, Erklärungen mit Tabellen, Farben, Zahlen, Lesetexte, erste Übungen) in „Was ist ein Wort?“, „c, z und qu“, „h, ll, y und ñ“, „Menschen“, „Die Familie“, „Farben“, „Zahlen von 11 bis 20“ und „von 20 bis 100“, „Was ist ein Nomen?“, „Kurze Texte verstehen“ und „Betonung und Akzentzeichen“. Keine Überbreite.

Gefunden und behoben (Etappe 2): Eine Aussprachehilfe brach am Bindestrich um – im Fließtext („[KE-“ / „so]“) und auf der Wortkarte bei sehr großer Schrift („[tam-“ / „BJEN]“). Jetzt bleibt jedes Wort der Aussprachehilfe zusammen.

**Etappe 1:** 44 Bildschirmfotos im iPhone-Format bei normaler und sehr großer Schrift: Startseite, Kurs, Stufe, Kapitel, Einführung, Wortkarte, Erklärung, Übung, Block geschafft, Abschlusskontrolle, bestanden, Zusammenfassung, Wiederholen, Test machen, Testergebnis, Mein Lernstand, Meine Wörter, Einstellungen (oben und „Anhören“), Hilfe, Grammatik erklärt, Themenseite; dazu Tippen mit Sondertasten, Akzent-Hinweis und Satzbau mit *¿…?*. Keine Überbreite auf irgendeiner Seite (auch automatisch gemessen).

Gefunden und behoben (Etappe 1):
- **Wörter brachen mitten im Wort um**, weil deutsche Wörter länger sind als die türkischen der Vorlage: „Zurü-ck“ (untere Leiste, normale Schrift), „Erklärun-g“ (Kopf eines Übungsblocks, sehr große Schrift – aus der Vorlage bekannt), „Startseit-e“ und „Spanis-ch“ (Kopfzeilen, sehr große Schrift), „Aussprachehil-fe“ (Einstellungen), „1/ 2“ (Lernstand), „Lektion / 1“. Jetzt: „Zurück“ und „Erklärung“ behalten ihre Breite, Kopfzeilen-Knöpfe zeigen bei großer Schrift nur das Symbol, Schalter rutschen bei Platzmangel unter die Überschrift, Zähler und „Lektion 1“ sind nicht trennbar, deutscher Text wird mit Silbentrennung umbrochen.
- **Karte „Tageswiederholung“** (aus der Vorlage): weiße Schrift auf weißer Karte, weil die Hintergrundfarbe der Karte die Petrolfarbe überdeckte. Jetzt farbig und lesbar.
- Missverständlich „Fertig“ bei Kapiteln (neben „0 / 1 abgeschlossen“) → „Verfügbar“.

## Nicht getestet / Einschränkungen
- **Echtes Safari/WebKit auf dem iPhone** (in dieser Umgebung nur Chromium). Die deutsche Silbentrennung (`hyphens: auto`) wurde im Test-Chromium per Bildschirmfoto geprüft („Tageswiederho-lung“, „beant-wortete“); Safari auf dem iPhone unterstützt sie ebenfalls. Empfehlung: nach der Veröffentlichung einmal auf dem iPhone durchklicken.
- **Echte Sprachausgabe:** Im Test-Chromium gibt es keine Stimmen; Tests und Browser-Tests bilden die Sprachausgabe nach. Welche spanischen Stimmen ein Gerät hat, hängt vom Gerät ab (iPhone: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Spanisch (Spanien)).
- Die Mehrzahl auf der Wortkarte und die Formen der Adjektive erscheinen ab A1; im Einstieg sind sie bewusst noch nicht auf den Wortkarten.
- **Emoji „Familie“** (👨‍👩‍👧): Das Test-Chromium zeigt diese zusammengesetzte Emoji-Folge als Ersatzbild; auf dem iPhone erscheint die Familie normal.
- Die Veröffentlichung auf GitHub Pages geschieht erst nach dem Merge nach `main`.
