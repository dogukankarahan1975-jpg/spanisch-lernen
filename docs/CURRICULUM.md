# Lehrplan

Dieser Lehrplan führt Erwachsene mit Muttersprache Deutsch ohne Spanisch-Vorkenntnisse **vom Einstieg (unter A1) bis zur B2-Orientierung** im **europäischen Spanisch**. Aufbau, Umfang, Lektionsformat und Didaktik sind dieselben wie in der Vorlage „Almanca Öğreniyorum“; die Inhalte werden für das Spanische **neu geschrieben, nicht übersetzt**.

> **Stand 1.2.0 (Etappe 2 – Einstieg):** Der Einstieg ist fertig: 6 Kapitel, 30 Lektionen, 191 Wörter, rund 1 400 Übungen je Durchgang, Aussprachehilfe für jedes Wort. Dazu 2 Platzhalter-Themenseiten. Die Stufen A1 bis B2 sind geplant. Die echten Lektionen entstehen in den Etappen 2 (Einstieg) bis 7 (B2), die Themenseiten in Etappe 8. B2 bleibt ein langfristiges Ziel: Die Lektionen führen in Richtung B2, sie ersetzen keine B2-Prüfung (DELE B2).

## Umfang (Ziel)

| Stufe | Lektionen (ungefähr) | Wörter insgesamt (ungefähr) | Stand |
|---|---|---|---|
| Einstieg | 30 | 170 | ✅ 30 Lektionen, 191 Wörter |
| A1 | 85 | 900 | geplant |
| A2 | 80 | 1 600 | geplant |
| B1 | 86 | 2 400 | geplant |
| B1+ | 36 | 2 700 | geplant |
| B2 | 128 | 4 000 | geplant |

- Grammatik- und Wortschatzlektionen wechseln sich ab (Interleaving, `withVocab` mit `after`).
- Höchstens 12 Wörter je Wortlektion, 4–8 neue Wörter je Grammatiklektion, 15–60 Übungen je Lektion.
- Bilder sind Emojis; jedes Emoji gehört zu genau einem Wort. Kein Wort wird zweimal mit derselben Bedeutung eingeführt.
- Keine Gegensatzpaare oder Fast-Synonyme gleichzeitig neu in derselben Wortlektion (*abrir/cerrar*, *grande/pequeño*); Wortfamilien bleiben zusammen.
- Wortauswahl nach Häufigkeit (Davies 2006) und nach dem *Plan curricular del Instituto Cervantes* (*nociones específicas*), mit Wortschatz aus Spanien: *ordenador, móvil, coche, zumo, patata, gafas, vale, conducir, piso, autobús*.

## Lernsprache: europäisches Spanisch

- **Spanien (castellano):** mit *vosotros*, Wortschatz aus Spanien, Aussprache mit *z/ce/ci* wie englisches „th“. Lateinamerikanische Formen erscheinen höchstens als gekennzeichneter Hinweis („In Lateinamerika sagt man …“), nie als Lernstoff.
- **Alltag in Spanien**, so als lebte man dort: Behörden (*ayuntamiento, empadronamiento, NIE, cita previa*), Gesundheit (*centro de salud, médico de cabecera, tarjeta sanitaria, farmacia de guardia*), Geld und Arbeit (*nómina, contrato, Seguridad Social*), Wohnen (*alquiler, comunidad de vecinos*), Familie und Alltag (*reunión de padres*, *Renfe, metro, abono*, *mercado, supermercado*), Essen und Uhrzeiten in Spanien. Notruf: 112. Anrede: *tú* im Alltag, *usted* bei Behörden und gegenüber Älteren.
- **Aussprachehilfe** in deutschen Buchstaben mit Silben-Bindestrichen, betonte Silbe in Großbuchstaben: *hola* [O-la], *gracias* [GRA-thjas], *llamar* [ja-MAR], *jamón* [cha-MON] (ch wie in „Bach“), *niño* [NI-njo], *queso* [KE-so], *vino* [BI-no], *ciudad* [thju-DAD], *buenas noches* [BWE-nas NO-tsches]. Für den Doppellaut *ue* steht **we** (nicht „ue“, das Deutschsprachige als „ü“ lesen könnten), ebenso **je** für *ie* (*bien* [BJEN], nicht langes „ie“) und **ej** für *ei* (*seis* [SEJS], nicht „ai“); *rr* und *r* am Wortanfang stehen als **rr** (kräftig gerollt). Buchstaben, die man im Deutschen anders liest (*z, v, y, c, q, h, ñ*), kommen in der Aussprachehilfe nicht vor. Die Regeln stehen in der Hilfe der App, das Format prüft die Inhaltsprüfung.

