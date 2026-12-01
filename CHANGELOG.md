# Änderungen

## 1.1.0 – 2026-12-01

**Etappe 1 – Deutsch und Spanisch-Technik.** Die Oberfläche ist jetzt komplett deutsch, und alles, was von der Lernsprache abhängt, folgt den Regeln des europäischen Spanisch.

- **Oberfläche Deutsch:** alle Seiten, Knöpfe, Meldungen, Hilfe, Fehlermeldungen, Hinweise der Engine, Aufgabenstellungen, Zusammenfassungen und Theorie-Beschriftungen – einfach, freundlich, duzend. Deutsche Adressen (`#/kurs`, `#/kapitel/…`, `#/lektion/…`, `#/wiederholen`, `#/grammatik`, `#/lernstand`, `#/einstellungen`, `#/hilfe`).
- **Umbenennungen:** Lerntext `es`, deutsche Bedeutung/Erklärung `de`, Aussprachehilfe `aus`; Komponenten `Es` und `De`; Einstellungen `aussprachehilfe`, `anhoeren`, `tempo` (`normal`/`langsam`), `themenSortierung` (`empfohlen`/`schwierigkeit`/`gruppen`).
- **Artikel:** *el / la* (Mehrzahl *los / las*) in Blau / Rot. Artikel-Übung mit zwei Optionen und Erklärung; Ausnahmen (*el día, el mapa, el problema, el idioma, la mano, la foto, la moto, la radio*, weiblich mit *el*: *el agua, el aula*) werden immer gesondert geübt.
- **Spanische Wortformen** (neu: `src/content/spanish.ts`): Betonung, Mehrzahl (*-s/-es*, *z → ces*, *canción → canciones*, *joven → jóvenes*, *el lunes → los lunes*), Adjektivformen (*-o/-a/-os/-as*, *-e/-es*, Konsonant + *-es*, *-or → -ora*, Herkunft mit Angabe *español → española*), Präsens, Partizip mit Liste der unregelmäßigen (*hecho, dicho, visto, escrito, puesto, vuelto, abierto, roto, muerto* …), Indefinido (*busqué, llegué, empecé, leyó, construyó*, starke Formen aus *tuve/tuvo*, *fui/fue*), Markierung von Stammwechsel und unregelmäßigen *yo*-Formen.
- **Wortschatzlektionen:** Verbtabelle **Verb · yo · él/ella · Bedeutung**, ab A2 mit Perfecto (reflexiv *me he levantado*), ab B1 mit Indefinido; Nomenkarte mit *los/las*; Adjektivkarte mit allen Formen.
- **Wortkarte:** ab A1 Mehrzahl mit *los/las* und die Formen der Adjektive (*alto · alta · altos · altas*). Neues Wortfeld `f` für die weibliche Form, wenn sie nicht der Regel folgt.
- **Tippen:** Sondertasten *ñ á é í ó ú ü ¿ ¡* und ⇧ für Großbuchstaben. Fehlende Akzente gelten als richtig, mit Hinweis („Richtig! Achte auf den Akzent: „tú“.“); *ñ ≠ n*; *¿ ¡* freiwillig; ein als zwei Zeichen getipptes *ñ* (n + Tilde) zählt wie *ñ*.
- **Satzbau:** *¿ ¡* als Satzzeichen ergänzt; bei Satzbausteinen stehen *¿…?* und *¡…!* fest außen am Satz.
- **Anhören:** spanische Stimme, **es-ES immer bevorzugt** (z. B. Mónica, Jorge); andere spanische Stimmen nur als Ersatz, mit einmaligem Hinweis; nie eine nicht-spanische Stimme (auch nicht Katalanisch, Baskisch, Galicisch). „Stimme testen“ liest „¡Hola! Aprendo español.“ und zeigt die spanischen Stimmen des Geräts. Die Schalter in den Einstellungen haben jetzt einen Namen für Screenreader.
- **Aussprachehilfe:** deutsche Buchstaben, Silben mit Bindestrich, betonte Silbe groß. Die Hilfe erklärt alle Zeichen (th, ch wie in „Bach“, tsch, j, nj, b, k, we/je, ej, s, r/rr, stummes h, e am Ende).
- **Suche:** Akzente, *ñ*, *ä/ö/ü/ß* werden angeglichen, Groß/Klein egal (Themen und Wortliste).
- **Farbrollen:** direktes und indirektes Objekt statt Fällen, keine Genitiv-Rolle; Legende „Was die Farben bedeuten“ auf Deutsch.
- **Lange deutsche Wörter:** „Zurück“, „Erklärung“ und Zähler wie „1 / 2“ brechen nicht mehr mitten im Wort um; Kopfzeilen-Knöpfe zeigen bei großer Schrift nur das Symbol; deutscher Text wird mit Silbentrennung umbrochen, spanischer Lerntext nicht.
- **Korrektur aus der Vorlage:** Die Karte „Tageswiederholung“ war weiß mit weißer Schrift (die Hintergrundfarbe der Karte überdeckte die Petrolfarbe). Jetzt ist sie farbig und lesbar.
- **Kurs:** Kapitel heißen „Verfügbar“ bzw. „x von y Lektionen verfügbar“ statt „Fertig“ – damit ist klar, dass es um geschriebene Lektionen geht, nicht um den eigenen Fortschritt.
- **Platzhalter-Inhalt:** In *Ich bin … – Soy …* zwei Übungen ergänzt (Satzbau mit Frage *¿Eres de Madrid?*, Tippen *tú*), damit Sondertasten und *¿…?* auch im Browser getestet werden.
- **Tests:** Inhaltsprüfung mit deutschen Aufgabenstellungen, Aussprachehilfe in Einstieg und A1 (mit Formatprüfung), *el/la* bei jedem Nomen, *¿…?/¡…!*, bekannten spanischen Wortformen (Konjugation, Mehrzahl, Adjektivformen, Pronomen); neue Tests für die spanischen Regeln und die Wortkarten; Stimmenwahl und `speak()` mit nachgebildeten Stimmen; Browser-Tests auf Deutsch, mit spanischen Stimmen, Ersatzstimme und Tippen. Geprüft: 150 Unit-Tests, 16 Browser-Tests, Build, Bildschirmfotos bei normaler und sehr großer Schrift.

