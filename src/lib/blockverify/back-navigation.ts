import { useSyncExternalStore } from 'react';

/** Every page path the workspace shell can navigate between. */
export type AppPath =
  | '/'
  | '/issue'
  | '/verify'
  | '/documents'
  | '/history'
  | '/revocations'
  | '/settings';

const MAX_DEPTH = 40;
const stack: AppPath[] = [];
const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) listener();
}

export function subscribeBackNavigation(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Records the page the workspace shell just rendered.
 * Repeat visits are ignored, a visit to the page underneath the top is treated
 * as the browser back button, and a new page after going back drops the
 * forward entries — the same way a browser history works.
 */
export function recordPath(path: string) {
  if (typeof window === 'undefined') return;
  const next = path as AppPath;
  if (stack[stack.length - 1] === next) return;
  if (stack.length >= 2 && stack[stack.length - 2] === next) {
    stack.pop();
    notify();
    return;
  }
  const seen = stack.lastIndexOf(next);
  if (seen >= 0) {
    stack.length = seen + 1;
    notify();
    return;
  }
  stack.push(next);
  if (stack.length > MAX_DEPTH) stack.shift();
  notify();
}

/** The page the visitor came from, or null when this was a direct visit. */
export function previousPath(): AppPath | null {
  return stack[stack.length - 2] ?? null;
}

/** Leaves the current page and returns where to go, or null when there is none. */
export function goBack(): AppPath | null {
  if (typeof window === 'undefined') return null;
  if (stack.length < 2) return null;
  const target = stack[stack.length - 2];
  if (!target) return null;
  stack.pop();
  notify();
  return target;
}

/** Clears the recorded pages. Used by tests. */
export function resetBackNavigation() {
  stack.length = 0;
  notify();
}

export function useBackNavigation() {
  const backTo = useSyncExternalStore(subscribeBackNavigation, previousPath, () => null);
  return { backTo, goBack };
}