## Didaktische Grundsätze

1. **Unten anfangen.** Erst Wörter, Bedeutungen, Buchstaben und Laute, dann Wortarten, dann erste Sätze. Keine Vorkenntnisse werden vorausgesetzt.
2. **Kein Fachbegriff ohne Beispiel.** Begriffe wie *Subjekt*, *Verb*, *Subjuntivo* werden erst an Beispielen erklärt, dann benutzt.
3. **Beispiel vor Regel.** Was bedeutet das? → Wozu brauchen wir es? → Beispiele (*Soy Anna. / Eres Pablo.*) → Beobachtung („ich → soy, du → eres“) → Regel → typischer Fehler → erst dann Übungen.
4. **Deutsch als Brücke.** Parallelen werden genutzt (*tú/usted* ≈ *du/Sie*, gleiche Satzstellung Subjekt–Verb–Objekt), Unterschiede werden benannt (*ser/estar* = beides „sein“, Subjekt fällt weg, doppelte Verneinung ist richtig, *gustar* funktioniert umgekehrt, *veintiuno* = „zwanzig und eins“).
5. **Kleine Portionen.** 4–8 neue Wörter pro Grammatiklektion, höchstens 12 in Wortlektionen; Übungsblöcke à 5 Aufgaben, kurze Erklärkarten.
6. **Lesen statt Hören.** Keine Hör- oder Sprechaufgaben. Aussprachehilfe in deutschen Buchstaben (abschaltbar), dazu freiwillig Anhören per Lautsprecher-Knopf (Stimme des Geräts).
7. **Nur Bekanntes verwenden.** Jede Aufgabe enthält nur spanische Wörter, die bis dahin eingeführt wurden. Das wird automatisch geprüft (`tests/content.test.ts`).
8. **Alltagsnah.** Begrüßung zu spanischen Tageszeiten, *tú* und *usted*, Formulare, Behörden, Arzt, Wohnung – so wie in Spanien.
9. **Ehrliche Fortschrittsanzeige.** „Gelernt“ erst nach richtigen Antworten an mindestens drei verschiedenen Tagen; Tests nur aus bearbeiteten Inhalten.
10. **Schreiben schrittweise.** Erst Wörter aus Buchstaben legen, dann einzelne Wörter tippen (mit *ñ*- und Akzent-Tasten), später Sätze.

## Forschungsgrundlage von Reihenfolge und Aufbau

### Allgemeine Befunde (wie in der Vorlage)

