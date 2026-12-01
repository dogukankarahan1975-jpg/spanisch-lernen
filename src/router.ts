// Sehr kleiner Hash-Router (#/pfad). Hash-Routen funktionieren auf GitHub Pages
// ohne Server-Konfiguration und auch als installierte iPhone-App zuverlässig.
import { useMemo, useSyncExternalStore } from 'react';

function current(): string {
  const h = window.location.hash.replace(/^#/, '');
  return h.startsWith('/') ? h : '/';
}

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb);
  window.addEventListener('popstate', cb);
  return () => {
    window.removeEventListener('hashchange', cb);
    window.removeEventListener('popstate', cb);
  };
}

export interface Route {
  full: string;
  path: string;
  segments: string[];
  query: URLSearchParams;
}

export function parseRoute(full: string): Route {
  const [path, qs] = full.split('?');
  return { full, path, segments: path.split('/').filter(Boolean).map(decodeURIComponent), query: new URLSearchParams(qs ?? '') };
}

export function useRoute(): Route {
  const full = useSyncExternalStore(subscribe, current, () => '/');
  return useMemo(() => parseRoute(full), [full]);
}

export function navigate(to: string, opts: { replace?: boolean } = {}) {
  if (opts.replace) {
    window.history.replaceState(window.history.state, '', `#${to}`);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else if (current() !== to) {
    window.location.hash = to;
  }
}

export const href = (to: string) => `#${to}`;

/** Pfade an einer Stelle, damit keine Navigation ins Leere führt. */
export const paths = {
  home: () => '/',
  course: () => '/kurs',
  level: (id: string) => `/kurs/${encodeURIComponent(id)}`,
  chapter: (id: string) => `/kapitel/${encodeURIComponent(id)}`,
  lesson: (id: string) => `/lektion/${encodeURIComponent(id)}`,
  review: () => '/wiederholen',
  reviewSession: () => '/wiederholen/sitzung',
  test: () => '/test',
  testSession: () => '/test/sitzung',
  testResult: (id: string) => `/test/ergebnis/${encodeURIComponent(id)}`,
  theory: () => '/grammatik',
  /** Themenseite; `fromLesson`: aus welcher Lektion man kommt (Zurück führt dorthin). */
  theoryTopic: (id: string, fromLesson?: string) => `/grammatik/${encodeURIComponent(id)}${fromLesson ? `?lektion=${encodeURIComponent(fromLesson)}` : ''}`,
  learned: () => '/lernstand',
  words: () => '/lernstand/woerter',
  settings: () => '/einstellungen',
  help: () => '/hilfe',
};
