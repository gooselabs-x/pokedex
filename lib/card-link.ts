import type { MouseEvent } from 'react';

/** Number of the Pokemon in the address of its page */
export const cardIdOfPath = (path: string) => path.match(/^\/pokemon\/(\d+)$/)?.[1] ?? null;

/** The Pokemon of a clicked link. A click for a new tab or window stays with the browser. */
export function cardIdOfClick(event: MouseEvent<HTMLElement>) {
  if (event.defaultPrevented || event.button !== 0) return null;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;
  const link = event.target instanceof Element ? event.target.closest('a') : null;
  return cardIdOfPath(link?.getAttribute('href') ?? '');
}