| Prinzip | Befund | Umsetzung |
|---|---|---|
| **Verteilt und abwechselnd lernen** (Spacing, Interleaving) | Verteiltes Üben führt zu deutlich besserem Behalten als geblocktes Üben (Metaanalyse: Cepeda u. a. 2006). Abwechselnd geübte Grammatikstrukturen werden langfristig besser behalten (Nakata & Suzuki 2019). Pan u. a. (2019) untersuchten genau die **spanische Verbkonjugation** (*pretérito* und *imperfecto*): Abwechselndes Üben war besser als geblocktes, wenn über mehrere Übungssitzungen verteilt geübt wurde; in einer einzigen Sitzung zeigte sich kein Vorteil. | Wortschatz- und Grammatiklektionen wechseln sich ab; jede Lektion wiederholt Aufgaben aus den vier vorherigen Lektionen; Wiederholungen über mehrere Tage (Leitner-System). |
| **Testeffekt** | Wer Gelerntes aktiv abruft, behält es länger (Roediger & Karpicke 2006). | Abschlusskontrolle, Wiederholungen und Tests. |
| **Keine Gegensätze und Fast-Synonyme in derselben Wortlektion** | Gleichzeitig neu gelernte Gegensätze und Fast-Synonyme werden häufiger verwechselt (Tinkham 1993; Waring 1997; Nation 2000). Thematisch zusammengehörige Wörter lernt man dagegen gut zusammen (Tinkham 1997). | Geprüfte Liste von Paaren in `tests/content.test.ts`. |
| **Wortfamilien bleiben zusammen** | Wörter einer Wortfamilie erleichtern sich gegenseitig das Lernen (Bauer & Nation 1993; Nation 2013). | z. B. *profesor/profesora*, *trabajar/trabajo*. |
| **Feste Wendungen früh** | Häufige Wendungen werden zuerst als Ganzes gelernt und erst später zerlegt (Myles, Hooper & Mitchell 1998). | *me gusta, lo siento, ¿qué tal?* früh als Wendung, die Regel dahinter später. |
| **Leseregeln früh und systematisch** | Systematischer Unterricht der Laut-Buchstaben-Beziehungen wirkt früh am besten (National Reading Panel 2000; Ehri u. a. 2001). Spanisch gehört zu den sehr regelmäßig geschriebenen Sprachen; Leseanfänger lernen das Entziffern dort schnell (Seymour, Aro & Erskine 2003). | Leseregeln (1) gleich nach dem Alphabet und vor den ersten Wortfeldern, Leseregeln (2) am Ende des Einstiegs. |

### Spanisch-spezifische Befunde

| Bereich | Befund | Umsetzung |
|---|---|---|
| **Niveaus und Inhalte** | Der *Plan curricular del Instituto Cervantes* beschreibt für Spanisch je Stufe Grammatik, Funktionen und Wortschatz (*nociones específicas*) nach dem Europäischen Referenzrahmen (Instituto Cervantes 2006). | Zuordnung der Themen zu A1–B2. |
| **Wortschatz nach Häufigkeit** | Davies (2006) ordnet die 5 000 häufigsten Wörter nach einem Korpus aus Spanien und Lateinamerika. | Häufige Wörter zuerst; wo Spanien und Lateinamerika verschiedene Wörter benutzen, nehmen wir das Wort aus Spanien. |
| **Indefinido und Imperfecto (Aspekt-Hypothese)** | Lernende verwenden das Indefinido zuerst bei abgeschlossenen Handlungen und das Imperfecto zuerst bei Zuständen (Andersen 1991; Bardovi-Harlig 2000). | Zuerst typische Fälle (Indefinido für Ereignisse, Imperfecto für Beschreibungen), dann Mischfälle; Indefinido vor dem Kontrast mit dem Imperfecto. |
| ***ser* und *estar*** | Beide Verben werden in Stufen erworben; Lernende übergeneralisieren zuerst *ser* (VanPatten 1987; Geeslin 2003). | *estar* für Ort und Befinden früh und getrennt einführen, die Abgrenzung später. |
| **Subjuntivo** | Lernende beherrschen die Moduswahl am Ende der Mittelstufe meist noch nicht, weil Nebensätze selbst noch Mühe machen (Collentine 1995). | Zuerst *que*-Sätze mit Indikativ, dann Subjuntivo mit klaren Auslösern, zuletzt schwierigere Fälle. |
| **Objektpronomen (Klitika)** | Brauchen lange; als feste Wendungen sind sie früh nutzbar (siehe „Feste Wendungen früh“). | *me gusta, lo siento* früh als Wendung, Objektpronomen systematisch ab A2. |

**Automatische Prüfungen:** Gegensatzpaare, der Wechsel von Wort- und Grammatiklektionen und die Lage der Leseregeln (Leseregeln (1) gleich nach dem Alphabet, Leseregeln (2) am Ende des Einstiegs) werden geprüft. Die übrigen Prüfungen der Erwerbsreihenfolge (*estar* für Ort vor der *ser/estar*-Abgrenzung, Subjuntivo erst nach *que*-Sätzen, Indefinido vor dem Kontrast mit dem Imperfecto) kommen mit den Lektionen, auf die sie sich beziehen (Etappen 3–5).

