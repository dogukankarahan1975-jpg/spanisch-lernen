// Lernstand sichern (Export) und wiederherstellen (Import) – z. B. beim Handywechsel.
import type { PersistedData } from './types';
import { defaultData } from './progress';

export const BACKUP_APP = 'ich-lerne-spanisch';

export interface BackupFile {
  app: typeof BACKUP_APP;
  format: 1;
  exportedAt: string;
  data: PersistedData;
}

export function makeBackup(data: PersistedData): string {
  const file: BackupFile = { app: BACKUP_APP, format: 1, exportedAt: new Date().toISOString(), data };
  return JSON.stringify(file);
}

export function backupFileName(now = new Date()): string {
  const d = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  return `spanisch-lernstand-${d}.json`;
}

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);

/** Prüft eine Sicherungsdatei. Gibt die Daten oder eine deutsche Fehlermeldung zurück. */
export function parseBackup(text: string): { ok: true; data: PersistedData } | { ok: false; error: string } {
  let raw: unknown;
  try {
    raw = JSON.parse(text.trim());
  } catch {
    return { ok: false, error: 'Diese Datei kann nicht gelesen werden. Bitte wähle eine Sicherungsdatei, die du mit dieser App gespeichert hast.' };
  }
  if (!isObj(raw) || raw.app !== BACKUP_APP || !isObj(raw.data)) {
    return { ok: false, error: 'Diese Datei ist keine Sicherung von „Ich lerne Spanisch“.' };
  }
  const d = raw.data as Record<string, unknown>;
  if (d.v !== 1) return { ok: false, error: 'Diese Version der Sicherung wird nicht unterstützt.' };
  if (!isObj(d.lessons) || !isObj(d.items)) return { ok: false, error: 'Die Sicherung ist unvollständig oder beschädigt.' };
  const base = defaultData();
  const data: PersistedData = {
    ...base,
    ...(d as Partial<PersistedData>),
    settings: { ...base.settings, ...(isObj(d.settings) ? (d.settings as object) : {}) },
    mistakes: Array.isArray(d.mistakes) ? (d.mistakes as PersistedData['mistakes']) : [],
    tests: Array.isArray(d.tests) ? (d.tests as PersistedData['tests']) : [],
    days: isObj(d.days) ? (d.days as PersistedData['days']) : {},
    session: null,
  };
  return { ok: true, data };
}

/** Kurze Beschreibung einer Sicherung (für die Bestätigung). */
export function describeBackup(data: PersistedData): { lessonsDone: number; lessonsStarted: number; tests: number } {
  const ls = Object.values(data.lessons);
  return {
    lessonsDone: ls.filter((l) => l.status === 'completed').length,
    lessonsStarted: ls.length,
    tests: data.tests.length,
  };
}
