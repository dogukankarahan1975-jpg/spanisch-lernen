# Testbericht

**Datum:** 01.12.2026 · **Version:** 1.0.0 (Etappe 0 – Grundgerüst)
**Umgebung:** Node.js 22.23, Vitest 4.1, Playwright 1.63 (Chromium) mit Geräteprofil **iPhone 13** (390 × 844, Touch, Safari-User-Agent)

## Ergebnisse

| Prüfung | Befehl | Ergebnis |
|---|---|---|
| Typprüfung + Produktions-Build | `npm run build` | ✅ ohne Fehler, eigene Datei je Stufe (`einstieg`, `a1`, `a2`, `b1`, `b1p`, `b2`) und für die Themenseiten, Service Worker mit 24 vorab gespeicherten Dateien |
| Unit-Tests + Inhaltsprüfung | `npm test` | ✅ 83 / 83 (Inhalt 19, Engine 32, Aussprache 20, Theorie 12) |
| Browser-Tests (E2E) | `npm run test:e2e` | ✅ 15 / 15 |
| Smoke-Test Produktions-Build | Playwright gegen `vite preview` | ✅ Titel „Ich lerne Spanisch“, `lang="de"`, Manifest „Ich lerne Spanisch“ / „Spanisch“ (standalone, `lang: de`, Bereich `/spanisch-lernen/`), Service Worker registriert, Speicherschlüssel `ich-lerne-spanisch`, keine Antwort-Markierungen, keine Konsolenfehler |
| GitHub Actions „Prüfen“ | `npm ci`, `npm test`, `npm run build` auf ubuntu-latest | läuft nach dem Push auf den Arbeits-Branch (Ergebnis unter *Actions*) |

Die Tests sind dieselben wie in der Vorlage. Wo sie feste Inhalte der Vorlage benutzten (Lektions-IDs, Wörter, Themenseiten), prüfen sie jetzt dasselbe am Platzhalter-Inhalt.

### Inhaltsprüfung (`tests/content.test.ts`)
Für **jede** fertige Lektion (zurzeit die 2 Platzhalter-Lektionen):
- vollständiger Aufbau (Titel, Ziel, Einführung, Fähigkeit, Erklärung, Zusammenfassung, Wiederholungs- und Testpool)
- gültige Aufgaben (Lösungsindex, keine doppelten Optionen, Satzbausteine, Fehlerindex, Tipp-Antworten)
- **nur bereits eingeführte spanische Wörter** – in Wortbeispielen, Erklärungen, Aufgaben, Antwortoptionen, Lesetexten und Dialogen; erlaubt sind zusätzlich Eigennamen aus `tests/names.ts` (spanische und deutsche Namen, spanische Städte, deutsche Städte in deutscher und spanischer Schreibung)
- keine spanischen Aufgabenstellungen (die Aufgabe muss man ohne Spanisch verstehen), Artikel bei Nomen, Aussprachehilfe im Einstieg
- Ablauf mit Startwerten 1, 42, 99999: mindestens 15 Übungen, Abschlusskontrolle mit ≥ 5 Aufgaben, keine doppelten Aufgaben im Block, Wortübungen nur mit bekannten Wörtern
- Kursstruktur: 6 Stufen von Einstieg bis B2, alle Kapitel mit Unterkapiteln und Lektionen, eindeutige IDs, der Einstieg enthält nur fertige Lektionen
- Wörter: kein Wort zweimal mit derselben Bedeutung, jedes Bild (Emoji) gehört zu genau einem Wort
- Aufbau: keine Wortschatzlektion führt ein Gegensatzpaar oder Fast-Synonyme gleichzeitig ein (geprüfte Liste spanischer Paare, z. B. *abrir/cerrar*, *grande/pequeño*, *empezar/comenzar*); Wortschatz- und Grammatiklektionen wechseln sich ab, kein Kapitel beginnt mit einer Wortlektion

Gegenprobe: Ein absichtlich eingefügtes unbekanntes Wort („agua“ in Lektion 1) wurde erkannt.

Noch nicht enthalten (kommt mit den Inhalten, auf die es sich bezieht): Prüfungen der Erwerbsreihenfolge (*estar* für Ort vor der *ser/estar*-Abgrenzung, Subjuntivo erst nach *que*-Sätzen, Indefinido vor dem Kontrast mit dem Imperfecto) und „Leseregeln früh“. Die deutschen Prüfungen der Vorlage (Satzklammer vor Inversion, Lesekapitel nach Kapitel 2) gelten für Spanisch nicht und sind entfallen.