### Quellen

- Alfieri, L., Nokes-Malach, T. J. & Schunn, C. D. (2013). Learning through case comparisons: A meta-analytic review. *Educational Psychologist*, 48(2), 87–113.
- Andersen, R. W. (1991). Developmental sequences: The emergence of aspect marking in second language acquisition. In T. Huebner & C. A. Ferguson (Hg.), *Crosscurrents in Second Language Acquisition and Linguistic Theories* (S. 305–324). Amsterdam: John Benjamins.
- Bardovi-Harlig, K. (2000). *Tense and Aspect in Second Language Acquisition: Form, Meaning, and Use*. Oxford: Blackwell (Language Learning Monograph Series).
- Bauer, L. & Nation, P. (1993). Word families. *International Journal of Lexicography*, 6(4), 253–279.
- Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T. & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. *Psychological Bulletin*, 132(3), 354–380.
- Collentine, J. (1995). The development of complex syntax and mood-selection abilities by intermediate-level learners of Spanish. *Hispania*, 78(1), 122–135.
- Davies, M. (2006). *A Frequency Dictionary of Spanish: Core Vocabulary for Learners*. New York/London: Routledge.
- Ehri, L. C., Nunes, S. R., Stahl, S. A. & Willows, D. M. (2001). Systematic phonics instruction helps students learn to read. *Review of Educational Research*, 71(3), 393–447.
- Geeslin, K. L. (2003). A comparison of copula choice: Native Spanish speakers and advanced learners. *Language Learning*, 53(4), 703–764.
- Hu, M. & Nation, I. S. P. (2000). Unknown vocabulary density and reading comprehension. *Reading in a Foreign Language*, 13(1), 403–430.
- Instituto Cervantes (2006). *Plan curricular del Instituto Cervantes. Niveles de referencia para el español*. Madrid: Biblioteca Nueva. (Manche Ausgaben tragen das Jahr 2007.)
- Jarvis, S. & Pavlenko, A. (2008). *Crosslinguistic Influence in Language and Cognition*. New York: Routledge.
- Lee, S.-K. & Huang, H.-T. (2008). Visual input enhancement and grammar learning: A meta-analytic review. *Studies in Second Language Acquisition*, 30(3), 307–331.
- Mayer, R. E. (2009). *Multimedia Learning* (2. Aufl.). Cambridge University Press.
- Myles, F., Hooper, J. & Mitchell, R. (1998). Rote or rule? Exploring the role of formulaic language in classroom foreign language learning. *Language Learning*, 48(3), 323–363.
- Nakata, T. & Suzuki, Y. (2019). Mixed grammar exercises facilitate long-term retention: Effects of blocking, interleaving, and increasing practice. *The Modern Language Journal*, 103(3), 629–647.
- Nation, P. (2000). Learning vocabulary in lexical sets: Dangers and guidelines. *TESOL Journal*, 9(2), 6–10.
- Nation, I. S. P. (2013). *Learning Vocabulary in Another Language* (2. Aufl.). Cambridge University Press.
- National Reading Panel (2000). *Teaching Children to Read*. Washington, DC: National Institute of Child Health and Human Development.
- Norris, J. M. & Ortega, L. (2000). Effectiveness of L2 instruction: A research synthesis and quantitative meta-analysis. *Language Learning*, 50(3), 417–528.
- Odlin, T. (1989). *Language Transfer: Cross-Linguistic Influence in Language Learning*. Cambridge University Press.
- Pan, S. C., Tajran, J., Lovelett, J., Osuna, J. & Rickard, T. C. (2019). Does interleaved practice enhance foreign language learning? The effects of training schedule on Spanish verb conjugation skills. *Journal of Educational Psychology*, 111(7), 1172–1188. https://doi.org/10.1037/edu0000336
- Roediger, H. L. & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. *Psychological Science*, 17(3), 249–255.
- Seymour, P. H. K., Aro, M. & Erskine, J. M. (2003). Foundation literacy acquisition in European orthographies. *British Journal of Psychology*, 94(2), 143–174.
- Sharwood Smith, M. (1993). Input enhancement in instructed SLA: Theoretical bases. *Studies in Second Language Acquisition*, 15(2), 165–179.
- Spada, N. & Tomita, Y. (2010). Interactions between type of instruction and type of language feature: A meta-analysis. *Language Learning*, 60(2), 263–308.
- Tinkham, T. (1993). The effect of semantic clustering on the learning of second language vocabulary. *System*, 21(3), 371–380.
- Tinkham, T. (1997). The effects of semantic and thematic clustering on the learning of second language vocabulary. *Second Language Research*, 13(2), 138–163.
- VanPatten, B. (1987). Classroom learners' acquisition of *ser* and *estar*: Accounting for developmental patterns. In B. VanPatten, T. R. Dvorak & J. F. Lee (Hg.), *Foreign Language Learning: A Research Perspective*. Cambridge, MA: Newbury House. (Seitenangabe noch nicht am Original geprüft; Sekundärquellen zitieren S. 64.)
- Waring, R. (1997). The negative effects of learning words in semantic sets: A replication. *System*, 25(2), 261–274.

