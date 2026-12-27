'use client';

import { useState, type MouseEvent, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { cardIdOfClick, cardIdOfPath } from '@/lib/card-link';

const loadDialog = () => import('./pokemon-dialog').then((m) => m.PokemonDialog);
const PokemonDialog = dynamic(loadDialog, { ssr: false });

/**
 * A press on a Pokemon inside opens its card in a popup, and the list or the wall stays where it was.
 * The address becomes the one of the Pokemon page without loading that page: after a reload it is the page itself.
 */
export function CardsInPopup({ children }: { children: ReactNode }) {
  const id = cardIdOfPath(usePathname());
  const [wasOpen, setWasOpen] = useState(false);
  if (id && !wasOpen) setWasOpen(true);

  function open(event: MouseEvent<HTMLElement>) {
    const next = cardIdOfClick(event);
    if (!next) return;
    event.preventDefault();
    // The popup gives the focus back to what had it. Safari does not focus a link on a press,
    // and the pictures of the wall are not in the Tab order, so they do not get it at all
    const link = (event.target as HTMLElement).closest('a');
    if (link && link.tabIndex >= 0) link.focus({ preventScroll: true });
    else if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    window.history.pushState(null, '', `/pokemon/${next}`);
  }

  return (
    <>
      {/* The code of the card comes with the first touch, before anything is pressed */}
      <div className="contents" onPointerEnter={() => void loadDialog()} onFocus={() => void loadDialog()} onClick={open}>
        {children}
      </div>
      {wasOpen && <PokemonDialog id={id} />}
    </>
  );
}