## 1.0.0 – 2026-12-01

**Etappe 0 – Grundgerüst.** „Ich lerne Spanisch“ entsteht aus der Vorlage „Almanca Öğreniyorum“ (`deutsch-lernen`, Version 2.11.0). Die Vorlage wurde nur gelesen und kopiert, dort wurde nichts geändert.

- **Code übernommen:** Lernlogik, Speicher, Oberfläche, Übungskomponenten, Seiten, Theoriebereich (Gerüst), Tests, Browser-Tests, Workflows, Icon-Skript und Konfiguration – alles außer den Inhalten der Stufen und der Themenseiten.
- **Identität:** Name „Ich lerne Spanisch“, Kurzname „Spanisch“, Beschreibung „Spanisch von Anfang an – mit Erklärungen auf Deutsch.“, Paket `ich-lerne-spanisch` 1.0.0, Pfad `/spanisch-lernen/`, Speicherschlüssel und Kennung der Sicherung `ich-lerne-spanisch` (Sicherungsdatei `spanisch-lernstand-….json`), Seitensprache `de`, Sprache der Lerntexte `es`, Ladeanzeige „Wird geladen …“, eigene Icons („ES“ mit Tilde wie beim ñ, Farben wie die Vorlage).
- Die Aufräum-Funktion der Vorlage für deren alte 1.x-Zwischenspeicher wurde nicht übernommen: Beide Apps liegen auf derselben Domain, und die neue App soll keine fremden Speicher berühren.
- **Platzhalter-Inhalt:** Einstieg mit 2 Lektionen – *Hallo und danke – erste Wörter* (10 Wörter: *hola, adiós, buenos días, buenas tardes, buenas noches, sí, no, gracias, por favor, de nada*) und *Ich bin … – Soy …* (6 Wörter: *soy, yo, eres, tú, de, y*) – mit deutschen Erklärungen und Aussprachehilfe in deutschen Buchstaben. A1 bis B2 als geplante Lektionen mit den Themen aus dem Lehrplan-Gerüst. Zwei Platzhalter-Themenseiten in „Grammatik erklärt“: *Aussprache und Lesen* und *Soy und eres*.
- **Tests angepasst:** dieselben Prüfungen wie in der Vorlage, jetzt am Platzhalter-Inhalt: nur bekannte spanische Wörter, keine spanischen Aufgabenstellungen, Aussprachehilfe im Einstieg, spanische Gegensatzpaare, spanische und deutsche Eigennamen; Wiederholung und Test nur aus Bearbeitetem (geprüft mit einer bearbeiteten und einer unbearbeiteten Lektion). Die deutschen Erwerbsreihenfolge-Prüfungen der Vorlage entfallen; die spanischen kommen mit den Inhalten.
- **Kopfzeile der Startseite:** Die Knöpfe für Hilfe und Einstellungen schrumpfen nicht mehr; ihre Beschriftungen brachen wegen des längeren App-Namens mitten im Wort um.
- Doku neu für das Spanisch-Projekt: README, Architektur, Lehrplan (mit geprüften Quellen zur Spanisch-Forschung), Testbericht, Datenschutz.
- Geprüft: Build, 83 Unit-Tests, 15 Browser-Tests, Smoke-Test des Produktions-Builds, Bildschirmfotos bei normaler und sehr großer Schrift (siehe Testbericht).
- **Bewusst noch nicht umgestellt (Etappe 1):** Die Oberfläche ist noch türkisch, „Anhören“ wählt noch eine deutsche Stimme, Artikel, Sondertasten, Vergleich beim Tippen, Suche und Farbrollen folgen noch den Regeln der Vorlage, die Felder heißen noch `de`/`tr`/`ok`.