Die allgemeinen Quellen stammen aus dem Lehrplan der Vorlage. Die spanisch-spezifischen Angaben wurden am 01.12.2026 mit Verlags- und Bibliotheksangaben abgeglichen; offen ist nur die Seitenangabe bei VanPatten (1987).

## Theorie zum Nachlesen: Grammatik erklärt

Die Lektionen bleiben der Lernweg (erklären, üben, wiederholen); die Themenseiten sind das **Nachschlagewerk**. Jede Seite folgt demselben Aufbau wie in der Vorlage:

1. **Kurz gesagt** – die wichtigsten 3–5 Regeln.
2. **Wozu?** – Bedeutung und Gebrauch, mit Beispielen.
3. **Wie wird es gebildet?** – Schritt für Schritt, Satzbau-Bausteine in Rollenfarben, Tabellen.
4. **Deutsch und Spanisch** – was gleich ist, was anders ist.
5. **Abgrenzung** – Gegenüberstellung verwechselbarer Formen und Verweise („Leicht zu verwechseln“).
6. **Typische Fehler** Deutschsprachiger mit Korrektur und Begründung.
7. **Hier übst du das** – die Lektionen zum Thema; die Lektionen verweisen zurück.

Die wichtigsten Stolpersteine für Deutschsprachige, die die Seiten erklären: *ser* oder *estar* (beides „sein“), *Indefinido* oder *Imperfecto* (kein Aspekt-Unterschied im Deutschen), Subjuntivo (kein deutsches Gegenstück), *por* oder *para* (beides oft „für“), wegfallende Subjektpronomen, doppelte Verneinung, *gustar*, *a* vor Personen, Objektpronomen vor dem Verb, anderes Genus (*el coche, la mesa, el puente, la sal, el mar*), Adjektiv nach dem Nomen, Fragezeichen am Anfang, Uhrzeit (*las dos y media* = 2:30, anders gedacht als „halb drei“), Zahlen (*veintiuno* = „zwanzig und eins“), falsche Freunde (*embarazada, constipado, gimnasio, mantel, carta, largo, éxito, renta*), Aussprache (*z/ce/ci*, *j/ge/gi*, *ll*, *v = b*, stummes *h*, *r/rr*, Akzent).

**Geplante Gruppen** (Etappe 8, rund 60–70 Seiten): Satzbau · Zeiten · Fragen · Verben · Nomen und Pronomen · Ergänzungen (statt Fälle) · Präpositionen · Adjektive und Adverbien · Nebensätze · Modi und Stil · Alltag. Die empfohlene Reihenfolge folgt dem Kurs Stufe für Stufe, Grundlagen zuerst, per Test gesichert.

**Zurzeit (Platzhalter):** *Aussprache und Lesen: Wie liest man Spanisch?* (Alltag, Einstieg; verweist auf die Leseregeln (1)) · *Soy und eres: ich bin, du bist* (Verben, Einstieg; verweist auf „Soy“ und „Eres, es“).

