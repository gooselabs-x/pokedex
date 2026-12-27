import dynamic from 'next/dynamic';

/** The animated icons weigh more than the list itself, so they come only when the search finds nothing. */
export const NothingFound = dynamic(() => import('./nothing-found').then((m) => m.NothingFound));
