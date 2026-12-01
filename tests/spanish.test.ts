// Spanische Wortformen nach Regeln (content/spanish.ts) und die Erklärkarten der Wortlektionen (content/vocab.ts).
import { describe, expect, it } from 'vitest';
import {
  adjectiveFormList,
  adjectiveForms,
  genderHint,
  indefinidoFrom,
  isGenderException,
  markIrregular,
  participleOf,
  pluralArticle,
  pluralForm,
  pluralOf,
  regularIndefinido,
  regularPresent,
  stressedGroup,
  verbBase,
  vowelGroups,
} from '../src/content/spanish';
import { A, N, V, autoId, verbInfo, vocab } from '../src/content/vocab';
import type { Article } from '../src/content/types';

describe('Betonung', () => {
  const stressed = (w: string) => {
    const g = vowelGroups(w)[stressedGroup(w)];
    return w.slice(g.start, g.end + 1);
  };
  it('findet die betonte Silbe nach den Regeln und am Akzent', () => {
    expect(stressed('casa')).toBe('a'); // ca-sa: vorletzte Silbe
    expect(stressed('joven')).toBe('o'); // auf -n: vorletzte
    expect(stressed('papel')).toBe('e'); // auf Konsonant (nicht n, s): letzte
    expect(stressed('canción')).toBe('ió'); // Akzent
    expect(stressed('lápiz')).toBe('á');
    expect(stressed('ciudad')).toBe('a'); // iu ist ein Doppellaut
  });
  it('stummes u nach q und g zählt nicht als Silbe, ü schon', () => {
    expect(vowelGroups('queso')).toHaveLength(2);
    expect(vowelGroups('guitarra')).toHaveLength(3);
    expect(vowelGroups('pingüino')).toHaveLength(3);
  });
});

describe('Mehrzahl', () => {
  const cases: [string, string][] = [
    ['casa', 'casas'],
    ['café', 'cafés'],
    ['menú', 'menús'],
    ['papel', 'papeles'],
    ['ciudad', 'ciudades'],
    ['mujer', 'mujeres'],
    ['rey', 'reyes'],
    ['mes', 'meses'],
    ['bus', 'buses'],
    ['lápiz', 'lápices'],
    ['luz', 'luces'],
    ['raíz', 'raíces'],
    ['canción', 'canciones'],
    ['autobús', 'autobuses'],
    ['inglés', 'ingleses'],
    ['alemán', 'alemanes'],
    ['jardín', 'jardines'],
    ['país', 'países'],
    ['joven', 'jóvenes'],
    ['examen', 'exámenes'],
    ['imagen', 'imágenes'],
    ['orden', 'órdenes'],
    ['árbol', 'árboles'],
    ['móvil', 'móviles'],
    ['lunes', 'lunes'],
    ['crisis', 'crisis'],
    ['cumpleaños', 'cumpleaños'],
    ['tórax', 'tórax'],
    ['fin de semana', 'fines de semana'],
  ];
  for (const [sg, pl] of cases) it(`${sg} → ${pl}`, () => expect(pluralOf(sg)).toBe(pl));

  it('Angaben der Lektion gehen vor; "-" heißt: keine Mehrzahl', () => {
    expect(pluralForm({ es: 'mesa' })).toBe('mesas');
    expect(pluralForm({ es: 'carácter', pl: 'caracteres' })).toBe('caracteres');
    expect(pluralForm({ es: 'gente', pl: '-' })).toBeUndefined();
  });

  it('Artikel der Mehrzahl: los / las – auch las aguas', () => {
    expect(pluralArticle({ art: 'el' })).toBe('los');
    expect(pluralArticle({ art: 'la' })).toBe('las');
    expect(pluralArticle({ art: 'el', fem: true })).toBe('las');
  });
});

describe('Artikel: Regeln und Ausnahmen', () => {
  const n = (art: Article, es: string, fem?: boolean) => ({ es, art, fem, pos: 'noun' });
  it('erkennt die Ausnahmen aus dem Bauauftrag', () => {
    for (const es of ['día', 'mapa', 'problema', 'idioma']) expect(genderHint(n('el', es)), es).toBe('masc-a');
    for (const es of ['mano', 'foto', 'moto', 'radio']) expect(genderHint(n('la', es)), es).toBe('fem-o');
    for (const es of ['agua', 'aula']) expect(genderHint(n('el', es, true)), es).toBe('fem-el');
    for (const [art, es] of [['el', 'día'], ['la', 'mano'], ['el', 'agua']] as const) expect(isGenderException(n(art, es, es === 'agua')), es).toBe(true);
  });
  it('regelmäßige Nomen sind keine Ausnahme', () => {
    expect(genderHint(n('la', 'mesa'))).toBe('regular-a');
    expect(genderHint(n('el', 'libro'))).toBe('regular-o');
    expect(genderHint(n('el', 'coche'))).toBe('other');
    expect(isGenderException(n('la', 'mesa'))).toBe(false);
    expect(isGenderException({ es: 'mapa', art: 'el', pos: 'verb' })).toBe(false);
  });
});