### Themenseiten (`tests/theory.test.ts`)
Für **jede** Themenseite (zurzeit 2 Platzhalter):
- ausführlich: Kurzfassung mit mindestens 2 Punkten, mindestens 4 Abschnitte, mindestens 8 Beispiele, kein leerer Abschnitt
- saubere Markierungen: gerade Anzahl von `` ` `` und `**` in den Erklärtexten, keine Reste von `[ ] { }` nach dem Entfernen der Farbmarkierungen
- **nur bekannte spanische Wörter** bis zur Stufe der Seite (plus auf der Seite erklärte Zusatzformen); absichtlich falsche Sätze werden nicht auf Wörter geprüft
- Aufbau: jede Gruppe hat Themen, eindeutige IDs, gültige Gruppen und Stufen, Verweise nur auf vorhandene Themen, Lektionen nur mit gültigen IDs
- Reihenfolgen: die empfohlene Reihenfolge enthält jedes Thema genau einmal, die Stufen werden nie wieder leichter, Leseregeln vor allem anderen; die Sortierung nach Schwierigkeit und nach Gruppen ist korrekt

### Lern-Engine (`tests/engine.test.ts`)
- Wiederholungssystem: eine richtige Antwort ≠ gelernt; mehrere am selben Tag zählen einmal; „gelernt“ erst nach 3 Tagen, „gefestigt“ nach langen Abständen; Fehler senken den Kasten, Korrektur am selben Tag befördert nicht
- Text-Hilfen: Wortzerlegung, Satzbausteine, nachsichtiger Vergleich getippter Antworten (noch die Regeln der Vorlage; die spanischen Regeln – Akzente, *ñ* – folgen in Etappe 1)
- Generatoren: Ablenker ohne überschneidende Bedeutungen (*buenos días* / *buenas tardes*, *soy* / *yo*), nur aus bekannten Wörtern; Zuordnungsaufgaben ohne Wörter gleicher Bedeutung; Artikel-Übung (noch *der/die/das*, ab Etappe 1 *el/la*)
- Lektionsablauf: deterministisch je Startwert (Fortsetzen), richtige Reihenfolge der Abschnitte, 15–60 Übungen pro Lektion
- Wiederholung/Test: **nur bearbeitete Lektionen** (auch Ablenker) – geprüft mit nur der ersten Lektion als bearbeitet; leere Auswahl mit Meldung, Kapiteltest für das unbearbeitete Kapitel 2 leer, Grammatiktest erst nach einer Grammatiklektion, Tests variieren zwischen Durchläufen
- Speicher: Wiederholung falscher Antworten (genau einmal), Abschlusskontrolle wertet erste Versuche, nicht bestanden → neuer Versuch, Testauswertung je Lektion
- Sicherung: Export/Import ergibt denselben Stand; fremde/kaputte Dateien werden abgelehnt

### Aussprache (`tests/speech.test.ts`)
- Vorlesetext für alle Wörter und Beispielsätze: nicht leer, ohne „…“, Klammern, Schrägstriche oder doppelte Leerzeichen
- Stimmenwahl: noch die deutsche Stimmenwahl der Vorlage; die spanische Stimmenwahl (es-ES vor anderen, nie eine nicht-spanische) folgt in Etappe 1

### Browser-Tests (`e2e/app.test.cjs`, iPhone 13)
1. Startseite: `lang="de"`, Begrüßung, alle Hauptmenüs, kein horizontaler Scroll, keine Fehler
2. Navigation: Kurs → Einstieg → Kapitel 1 → Lektion → Zurück → Startseite; alle Bereiche mit Zurück; eine geplante Lektion (A1) zeigt den Hinweis statt Übungen; unbekannte Adresse mit Weg zurück
3. Lektion 1 komplett mit absichtlichen Fehlern: mind. 15 Übungen, ≥ 3 Übungsarten, Zusammenfassung mit den schwierigen Stellen, Status „abgeschlossen“, Startseite zeigt die nächste Lektion und die Tagesstatistik
4. Neuladen mitten in einer Lektion: gleiche Stelle, gleicher Fortschritt; Fortsetzen über die Startseite
5. Abschlusskontrolle absichtlich nicht bestanden → Lektion bleibt offen → neuer Versuch → abgeschlossen
6. Wiederholen: Tageswiederholung bis zum Ende, Kapitel-Wiederholung starten und beenden
7. Test machen: allgemeiner Test (10 Fragen) → Ergebnis; zweiter Test → Vergleich; Liste der Tests; vorzeitig beenden → Ergebnis
8. Lernstand und Wortliste mit Suche
9. Einstellungen: Schriftgröße (kein horizontaler Scroll bei sehr großer Schrift), Aussprachehilfe aus/an, Sicherung als Text (Kennung `ich-lerne-spanisch`) → alles löschen → wiederherstellen; fehlerhafte Sicherung wird abgelehnt
10. Sehr große Schrift: ganze Lektion *Ich bin … – Soy …* ohne Überbreite in jedem Schritt (mit dem Hinweis auf die vorherige Lektion), breite Erklärtabelle als Karten; alle Wortkarten der ersten Lektion passen
11. Grammatik erklärt: Liste, Sortierung (Empfohlen als Standard, nummeriert, beginnt mit der Aussprache; Schwierigkeit; Gruppen; die Wahl bleibt nach dem Neuladen erhalten), Suche (Groß/Klein egal, „keine Treffer“), Themenseite *Soy und eres* mit Kurzfassung, Farblegende, ≥ 4 Abschnitten, Beispielen, Satzbau-Bausteinen in Rollenfarben und typischen Fehlern, Position im Lernweg, vorheriges/nächstes Thema, Verweis auf ein verwechselbares Thema; Themenseite → Lektion (mit Hinweis und „Trotzdem starten“) → Themenverweis in der Lektion → zurück in die Lektion
12. Jede Themenseite bei sehr großer Schrift: keine Rohmarkierungen, kein horizontaler Scroll, keine Fehler
13. Offline: nach dem ersten Laden ohne Netz neu laden und navigieren
14. Anhören (Sprachausgabe nachgebildet): Lautsprecher-Knopf auf der Wortkarte, Tempo, „Stimme testen“, Gerät ohne passende Stimme → nichts vorgelesen, Hinweis; ausgeschaltet → kein Knopf; keine Überbreite
15. Ladefehler: Stufen-Paket A2 nicht erreichbar → verständliche Meldung ohne Überbreite → „Erneut versuchen“ lädt die App

Angepasst an den Platzhalter-Inhalt: Test 10 und der Lektionsteil von Test 11 setzen den Lernstand vorher über die Einstellungen zurück, weil es nur zwei Lektionen gibt (sonst wären beide schon erledigt und der Hinweis „vorherige Lektion“ erschiene nicht). Test 11 blättert von der zweiten Themenseite zurück und wieder vor, weil sie die letzte ist.

### Sichtprüfung
24 Bildschirmfotos im iPhone-Format bei normaler und sehr großer Schrift: Startseite, Kurs, Kapitel, Einführung, Wortkarte, Erklärung mit Tabelle, Übungen, Themenliste, Themenseite, Satzbau-Bausteine, geplante Lektion. Keine Überbreite; breite Tabellen erscheinen bei sehr großer Schrift als Karten; Satzbau-Bausteine in Rollenfarben.

Gefunden und behoben:
- **Kopfzeile der Startseite:** Der neue App-Name nahm den Knöpfen „Yardım“ und „Ayarlar“ den Platz, ihre Beschriftungen brachen mitten im Wort um. Jetzt schrumpfen die Knöpfe nicht mehr, und der App-Name bricht zwischen den Wörtern um.

Gefunden, noch offen (aus der Vorlage, wird in Etappe 1 mit den deutschen Beschriftungen behoben):
- Im Kopf eines Übungsblocks bricht der Knopf „Açıklama“ bei sehr großer Schrift mitten im Wort um.

## Nicht getestet / Einschränkungen
- **Echtes Safari/WebKit auf dem iPhone** (in dieser Umgebung nur Chromium). Empfehlung: nach der Veröffentlichung einmal auf dem iPhone durchklicken und „Zum Home-Bildschirm“ testen.
- **Echte Sprachausgabe:** In dieser Etappe liest „Anhören“ noch mit einer deutschen Stimme vor (wie in der Vorlage). Die spanische Stimme kommt in Etappe 1.
- **Oberfläche:** noch türkisch (aus der Vorlage); die deutsche Oberfläche kommt in Etappe 1.
- Die Veröffentlichung auf GitHub Pages geschieht erst nach dem Merge nach `main` und dem Einschalten von Pages.