| Prinzip | Befund | Umsetzung |
|---|---|---|
| **Explizite Erklärung** | Ausdrückliche Erklärung von Regeln wirkt im Durchschnitt stärker als reines Beispiellernen (Norris & Ortega 2000; Spada & Tomita 2010). | Jede Seite erklärt die Regel ausdrücklich, auf Deutsch, mit Fachbegriff und Beispielen. |
| **Muttersprache als Bezugspunkt** | Die Erstsprache beeinflusst das Lernen der Zweitsprache, im Guten wie im Schlechten (Odlin 1989; Jarvis & Pavlenko 2008). | Jede Seite vergleicht mit dem Deutschen und nennt die typischen Fehler, die aus dem Deutschen kommen. |
| **Vergleichen statt einzeln lernen** | Wer ähnliche Fälle direkt vergleicht, erkennt die entscheidenden Unterschiede besser (Alfieri, Nokes-Malach & Schunn 2013). | Gegenüberstellungen und „Leicht zu verwechseln“ auf jeder Seite. |
| **Hervorhebung** | Farbliche Hervorhebung lenkt die Aufmerksamkeit auf eine Form; als Ergänzung zur Erklärung sinnvoll (Sharwood Smith 1993; Lee & Huang 2008; Mayer 2009). | Gleiche Farbe = gleiche Aufgabe im Satz, mit Legende. |
| **Bekannter Wortschatz** | Ein Text wird gut verstanden, wenn fast alle Wörter bekannt sind (Hu & Nation 2000). | Die Beispiele benutzen nur Wörter bis zur Stufe der Seite (automatisch geprüft). |

## Aufbau jeder Lektion

| Abschnitt | Inhalt |
|---|---|
| 1. Einführung | Lernziel und kurze Einführung auf Deutsch |
| 2. Neue Wörter | Wortkarten: Spanisch (mit farbigem Artikel), Aussprachehilfe, Deutsch, Bild/Farbe, Beispiel, Hinweis; danach Übersicht |
| (kurze Wortübung) | Bei ≥ 3 neuen Wörtern direkt ein kleiner Block zum Wiedererkennen |
| 3. Erklärung | Erklärkarten mit Beispielen, Gegenüberstellung Deutsch ↔ Spanisch, Tabellen, Tipp und typischem Fehler |
| 4. Übungen | 15–60 Aufgaben in Blöcken à 5, vom Erkennen zum Bilden; falsche Antworten werden einmal wiederholt |
| 5. Wiederholung | Neue Beispiele, früher gelernte Wörter, Aufgaben aus den vorherigen Lektionen |
| 6. Abschlusskontrolle | 8 Aufgaben, ab 75 % gilt die Lektion als abgeschlossen; sonst neuer Versuch mit anderen Fragen |
| 7. Zusammenfassung | Was gelernt wurde, schwierige Wörter/Themen, Status jedes Wortes, nächste Lektion |

## Lehrplan-Gerüst (Plan)

Die genaue Einteilung in Kapitel und Lektionen entsteht Stufe für Stufe (Etappen 2–7) nach dem *Plan curricular* und der Forschung zur Erwerbsreihenfolge.