describe('Adjektive passen sich an', () => {
  it('-o/-a/-os/-as', () => expect(adjectiveForms('rojo')).toEqual({ m: 'rojo', f: 'roja', mPl: 'rojos', fPl: 'rojas' }));
  it('-e/-es', () => expect(adjectiveForms('grande')).toEqual({ m: 'grande', f: 'grande', mPl: 'grandes', fPl: 'grandes' }));
  it('Konsonant + -es', () => {
    expect(adjectiveForms('azul')).toEqual({ m: 'azul', f: 'azul', mPl: 'azules', fPl: 'azules' });
    expect(adjectiveForms('feliz').mPl).toBe('felices');
    expect(adjectiveForms('joven').mPl).toBe('jóvenes');
  });
  it('-or → -ora, aber nicht bei mejor, peor, mayor, menor', () => {
    expect(adjectiveForms('trabajador')).toEqual({ m: 'trabajador', f: 'trabajadora', mPl: 'trabajadores', fPl: 'trabajadoras' });
    expect(adjectiveForms('mejor')).toEqual({ m: 'mejor', f: 'mejor', mPl: 'mejores', fPl: 'mejores' });
  });
  it('Herkunft: weibliche Form aus den Angaben', () => {
    expect(adjectiveForms('español', 'española')).toEqual({ m: 'español', f: 'española', mPl: 'españoles', fPl: 'españolas' });
    expect(adjectiveForms('alemán', 'alemana')).toEqual({ m: 'alemán', f: 'alemana', mPl: 'alemanes', fPl: 'alemanas' });
    expect(adjectiveForms('inglés', 'inglesa').mPl).toBe('ingleses');
  });
  it('Anzeige ohne doppelte Formen', () => {
    expect(adjectiveFormList('alto')).toEqual(['alto', 'alta', 'altos', 'altas']);
    expect(adjectiveFormList('azul')).toEqual(['azul', 'azules']);
  });
});

