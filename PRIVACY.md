# Datenschutz

## Kurz gesagt

- **Kein Konto, keine Anmeldung, keine Werbung, kein Tracking, keine Analyse-Dienste.**
- **Kein Mikrofon, keine Kamera, keine Aufnahme, keine Spracherkennung.** Die App fragt keine Geräteberechtigungen an.
- „Anhören“ nutzt die eingebaute Sprachausgabe des Geräts. Dabei wird nur vorgelesen; die App hört nicht zu.
- Der Lernstand wird **nur auf dem Gerät** gespeichert (Browser-Speicher `localStorage`, Schlüssel `ich-lerne-spanisch`).
- Die App schickt **keine** Antworten oder Lerndaten an einen Server. Sie lädt nur ihre eigenen Dateien von GitHub Pages und speichert sie für die Offline-Nutzung (Service Worker).
- Es werden **keine externen Dienste** eingebunden (keine fremden Schriftarten, keine fremden Skripte, keine KI-Schnittstellen, keine API-Schlüssel).

## Was wird gespeichert?

| Daten | Zweck | Wo |
|---|---|---|
| Einstellungen (Schriftgröße, Aussprachehilfe, Anhören und Tempo, Sortierung der Themen) | Bedienung | Gerät |
| Letzte Position und Stand jeder Lektion | „Weiterlernen“ | Gerät |
| Status je Wort und Thema (richtig/falsch, Fälligkeit) | Wiederholungssystem | Gerät |
| Fehlerliste (welche Aufgabe falsch war) | „Nur Fehler“ wiederholen | Gerät |
| Testergebnisse (Punkte je Thema) | Fortschritt, Vergleich | Gerät |
| Anzahl Antworten pro Tag | Aktivitätsanzeige | Gerät |

**Nicht gespeichert:** Namen, Adressen oder andere persönliche Angaben. Übungen mit Formularen verwenden nur erfundene Beispieldaten.

## Kontrolle

In den Einstellungen kannst du den Lernstand **sichern** (als Datei oder als Text), eine Sicherung **wiederherstellen** und **alles zurücksetzen**. Alternativ löschst du die Website-Daten im Browser. Die Sicherungsdatei enthält nur den Lernstand (siehe Tabelle) und bleibt dort, wo du sie speicherst.

## Hinweis zum Repository

Das GitHub-Repository ist öffentlich (Voraussetzung für kostenloses GitHub Pages). Öffentlich sind **nur der Programmcode und die Lerninhalte**, keine persönlichen Daten. Personen und Adressen in den Übungstexten sind erfunden.
