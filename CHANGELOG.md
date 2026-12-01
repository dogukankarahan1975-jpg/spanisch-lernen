# Änderungen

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