describe('Verben', () => {
  it('Infinitiv zerlegen, auch reflexiv', () => {
    expect(verbBase('levantarse')).toEqual({ base: 'levantar', stem: 'levant', cls: 'ar', reflexive: true });
    expect(verbBase('oír')).toMatchObject({ base: 'oír', cls: 'ir', reflexive: false });
    expect(verbBase('base').reflexive).toBe(false);
  });

  it('regelmäßiges Präsens', () => {
    expect(regularPresent('hablar')).toEqual(['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan']);
    expect(regularPresent('comer')).toEqual(['como', 'comes', 'come', 'comemos', 'coméis', 'comen']);
    expect(regularPresent('vivir')).toEqual(['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven']);
  });

  it('Partizipien: regelmäßig und die unregelmäßigen aus dem Bauauftrag', () => {
    const want: Record<string, string> = {
      hablar: 'hablado',
      comer: 'comido',
      vivir: 'vivido',
      leer: 'leído',
      oír: 'oído',
      levantarse: 'levantado',
      hacer: 'hecho',
      decir: 'dicho',
      ver: 'visto',
      escribir: 'escrito',
      poner: 'puesto',
      volver: 'vuelto',
      abrir: 'abierto',
      romper: 'roto',
      morir: 'muerto',
      devolver: 'devuelto',
      ponerse: 'puesto',
      // regelmäßig, obwohl sie wie volver/ver aussehen
      mover: 'movido',
      llover: 'llovido',
    };
    for (const [inf, part] of Object.entries(want)) expect(participleOf(inf), inf).toBe(part);
  });

  it('Indefinido nach der Regel, mit Schreibänderungen', () => {
    expect(regularIndefinido('hablar')).toEqual(['hablé', 'hablaste', 'habló', 'hablamos', 'hablasteis', 'hablaron']);
    expect(regularIndefinido('comer')).toEqual(['comí', 'comiste', 'comió', 'comimos', 'comisteis', 'comieron']);
    expect(regularIndefinido('buscar')[0]).toBe('busqué');
    expect(regularIndefinido('llegar')[0]).toBe('llegué');
    expect(regularIndefinido('empezar')[0]).toBe('empecé');
    expect(regularIndefinido('leer')).toEqual(['leí', 'leíste', 'leyó', 'leímos', 'leísteis', 'leyeron']);
    expect(regularIndefinido('construir')).toEqual(['construí', 'construiste', 'construyó', 'construimos', 'construisteis', 'construyeron']);
  });

  it('Indefinido aus den angegebenen Formen', () => {
    expect(indefinidoFrom('tuve', 'tuvo', 'tener')).toEqual(['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron']);
    expect(indefinidoFrom('hice', 'hizo', 'hacer')).toEqual(['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron']);
    expect(indefinidoFrom('dije', 'dijo', 'decir').at(-1)).toBe('dijeron');
    expect(indefinidoFrom('pedí', 'pidió', 'pedir')).toEqual(['pedí', 'pediste', 'pidió', 'pedimos', 'pedisteis', 'pidieron']);
    expect(indefinidoFrom('dormí', 'durmió', 'dormir').at(-1)).toBe('durmieron');
    expect(indefinidoFrom('fui', 'fue', 'ir')).toEqual(['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron']);
    expect(indefinidoFrom('di', 'dio', 'dar')).toEqual(['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron']);
  });

  it('markiert Stammwechsel und unregelmäßige yo-Formen', () => {
    expect(markIrregular('quiero', 'quero')).toBe('qu{ie}ro');
    expect(markIrregular('siento', 'sento')).toBe('s{ie}nto');
    expect(markIrregular('empiezo', 'empezo')).toBe('emp{ie}zo');
    expect(markIrregular('puedo', 'podo')).toBe('p{ue}do');
    expect(markIrregular('juego', 'jugo')).toBe('j{ue}go');
    expect(markIrregular('pido', 'pedo')).toBe('p{i}do');
    expect(markIrregular('tengo', 'teno')).toBe('ten{g}o');
    expect(markIrregular('hago', 'haco')).toBe('ha{g}o');
    expect(markIrregular('salgo', 'salo')).toBe('sal{g}o');
    expect(markIrregular('conozco', 'conoco')).toBe('cono{z}co');
    expect(markIrregular('hablo', 'hablo')).toBe('hablo');
    expect(markIrregular('t{ie}ne', 'tene')).toBe('t{ie}ne');
  });
});

