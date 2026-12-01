// Welche spanischen Wortformen gelten mit einem Wort als eingeführt? (für die Nur-bekannte-Wörter-Regel)
import type { Word } from '../src/content/types';
import { adjectiveForms, pluralArticle, pluralForm } from '../src/content/spanish';
import { wordTokens } from '../src/engine/text';

/**
 * Formen, die mit einem Wort als bekannt gelten:
 * - das Wort selbst, sein Artikel und die angegebenen Formen (`forms`: Konjugation, Pronomen …),
 * - ab A1 (Stufe 1) zusätzlich, was die Wortkarte zeigt: die Mehrzahl mit los/las und die Formen der Adjektive
 *   (alto → alta, altos, altas).
 */
export function knownForms(w: Word, levelIndex: number): string[] {
  const out = [...wordTokens(w.es)];
  if (w.art) out.push(w.art);
  w.forms?.forEach((f) => out.push(...wordTokens(f)));
  if (levelIndex >= 1) {
    if (w.pos === 'noun') {
      const pl = pluralForm(w);
      if (pl) out.push(...wordTokens(pl), pluralArticle(w));
    }
    if (w.pos === 'adj' && !/\s/.test(w.es)) {
      const f = adjectiveForms(w.es, w.f);
      out.push(...[f.f, f.mPl, f.fPl].flatMap((x) => wordTokens(x)));
    }
  }
  return out;
}