- **Einstieg (unter A1):** Was ist ein Wort? · bekannte Wörter (*hotel, taxi, chocolate, música*) · Alphabet · **Leseregeln (1) früh**: Vokale, *c/z*, *g/j*, stummes *h*, *ll/y*, *ñ*, *qu/gu*, *r/rr*, *v = b* · erste Wörter (Begrüßung, Menschen, Familie, Zuhause, Essen, Farben, Zahlen 0–100) · Wortarten (Nomen mit *el/la*, Verb, Adjektiv) · erste Sätze (*Es un/una …*, *Soy …*, *Eres / Es …*) · **Leseregeln (2)**: Betonung und Akzentzeichen, Doppellaute, Fremdwörter.
- **A1:** Kennenlernen (*Me llamo …*, *ser*, Herkunft, Sprachen, Alter, Adresse, Formulare) · Subjektpronomen und ihr Weglassen · Präsens auf *-ar*, *-er/-ir* mit *vosotros*, *tener* · Fragewörter mit Akzent, Ja/Nein-Fragen · Verneinung und doppelte Verneinung · Possessivbegleiter, Mehrzahl, Familie, Wohnung · *hay* oder *estar*, *ser* oder *estar* (Grundlagen) · Einkaufen (*quería*, Mengen, Preise, *lo/la/los/las*, *este/esta*) · Uhrzeit, Wochentage, Monate, Termine, Häufigkeit · Tagesablauf (reflexive Verben, Stammwechsel, *gustar*) · Stadt und Weg (*ir a*, *al/del*, Imperativ) · Körper und Gesundheit (*me duele*) · Kleidung (Angleichung der Adjektive) · Modalverben und Pläne (*poder, querer, tener que, hay que, ir a*) · Berufe, A1-Gesamtwiederholung.
- **A2:** Pretérito perfecto · Indefinido (regelmäßig, häufigste unregelmäßige) · Perfecto oder Indefinido · Imperfecto · direkte und indirekte Objektpronomen, *se lo* · *estar* + Gerundio, *acabar de, volver a, empezar a* · bejahter Imperativ mit Pronomen · Vergleich und Superlativ · Konnektoren, *que*-Sätze · *desde / hace / desde hace*, *por* und *para* (Grundlagen) · Futuro simple · Themen: Arzt, Behörden (*empadronamiento, NIE*), Bank, Verträge, Arbeit, Wohnung, Telefon (als Lesetext), WhatsApp, E-Mail, Hobbys, Gefühle, Reisen, Reklamationen.
- **B1:** Indefinido oder Imperfecto, Pluscuamperfecto · Subjuntivo presente (Wunsch, Gefühl, Zweifel, Aufforderung, *para que*, *cuando* + Subjuntivo, verneinter Imperativ) · Condicional, *si*-Sätze Typ 1 · Relativsätze · Passiv und *se* · indirekte Rede · Konnektoren · *por* oder *para* vertieft, Verben mit Präposition · Themen: Meinung, formelle E-Mail, Beschwerde, Behördenbriefe, Nachrichten, Arztbriefe, Versicherungen, Arbeitsvertrag, *nómina*, Medien, Betrug im Internet, Gesellschaft.
- **B1+:** Subjuntivo imperfecto, *si*-Sätze Typ 2 · *ser/estar* vertieft · zweiteilige Konnektoren · Wiederholung aller Zeiten und Modi · Lesestrategien · typische Fehler Deutschsprachiger · Online-Kauf, Schule, Konflikte, Mischaufgaben.
- **B2:** Subjuntivo nach Konjunktionen und im Relativsatz · *si*-Sätze Typ 3, Condicional compuesto · Vermutungen · indirekte Rede vollständig · Amtssprache und Nominalstil · Perífrasis · Gesprächswörter und Redewendungen · Arbeitswelt, Bewerbung, Wirtschaft, Gesellschaft, Umwelt, Nachrichten, Politik (neutral) · Argumentieren, Zusammenfassen, selbstständiges Lesen · ehrlicher Hinweis am Ende: Der Abschluss der Lektionen ist keine bestandene B2-Prüfung (DELE B2).

## Übersicht (aktueller Inhalt)

✅ = fertige Lektion, 🧪 = Platzhalter (wird ersetzt), ⏳ = geplant

### Stufe 0 · Einstieg – Einstieg ins Spanische

30 Lektionen, 191 Wörter (jedes mit Aussprachehilfe), rund 1 400 Übungen je Durchgang. Die Zahlen in Klammern: neue Wörter, Übungen je Durchgang.

**Kapitel 1: Spanisch kennenlernen** – Was ist ein Wort? Wörter, die du schon kennst, und das spanische Alphabet.
- 1.1 Wörter und ihre Bedeutung: Was ist ein Wort? ✅ (6, 45) · Wörter, die du schon kennst ✅ (8, 53)
- 1.2 Das Alphabet: Das spanische Alphabet ✅ (6, 46)

**Kapitel 2: Leseregeln (1)** – Vokale, c und z, g und j, h, ll, ñ, r und v.
- 2.1 Richtig lesen: Vokale: kurz und klar ✅ (6, 46) · c, z und qu ✅ (6, 46) · g, j und gu ✅ (6, 45) · h, ll, y und ñ ✅ (7, 48) · r, rr, b und v ✅ (6, 47)