describe('Wortlektionen: Verbformen', () => {
  const ex: [string, string] = ['Yo {hablo} español.', 'Ich spreche Spanisch.'];

  it('regelmäßiges Verb: alle Präsensformen gelten als bekannt', () => {
    const info = verbInfo(V('hablar', 'hablo', 'habla', 'sprechen', 'a-BLAR', ex), 1);
    expect(info).toMatchObject({ yo: 'hablo', el: 'habla', irregular: false, reflexive: false });
    expect(info.forms).toEqual(expect.arrayContaining(['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan']));
    expect(info.forms).not.toContain('hablado'); // Partizip erst ab A2
  });

  it('Stammwechsel und unregelmäßige yo-Form werden markiert', () => {
    const q = verbInfo(V('querer', 'quiero', 'quiere', 'wollen', 'ke-RER', ex), 1);
    expect(q).toMatchObject({ yo: 'qu{ie}ro', el: 'qu{ie}re', irregular: true });
    expect(q.forms).toEqual(expect.arrayContaining(['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren']));
    const t = verbInfo(V('tener', 'tengo', 'tiene', 'haben', 'te-NER', ex), 1);
    expect(t).toMatchObject({ yo: 'ten{g}o', el: 't{ie}ne' });
  });

  it('reflexiv: -se → me levanto, se levanta; Pronomen gelten als bekannt', () => {
    const r = verbInfo(V('levantarse', 'me levanto', 'se levanta', 'aufstehen', 'le-ban-TAR-se', ex), 1);
    expect(r).toMatchObject({ yo: 'me levanto', el: 'se levanta', reflexive: true });
    expect(r.forms).toEqual(expect.arrayContaining(['me', 'te', 'se', 'nos', 'os', 'levanto', 'levantamos']));
  });

  it('ab A2 Partizip mit haber, ab B1 Indefinido', () => {
    const v = V('hacer', 'hago', 'hace', 'machen', 'a-THER', ex, { indef: ['hice', 'hizo'] });
    expect(verbInfo(v, 2).forms).toEqual(expect.arrayContaining(['hecho', 'he', 'has', 'ha', 'hemos', 'habéis', 'han']));
    expect(verbInfo(v, 2).forms).not.toContain('hice');
    expect(verbInfo(v, 3).forms).toEqual(expect.arrayContaining(['hice', 'hiciste', 'hizo', 'hicieron']));
  });

  it('Verbtabelle: Verb · yo · él/ella · Bedeutung, ab A2 Perfecto, ab B1 Indefinido', () => {
    const words = [
      V('hablar', 'hablo', 'habla', 'sprechen', 'a-BLAR', ['Yo {hablo} español.', 'Ich spreche Spanisch.']),
      V('levantarse', 'me levanto', 'se levanta', 'aufstehen', 'le-ban-TAR-se', ['Me {levanto} pronto.', 'Ich stehe früh auf.']),
      V('querer', 'quiero', 'quiere', 'wollen', 'ke-RER', ['{Quiero} un café.', 'Ich möchte einen Kaffee.']),
      N('el', 'café', 'Kaffee', 'ka-FE', ['Un {café}, por favor.', 'Einen Kaffee, bitte.']),
    ];
    const card = (id: string) => vocab({ id, title: 'Test', about: 'Testwörter', words }).explain.find((s) => s.title === 'Verben')!;
    const a1 = card('a1-k-test');
    expect(a1.table!.head).toEqual(['Verb', 'yo', 'él / ella', 'Bedeutung']);
    expect(a1.table!.rows[2]).toEqual(['querer', 'qu{ie}ro', 'qu{ie}re', 'wollen']);
    const a2 = card('a2-k-test');
    expect(a2.table!.head).toEqual(['Verb', 'yo', 'él / ella', 'Perfecto', 'Bedeutung']);
    expect(a2.table!.rows[0][3]).toBe('he hablado');
    expect(a2.table!.rows[1][3]).toBe('me he levantado');
    const b1 = card('b1-k-test');
    expect(b1.table!.head).toEqual(['Verb', 'yo', 'él / ella', 'Perfecto', 'Indefinido', 'Bedeutung']);
    expect(b1.table!.rows[0][4]).toBe('hablé');
    expect(b1.text!.join(' ')).toMatch(/-se/);
  });

  it('Nomen- und Adjektivkarten zeigen Mehrzahl mit los/las und die Formen', () => {
    const l = vocab({
      id: 'a1-k-test2',
      title: 'Test',
      about: 'Testwörter',
      words: [
        N('la', 'mesa', 'Tisch', 'ME-sa', ['La {mesa} es grande.', 'Der Tisch ist groß.']),
        N('el', 'lápiz', 'Bleistift', 'LA-pith', ['El {lápiz} es rojo.', 'Der Bleistift ist rot.']),
        N('el', 'día', 'Tag', 'DI-a', ['Hoy es un buen {día}.', 'Heute ist ein guter Tag.']),
        A('rojo', 'rot', 'RO-cho', ['El coche es {rojo}.', 'Das Auto ist rot.']),
        A('español', 'spanisch', 'es-pa-NJOL', ['Es un libro {español}.', 'Es ist ein spanisches Buch.'], { f: 'española' }),
      ],
    });
    const nouns = l.explain.find((s) => s.title === 'Nomen: Artikel und Mehrzahl')!;
    expect(nouns.table!.rows).toEqual([
      ['la mesa', 'las mesas', 'Tisch'],
      ['el lápiz', 'los lápices', 'Bleistift'],
      ['el día', 'los días', 'Tag'],
    ]);
    expect(nouns.warn).toMatch(/el día/);
    const adjs = l.explain.find((s) => s.title === 'Adjektive passen sich an')!;
    expect(adjs.table!.rows).toEqual([
      ['rojo', 'roja', 'rojos / rojas', 'rot'],
      ['español', 'española', 'españoles / españolas', 'spanisch'],
    ]);
    // Die Formen gelten als eingeführt, die weibliche Form bleibt am Wort (für die Wortkarte).
    const esp = l.words.find((w) => w.es === 'español')!;
    expect(esp.f).toBe('española');
    expect(esp.forms).toEqual(expect.arrayContaining(['española', 'españoles', 'españolas']));
    expect(l.words.find((w) => w.es === 'lápiz')!.forms).toEqual(expect.arrayContaining(['lápices', 'los']));
  });

  it('IDs aus spanischen Wörtern', () => {
    expect(autoId('buenos días')).toBe('buenos-dias');
    expect(autoId('año')).toBe('anyo');
    expect(autoId('¿Qué tal?')).toBe('que-tal');
  });
});
