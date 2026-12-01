// Hilfe: Bedienung, Aussprachehilfe, Sonderzeichen, Installation auf dem iPhone, Bedeutung der Status.
import type { ReactNode } from 'react';
import { paths } from '../router';
import { Card, Es, InfoBox, Page, RoleLegend, StatusPill, TopBar } from '../ui/kit';
import { ROLES } from '../engine/text';
import { Icon } from '../ui/Icon';

function Q({ title, children, id }: { title: string; children: ReactNode; id?: string }) {
  return (
    <Card className="mb-3">
      <h2 className="mb-2 text-lg font-bold" id={id}>
        {title}
      </h2>
      <div className="space-y-2 leading-relaxed text-ink-soft">{children}</div>
    </Card>
  );
}

/** Eine Regel der Aussprachehilfe: Schreibung in der Hilfe, Erklärung, Beispiel. */
const RULES: { sign: string; how: ReactNode; ex: string; aus: string }[] = [
  { sign: 'GROSS', how: 'Die Silbe in Großbuchstaben wird betont.', ex: 'hola', aus: 'O-la' },
  { sign: 'th', how: <>wie das englische „th“ in „think“: Zunge zwischen die Zähne. So spricht man in Spanien <Es>z</Es>, <Es>ce</Es> und <Es>ci</Es>.</>, ex: 'gracias', aus: 'GRA-thjas' },
  { sign: 'ch', how: <>immer wie in „Bach“. So spricht man <Es>j</Es>, <Es>ge</Es> und <Es>gi</Es>.</>, ex: 'jamón', aus: 'cha-MON' },
  { sign: 'tsch', how: <>wie in „Deutsch“. So spricht man das spanische <Es>ch</Es>.</>, ex: 'noche', aus: 'NO-tsche' },
  { sign: 'j', how: <>wie in „ja“. So spricht man <Es>ll</Es> und <Es>y</Es>.</>, ex: 'llamar', aus: 'ja-MAR' },
  { sign: 'nj', how: <>wie in „Lasagne“. So spricht man <Es>ñ</Es>.</>, ex: 'niño', aus: 'NI-njo' },
  { sign: 'b', how: <>weiches b. <Es>b</Es> und <Es>v</Es> klingen im Spanischen gleich.</>, ex: 'vino', aus: 'BI-no' },
  { sign: 'k', how: <>So spricht man <Es>qu</Es> und <Es>c</Es> vor a, o, u. Das u in <Es>qu</Es> hört man nicht.</>, ex: 'queso', aus: 'KE-so' },
  { sign: 'we, je …', how: 'Ein u oder i vor einem anderen Vokal klingt kurz wie w oder j – nie wie „ü“ oder ein langes „ie“.', ex: 'buenas', aus: 'BWE-nas' },
  { sign: 'ej', how: <>e und ein kurzes i – nicht wie das deutsche „ei“.</>, ex: 'seis', aus: 'SEJS' },
  { sign: 's', how: 'immer scharf wie in „Bus“, nie summend wie in „Sonne“.', ex: 'casa', aus: 'KA-sa' },
  { sign: 'r · rr', how: <>r: einmal kurz mit der Zungenspitze gerollt. rr: kräftig gerollt, so wie <Es>rr</Es> und <Es>r</Es> am Wortanfang.</>, ex: 'perro', aus: 'PE-rro' },
  { sign: '(kein h)', how: <>Das spanische <Es>h</Es> ist stumm. In der Aussprachehilfe fehlt es deshalb.</>, ex: 'hola', aus: 'O-la' },
  { sign: 'e am Ende', how: 'Ein e am Wortende spricht man deutlich wie in „Café“, nicht verschluckt.', ex: 'noche', aus: 'NO-tsche' },
];

