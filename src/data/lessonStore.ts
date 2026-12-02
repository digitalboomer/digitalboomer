import { useEffect, useState } from 'react';
import type { Language, Tutorial } from '../types';

/*
 * All lessons (English and German) are the biggest part of the site's code. They load in their own
 * file, started right away in main.tsx, so the first page appears and reacts sooner on older phones
 * and slow connections. Pages that list or open lessons wait for them (usually a fraction of a second).
 */
export type Lessons = Record<Language, Tutorial[]>;

let loaded: Lessons | null = null;
let pending: Promise<Lessons> | null = null;
const listeners = new Set<(lessons: Lessons) => void>();

export function loadLessons(): Promise<Lessons> {
  if (!pending) {
    pending = import('./content')
      .then((module) => {
        loaded = { en: module.TUTORIALS_EN, de: module.TUTORIALS_DE };
        listeners.forEach((listener) => listener(loaded!));
        return loaded;
      })
      .catch((error) => {
        pending = null; // a dropped connection: the next page asks again
        throw error;
      });
  }
  return pending;
}

/** The lessons, or null while they are still loading. */
export function useLessons(): Lessons | null {
  const [lessons, setLessons] = useState<Lessons | null>(loaded);
  useEffect(() => {
    if (loaded) {
      setLessons(loaded);
      return;
    }
    listeners.add(setLessons);
    let retry: number | undefined;
    const tryLoad = () => loadLessons().catch(() => { retry = window.setTimeout(tryLoad, 3000); });
    tryLoad();
    return () => {
      listeners.delete(setLessons);
      window.clearTimeout(retry);
    };
  }, []);
  return lessons;
}
