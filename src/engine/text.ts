// Text-Hilfen: Markierungen entfernen, Wörter zerlegen, Antworten vergleichen, Suchtexte angleichen.

/**
 * Farbrollen in spanischen Beispielen (Grammatik erklärt): [v:…] Verb, [s:…] Subjekt, [a:…] direktes Objekt
 * (complemento directo: wen? was?), [d:…] indirektes Objekt (complemento indirecto: wem?), [t:…] Zeit/Ort/Art,
 * [k:…] Konjunktion/Fragewort, [n:…] Verneinung. Eine Genitiv-Rolle gibt es nicht: Spanisch hat keine Fälle.
 */
export type Role = 'v' | 's' | 'a' | 'd' | 't' | 'k' | 'n';
export const ROLES: Role[] = ['v', 's', 'a', 'd', 't', 'k', 'n'];
const ROLE_SRC = String.raw`\[([vsadtkn]):([^\]]*)\]`;

/** Entfernt Markierungen ({…} und Farbrollen [v:…]) aus spanischem Text. */
export function stripMarks(s: string): string {
  return s.replace(new RegExp(ROLE_SRC, 'g'), '$2').replace(/[{}]/g, '');
}

/** Zerlegt spanischen Text in Teile mit und ohne Farbrolle. */
export function splitRoles(s: string): { text: string; role?: Role }[] {
  const out: { text: string; role?: Role }[] = [];
  const re = new RegExp(ROLE_SRC, 'g');
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ text: s.slice(last, m.index) });
    out.push({ text: m[2], role: m[1] as Role });
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push({ text: s.slice(last) });
  return out;
}

/** Welche Farbrollen kommen im Text vor? */
export function rolesIn(s: string): Role[] {
  return [...new Set(splitRoles(s).flatMap((p) => (p.role ? [p.role] : [])))];
}

/** Zerlegt spanischen Text in Teile: normale Teile und hervorgehobene Teile. */
export function splitMarks(s: string): { text: string; mark: boolean }[] {
  const out: { text: string; mark: boolean }[] = [];
  const re = /\{([^}]*)\}/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ text: s.slice(last, m.index), mark: false });
    out.push({ text: m[1], mark: true });
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push({ text: s.slice(last), mark: false });
  return out;
}

/** Satzzeichen, an denen Wörter getrennt werden – mit den spanischen Zeichen ¿ und ¡. */
const PUNCT = /[.,!?¿¡;:„“”"«»()…–—→←↔·]/g;

/** Wörter eines spanischen Textes (klein geschrieben, ohne Satzzeichen) – für die Inhaltsprüfung. */
export function wordTokens(s: string): string[] {
  return stripMarks(s)
    .replace(/_{2,}/g, ' ')
    .replace(PUNCT, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^['’-]+|['’-]+$/g, '').toLowerCase())
    .filter((t) => t && !/^\d+([.,:/]\d+)*$/.test(t) && !/^[+\-=×÷/%€]+$/.test(t));
}

/**
 * Satz → Bausteine für Ordnungsaufgaben. Satzzeichen am Ende werden abgetrennt (`end`), die spanischen
 * Anfangszeichen ¿ und ¡ ebenfalls (`start`): Sie gehören außen an den Satz, nicht an ein Wort.
 * Beispiel: „¿Qué tal?“ → start „¿“, Bausteine „Qué“, „tal“, end „?“.
 */
export function orderTiles(sentence: string): { tiles: string[]; start: string; end: string } {
  const clean = stripMarks(sentence).trim();
  const m = clean.match(/^([¿¡]*)(.*?)([.!?]*)$/s)!;
  const start = m[1];
  const body = m[2].trim();
  const end = m[3];
  return { tiles: body.split(/\s+/).filter(Boolean), start, end };
}

/** Normalisiert für den Vergleich von Ordnungsaufgaben. */
export function normSentence(s: string): string {
  return stripMarks(s).replace(/\s+/g, ' ').replace(/\s+([.,!?])/g, '$1').replace(/([¿¡])\s+/g, '$1').trim();
}

/** Entfernt Akzente (á é í ó ú ü), lässt aber ñ stehen: „año“ ist nicht „ano“. */
function withoutAccents(s: string): string {
  return s
    .replace(/ñ/g, '\u0000')
    .replace(/Ñ/g, '\u0001')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\u0000/g, 'ñ')
    .replace(/\u0001/g, 'Ñ');
}

/** Getippte Antwort ohne Leerzeichen-Unterschiede und ohne die freiwilligen Zeichen ¿ ¡ und Satzzeichen am Ende. */
function typedCore(s: string): string {
  // NFC: ein getipptes „n + Tilde“ (zwei Zeichen) ist dasselbe wie „ñ“.
  return s
    .normalize('NFC')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/^[¿¡]+/, '')
    .replace(/[.!?]+$/, '')
    .trim();
}

/**
 * Vergleicht eine getippte Antwort nachsichtig:
 * - `exact`: genau richtig (¿ ¡ und Satzzeichen am Ende sind freiwillig),
 * - `case`: nur Groß/Klein anders – richtig,
 * - `accent`: nur Akzente fehlen oder sind falsch – richtig, aber mit Hinweis,
 * - `wrong`: falsch. Ein n statt ñ ist ein anderer Buchstabe (año ≠ ano).
 */
export function compareTyped(given: string, expected: string): 'exact' | 'case' | 'accent' | 'wrong' {
  const g = typedCore(given);
  const e = typedCore(expected);
  if (g === e) return 'exact';
  if (g.toLowerCase() === e.toLowerCase()) return 'case';
  if (withoutAccents(g).toLowerCase() === withoutAccents(e).toLowerCase()) return 'accent';
  return 'wrong';
}

/**
 * Gleicht Texte für die Suche an: Groß/Klein egal, Akzente und ñ wie einfache Buchstaben (á → a, ñ → n),
 * deutsche Umlaute und ß ebenso (ä → a, ß → ss). Markierungen werden entfernt.
 */
export function foldText(s: string): string {
  return s
    .toLocaleLowerCase('de')
    .replace(/[`*{}[\]]/g, '')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

/** Teilt eine deutsche Bedeutung in Varianten („guten Abend / gute Nacht“ → ["guten abend", "gute nacht"]). */
export function meaningParts(s: string): string[] {
  return s
    .toLocaleLowerCase('de')
    .replace(/\([^)]*\)/g, ' ')
    .split(/[/;,]/)
    .map((p) => p.replace(/[.!?]/g, '').trim())
    .filter(Boolean);
}

/** Überschneiden sich zwei Bedeutungen (dann taugen sie nicht als Ablenker)? */
export function meaningsOverlap(a: string, b: string): boolean {
  const pa = meaningParts(a);
  const pb = meaningParts(b);
  for (const x of pa) {
    for (const y of pb) {
      if (x === y) return true;
      const wx = ` ${x} `;
      const wy = ` ${y} `;
      if (wx.includes(wy) || wy.includes(wx)) return true;
    }
  }
  return false;
}