export function HelpPage() {
  return (
    <>
      <TopBar title="Hilfe" back={paths.home()} backLabel="Startseite" home={false} />
      <Page>
        <h1 className="mb-4 text-2xl font-bold">Hilfe</h1>
        <Q title="Wie funktioniert die App?">
          <p>Der Kurs beginnt bei null. Jede Lektion hat dieselben Schritte:</p>
          <ol className="list-decimal space-y-1 pl-5">
            <li>
              <strong>Einführung:</strong> Du siehst, was du heute lernst.
            </li>
            <li>
              <strong>Neue Wörter:</strong> Die Wörter kommen einzeln, mit deutscher Bedeutung.
            </li>
            <li>
              <strong>Erklärung:</strong> Das Thema wird einfach und mit Beispielen erklärt.
            </li>
            <li>
              <strong>Übung:</strong> In kleinen Abschnitten, jeder mit 5 Aufgaben.
            </li>
            <li>
              <strong>Wiederholung:</strong> Dasselbe Thema mit neuen Beispielen, gemischt mit früheren Lektionen.
            </li>
            <li>
              <strong>Abschlusskontrolle:</strong> Damit die Lektion fertig ist, musst du die meisten Fragen richtig beantworten.
            </li>
            <li>
              <strong>Zusammenfassung:</strong> Was hast du gelernt? Was solltest du wiederholen?
            </li>
          </ol>
          <p>Eine falsche Antwort ist kein Problem: Dieselbe Aufgabe kommt etwas später noch einmal.</p>
        </Q>
        <Q title="Was ist „Grammatik erklärt“?">
          <p>
            Unter <strong>„Grammatik erklärt“</strong> auf der Startseite stehen alle Grammatikthemen, geordnet in Gruppen: Satzbau, Zeiten, Fragen, Verben und vieles mehr. Wenn du ein Thema
            antippst, öffnet sich eine ausführliche Erklärung: Wie bildet man es? Wann benutzt man es? Was ist anders als im Deutschen? Welche Fehler passieren oft? Was verwechselt man leicht?
          </p>
          <p>
            Du kannst die Themen auf drei Arten sortieren: <strong>Empfohlen</strong> (die Themen bauen aufeinander auf – du liest sie der Reihe nach, ab Thema 1),{' '}
            <strong>Schwierigkeit</strong> (vom leichtesten zum schwersten: Einstieg, A1 … B2) und <strong>Gruppen</strong> (Satzbau, Zeiten, Verben …). Deine Wahl wird gespeichert; auch
            „Nächstes Thema“ auf einer Themenseite folgt dieser Reihenfolge.
          </p>
          <p>
            Schreib ein Wort in das Suchfeld (zum Beispiel <Es>estar</Es> oder „Vergangenheit“), dann findest du das Thema sofort. Auch in den Lektionen gibt es Abkürzungen zu den Themen; mit{' '}
            <strong>„Zurück zur Lektion“</strong> kommst du danach wieder an deine Stelle.
          </p>
          <p>Die Farben in den Beispielen zeigen, welche Aufgabe ein Wort im Satz hat:</p>
          <RoleLegend roles={ROLES} />
        </Q>
        <Q title="Geht meine Stelle verloren?">
          <p>
            Nein. Jede Antwort wird sofort gespeichert. Auch wenn du die App schließt, bringt dich der Knopf <strong>„Weiterlernen“</strong> auf der Startseite wieder an deine Stelle.
          </p>
        </Q>
        <Q title="Was steht in den eckigen Klammern?" id="aussprachehilfe">
          <p>
            Das ist die <strong>Aussprachehilfe</strong>: So spricht man das spanische Wort ungefähr aus, geschrieben mit deutschen Buchstaben. Die Bindestriche trennen die Silben. Beispiel:{' '}
            <Es>gracias</Es> <span className="font-semibold">[GRA-thjas]</span>. In den Einstellungen kannst du sie ausschalten.
          </p>
          <p>Die meisten Buchstaben liest du wie im Deutschen. Diese Zeichen haben eine besondere Bedeutung:</p>
          <ul className="space-y-2" data-testid="aus-rules">
            {RULES.map((r) => (
              <li key={r.sign} className="rounded-xl bg-bg p-2">
                <span className="font-bold text-ink">{r.sign}</span> – {r.how}{' '}
                <span className="whitespace-nowrap">
                  Beispiel: <Es className="font-semibold text-ink">{r.ex}</Es> [{r.aus}]
                </span>
              </li>
            ))}
          </ul>
          <p>Alle Vokale (a, e, i, o, u) sind kurz und klar. Ein Strich auf einem Vokal (á, é, í, ó, ú) zeigt die betonte Silbe.</p>
        </Q>
        <Q title="Die farbigen kleinen Wörter (el, la)">
          <p>
            Im Spanischen steht vor einem Nomen <span className="font-bold text-el">el</span> (männlich) oder <span className="font-bold text-la">la</span> (weiblich). Die Farben helfen beim
            Merken: <span className="font-bold text-el">el</span> = blau, <span className="font-bold text-la">la</span> = rot. In der Mehrzahl heißen sie{' '}
            <span className="font-bold text-el">los</span> und <span className="font-bold text-la">las</span>.
          </p>
          <p>
            Lerne jedes Nomen zusammen mit seinem Artikel. Oft hilft die Endung (-o meist männlich, -a meist weiblich), aber es gibt Ausnahmen wie <Es>el día</Es> oder <Es>la mano</Es>.
          </p>
        </Q>
        <Q title="Wie tippe ich ñ, á oder ¿?">
          <p>
            Bei Aufgaben zum Eintippen gibt es unter dem Eingabefeld Knöpfe für <Es>ñ á é í ó ú ü ¿ ¡</Es>. Mit dem Knopf <strong>⇧</strong> bekommst du die Großbuchstaben (
            <Es>Ñ Á É Í Ó Ú</Es>).
          </p>
          <p>
            Vergisst du einen Akzent, zählt die Antwort trotzdem als richtig – du bekommst aber einen Hinweis. Das <Es>ñ</Es> ist dagegen ein eigener Buchstabe: <Es>año</Es> (Jahr) ist
            etwas anderes als <Es>ano</Es>. Die Zeichen <Es>¿</Es> und <Es>¡</Es> am Satzanfang darfst du beim Tippen weglassen.
          </p>
        </Q>
        <Q title="Was bedeuten die Status?">
          <div className="flex flex-col gap-2">
            <p>
              <StatusPill status="new" /> Noch nicht geübt.
            </p>
            <p>
              <StatusPill status="learning" /> Du hast angefangen, es zu lernen.
            </p>
            <p>
              <StatusPill status="review" /> Zeit zum Wiederholen – oder du hast einen Fehler gemacht.
            </p>
            <p>
              <StatusPill status="learned" /> An mindestens 3 verschiedenen Tagen richtig beantwortet.
            </p>
            <p>
              <StatusPill status="mastered" /> Auch nach einer langen Pause noch richtig beantwortet.
            </p>
          </div>
          <p>Ein Wort ist nicht nach einer einzigen richtigen Antwort „gelernt“. Man muss es an verschiedenen Tagen wiederholen. So bleibt es im Gedächtnis.</p>
        </Q>
        <Q title="Auf dem iPhone wie eine App öffnen">
          <ol className="list-decimal space-y-1 pl-5">
            <li>
              Öffne diese Seite in <strong>Safari</strong>.
            </li>
            <li>
              Tippe unten auf <strong>Teilen</strong> (das Viereck mit dem Pfeil nach oben).
            </li>
            <li>
              Scrolle nach unten und tippe auf <strong>„Zum Home-Bildschirm“</strong>.
            </li>
            <li>
              Tippe oben rechts auf <strong>„Hinzufügen“</strong>.
            </li>
          </ol>
          <p>
            Jetzt ist auf deinem Home-Bildschirm das Symbol <strong>„Spanisch“</strong>. Öffne die App immer über dieses Symbol. So bleibt dein Lernstand sicher gespeichert.
          </p>
        </Q>
        <Q title="Geht das auch ohne Internet?">
          <p>Ja. Nachdem du die App einmal geöffnet hast, funktioniert sie auch ohne Internet.</p>
        </Q>
        <Q title="Und wenn ich das Handy wechsle?">
          <p>
            Speichere in den Einstellungen mit <strong>„Sicherung erstellen“</strong> deinen Lernstand als Datei. Auf dem neuen Handy wählst du in den Einstellungen{' '}
            <strong>„Sicherung laden“</strong>.
          </p>
        </Q>
        <Q title="Kann ich mir die Wörter anhören?">
          <p>
            Ja. Bei neuen Wörtern gibt es den Knopf <Icon name="speaker" size={18} className="inline align-text-bottom text-petrol" /> <strong>Anhören</strong>. Wenn du ihn antippst, wird das Wort
            auf Spanisch vorgelesen.
          </p>
          <p>
            Vorgelesen wird mit der spanischen Stimme deines Geräts: kostenlos und auf dem iPhone ohne Internet. Eine Stimme aus Spanien hat immer Vorrang. Gibt es auf dem Gerät nur eine Stimme aus
            Lateinamerika, liest diese vor, und du bekommst einen Hinweis. Eine Stimme in einer anderen Sprache wird nie benutzt.
          </p>
          <p>
            <strong>Stimme aus Spanien laden:</strong> iPhone-Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Spanisch (Spanien). Hörst du nichts, mach den Ton lauter und
            schalte den Stummschalter aus.
          </p>
          <p>
            Es gibt kein Mikrofon: Die App hört dir nie zu, und du musst nicht sprechen. Das Anhören ist freiwillig; in den Einstellungen kannst du das Tempo ändern oder es ausschalten.
          </p>
        </Q>
        <InfoBox tone="petrol" icon="star">
          Jeden Tag ein bisschen lernen ist besser als einmal ganz viel. 10 bis 15 Minuten am Tag reichen!
        </InfoBox>
      </Page>
    </>
  );
}
