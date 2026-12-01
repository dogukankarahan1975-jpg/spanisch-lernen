// Aussprache anhören: Vorlesetexte aller Wörter und Wahl der deutschen Stimme.
import { describe, expect, it } from 'vitest';
import { readyLessons } from '../src/content';
import { pickGermanVoice, speechText, voiceScore } from '../src/ui/speech';

describe('Aussprache: Vorlesetext', () => {
  const cases: [string, string | undefined, string][] = [
    ['Tisch', 'der', 'der Tisch'],
    ['hallo', undefined, 'hallo'],
    ['Das ist …', undefined, 'Das ist'],
    ['Wie alt …?', undefined, 'Wie alt?'],
    ['… am Apparat', undefined, 'am Apparat'],
    ['Liebe … / Lieber …', undefined, 'Liebe, Lieber'],
    ['Wissen Sie, …?', undefined, 'Wissen Sie?'],
    ['einerseits …, andererseits …', undefined, 'einerseits, andererseits'],
    ['Der Grund dafür ist, …', undefined, 'Der Grund dafür ist'],
    ['Wenn ich doch …!', undefined, 'Wenn ich doch!'],
    ['zum Beispiel (z. B.)', undefined, 'zum Beispiel'],
    ['die künstliche Intelligenz (KI)', undefined, 'die künstliche Intelligenz'],
    ['ist … zu …', undefined, 'ist zu'],
    ['je …, desto …', undefined, 'je, desto'],
    ['Ich {lasse} mein Auto {reparieren}.', undefined, 'Ich lasse mein Auto reparieren.'],
  ];
  for (const [de, art, want] of cases) {
    it(`${art ? art + ' ' : ''}${de} → ${want}`, () => expect(speechText(de, art)).toBe(want));
  }

  it('jedes Wort und jeder Beispielsatz aller Lektionen ergibt einen sauberen Vorlesetext', () => {
    const bad: string[] = [];
    let n = 0;
    for (const l of readyLessons) {
      for (const w of l.words) {
        n++;
        const t = speechText(w.de, w.art);
        if (!t || /[…()/_]|\.\.\.|\s{2}|^[,.;:!?]|[,;:]$/.test(t) || !/[A-Za-zÄÖÜäöüß]/.test(t)) bad.push(`${l.id}/${w.id}: "${t}"`);
        if (w.art && !t.startsWith(`${w.art} `)) bad.push(`${l.id}/${w.id}: Artikel fehlt in "${t}"`);
        if (w.ex) {
          const e = speechText(w.ex.de);
          if (!e || /[…()/_]|\s{2}/.test(e)) bad.push(`${l.id}/${w.id} (Beispiel): "${e}"`);
        }
      }
    }
    expect(n).toBeGreaterThanOrEqual(10);
    expect(bad).toEqual([]);
  });
});

describe('Aussprache: Wahl der Stimme', () => {
  it('nimmt nie eine nicht-deutsche Stimme', () => {
    expect(pickGermanVoice([{ name: 'Samantha', lang: 'en-US' }, { name: 'Yelda', lang: 'tr-TR' }])).toBeUndefined();
    expect(voiceScore({ name: 'Samantha', lang: 'en-US' })).toBeNull();
    expect(pickGermanVoice([])).toBeUndefined();
  });

  it('bevorzugt Anna (de-DE) vor Spaßstimmen und fremden Sprachen', () => {
    const v = pickGermanVoice([
      { name: 'Samantha', lang: 'en-US', localService: true },
      { name: 'Eddy (Deutsch (Deutschland))', lang: 'de-DE', localService: true },
      { name: 'Grandma (Deutsch (Deutschland))', lang: 'de-DE', localService: true },
      { name: 'Anna', lang: 'de-DE', localService: true },
    ]);
    expect(v?.name).toBe('Anna');
  });

  it('bevorzugt verbesserte Stimmen und de-DE vor de-CH', () => {
    expect(pickGermanVoice([{ name: 'Anna', lang: 'de-DE', localService: true }, { name: 'Anna (Enhanced)', lang: 'de-DE', localService: true }])?.name).toBe('Anna (Enhanced)');
    expect(pickGermanVoice([{ name: 'Petra', lang: 'de-CH' }, { name: 'Markus', lang: 'de_DE' }])?.name).toBe('Markus');
  });

  it('nimmt eine Spaßstimme nur, wenn es keine andere deutsche Stimme gibt', () => {
    expect(pickGermanVoice([{ name: 'Eddy', lang: 'de-DE' }, { name: 'Samantha', lang: 'en-US' }])?.name).toBe('Eddy');
  });
});