**Kapitel 3: Erste Wörter** – Grüßen und höflich sein, Menschen und Familie, Zuhause und Essen, Farben und Zahlen bis 100.
- 3.1 Grüßen und höflich sein: Buenos días – grüßen zu jeder Tageszeit ✅ (5, 44) · ¿Qué tal? – Wie geht’s? ✅ (7, 48) · Perdón, no entiendo ✅ (7, 49)
- 3.2 Menschen und Familie: Menschen ✅ (8, 50) · Die Familie ✅ (9, 50)
- 3.3 Zuhause und Essen: Zuhause ✅ (7, 50) · Essen und Trinken ✅ (8, 52)
- 3.4 Farben: Farben ✅ (7, 52)
- 3.5 Zahlen: 0 bis 5 ✅ (6, 44) · 6 bis 10 ✅ (5, 45) · 11 bis 20 ✅ (10, 50) · 20 bis 100 ✅ (9, 49)

**Kapitel 4: Wortarten** – Nomen mit *el* und *la*, Verben und Adjektive.
- 4.1 Nomen und Artikel: Was ist ein Nomen? – el und la ✅ (6, 52)
- 4.2 Verben: Was ist ein Verb? ✅ (8, 52)
- 4.3 Adjektive: Wie ist es? – Adjektive ✅ (6, 46)

**Kapitel 5: Erste Sätze** – Was ist das? Wer bin ich? Wer bist du?
- 5.1 Was ist das?: ¿Qué es? – Es un / una … ✅ (5, 43)
- 5.2 Ich, du, er, sie: Ich bin … – Soy … ✅ (5, 43) · Du bist, er ist, sie ist – eres, es ✅ (4, 40)
- 5.3 Kurze Texte verstehen: Kurze Texte verstehen ✅ (3, 37)

**Kapitel 6: Leseregeln (2)** – Betonung und Akzentzeichen, Doppellaute und Fremdwörter.
- 6.1 Noch mehr Regeln: Betonung und Akzentzeichen ✅ (5, 48) · Doppellaute ✅ (5, 46) · Fremdwörter: x, k, w und y ✅ (5, 46)

**Didaktische Entscheidungen im Einstieg**
- **Leseregeln früh:** Nach dem Alphabet kommen sofort die Leseregeln (1) – jede Regel mit Buchstabenkarten, Beispielwörtern und Aufgaben „Wie liest man …?“. Die Leseregeln (2) (Betonung, Doppellaute, Fremdwörter) stehen am Ende, wenn genug Wörter bekannt sind.
- **Kontrast zum Deutschen**, wo er stolpern lässt: *z/ce/ci* = th, *j* = ch wie in „Bach“, *ll* = j, *v* = b, *ie* = je (kein langes i), *ei* = e + i (kein „ai“), das *e* am Wortende deutlich; Nomen klein geschrieben; Adjektiv hinter dem Nomen; anderes Genus (*el coche, la mesa, el sol, la luna*).
- **Artikel:** *el/la* von Anfang an farbig, erklärt in „Was ist ein Nomen?“ mit Regel (*-o/-a*) und Ausnahmen (*el día, la mano*); die Artikel-Übung beginnt erst dort. *el agua* wird beim Essen als Besonderheit vorgestellt.
- **Feste Wendungen früh:** *¿qué tal?, lo siento, no entiendo, más despacio, por favor, de nada* als Ganzes, die Grammatik dahinter später.
- **Sätze mit *es* als Vorschau:** Bei den Farben erscheinen erste Sätze (*El limón es amarillo.*) zum Verstehen; gebildet werden sie ab „Was ist das?“.
- **Schreiben schrittweise:** Buchstaben legen ab dem Alphabet, erstes Tippen am Ende (*él*, *lápiz*) mit den Sondertasten.

### Stufen 1–5 · A1, A2, B1, B1+, B2

Je eine geplante Lektion „… wird gerade geschrieben“ mit den Themen der Stufe ⏳.
