// Wiederholungssystem (Leitner-Kästen mit zeitlich getrennter Bestätigung).
//
// Grundsatz: Ein Inhalt gilt NICHT nach einer einzigen richtigen Antwort als gelernt.
//  - Kasten 0 → 1: erste richtige Antwort.
//  - Kasten steigt nur, wenn das Element fällig ist UND heute noch nicht befördert wurde.
//    Mehrere richtige Antworten am selben Tag zählen also nur einmal.
//  - Nach einem Fehler: Kasten sinkt, Element ist sofort wieder fällig.
//    Die nächste richtige Antwort plant nur "morgen wieder" – befördert wird erst danach.
//  - "Öğrenildi" ab Kasten 3 (mind. an 3 verschiedenen Tagen richtig),
//    "Pekiştirildi" ab Kasten 5 (auch nach 1–2 Wochen Pause noch richtig).

export type ItemStatus = 'new' | 'learning' | 'review' | 'learned' | 'mastered';

export interface ItemStat {
  /** Leitner-Kasten 0–6. */
  box: number;
  /** Fällig ab (Zeitstempel ms). */
  due: number;
  seen: number;
  right: number;
  wrong: number;
  /** Richtige Antworten in Folge. */
  streak: number;
  /** Letzter Versuch (ms). */
  last: number;
  lastOk: boolean;
  /** Tag der letzten Beförderung (YYYY-MM-DD). */
  promoted?: string;
  /** Letzte Ergebnisse (1 = richtig, 0 = falsch), max. 8. */
  recent: number[];
}

/** Abstand in Tagen je Kasten. */
export const INTERVALS = [0, 1, 3, 7, 14, 30, 60];
export const MAX_BOX = INTERVALS.length - 1;

export const STATUS_LABEL: Record<ItemStatus, string> = {
  new: 'Yeni',
  learning: 'Öğreniliyor',
  review: 'Tekrar edilmeli',
  learned: 'Öğrenildi',
  mastered: 'Pekiştirildi',
};

export const STATUS_ORDER: ItemStatus[] = ['review', 'learning', 'new', 'learned', 'mastered'];

export function dayKey(ts: number): string {
  const d = new Date(ts);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

export function startOfDay(ts: number): number {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

/** Beginn des Tages in n Tagen (lokale Zeit, sommerzeitsicher). */
export function dayStartPlus(ts: number, days: number): number {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d.getTime();
}

export function emptyStat(): ItemStat {
  return { box: 0, due: 0, seen: 0, right: 0, wrong: 0, streak: 0, last: 0, lastOk: false, recent: [] };
}

export function recordResult(prev: ItemStat | undefined, correct: boolean, now: number): ItemStat {
  const s: ItemStat = prev ? { ...prev, recent: prev.recent.slice() } : emptyStat();
  const today = dayKey(now);
  const recovering = s.seen > 0 && !s.lastOk;
  s.seen += 1;
  s.last = now;
  s.recent.push(correct ? 1 : 0);
  if (s.recent.length > 8) s.recent.shift();

  if (correct) {
    s.right += 1;
    s.streak += 1;
    if (recovering) {
      // Nach einem Fehler: erst morgen wieder prüfen, keine Beförderung.
      s.due = dayStartPlus(now, 1);
    } else if (s.box === 0) {
      s.box = 1;
      s.promoted = today;
      s.due = dayStartPlus(now, INTERVALS[1]);
    } else if (now >= s.due && s.promoted !== today) {
      s.box = Math.min(MAX_BOX, s.box + 1);
      s.promoted = today;
      s.due = dayStartPlus(now, INTERVALS[s.box]);
    }
    s.lastOk = true;
  } else {
    s.wrong += 1;
    s.streak = 0;
    s.box = s.box <= 1 ? s.box : Math.max(1, s.box - 2);
    s.due = now;
    s.lastOk = false;
  }
  return s;
}

export function statusOf(stat: ItemStat | undefined, now: number): ItemStatus {
  if (!stat || stat.seen === 0) return 'new';
  if (!stat.lastOk) return 'review';
  if (stat.box >= 1 && now >= stat.due) return 'review';
  if (stat.box >= 5) return 'mastered';
  if (stat.box >= 3) return 'learned';
  return 'learning';
}

/** Wurde hier zuletzt ein Fehler gemacht, der noch nicht sicher korrigiert ist? */
export function isWeak(stat: ItemStat | undefined): boolean {
  if (!stat || stat.wrong === 0) return false;
  if (!stat.lastOk) return true;
  return stat.streak < 2 && stat.recent.slice(-4).includes(0);
}

/** Priorität für Wiederholungen (höher = wichtiger). */
export function reviewPriority(stat: ItemStat | undefined, now: number): number {
  if (!stat || stat.seen === 0) return 1;
  let p = 0;
  if (!stat.lastOk) p += 100;
  if (isWeak(stat)) p += 40;
  if (stat.box >= 1 && now >= stat.due) p += 50 + Math.min(30, (now - stat.due) / 86400000);
  p += (MAX_BOX - stat.box) * 3;
  p += stat.wrong * 2;
  return p;
}
