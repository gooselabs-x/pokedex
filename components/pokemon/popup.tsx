'use client';

import { useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

interface PopupProps extends Omit<ComponentProps<'dialog'>, 'open'> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
}

/** The only popup of the site: one size for a card and for the comparison, so one takes the place of the other without a jump. */
export function Popup({ open, onOpenChange, children, ...props }: PopupProps) {
  // A dialog keeps the element that opened it first. A new dialog for every opening gives the focus back to the right one
  const [wasOpen, setWasOpen] = useState(false);
  const [opening, setOpening] = useState(0);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setOpening(opening + 1);
  }
  const pressedOutside = useRef(false);

  return (
    <Dialog key={opening} open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-describedby={undefined}
        className="h-[min(46rem,calc(100dvh-2rem))] max-h-none grid-rows-[minmax(0,1fr)_auto] gap-0 overflow-hidden rounded-xl bg-card p-0 sm:max-w-2xl"
        onPointerDown={(event) => {
          pressedOutside.current = event.target === event.currentTarget;
        }}
        onClick={(event) => {
          // Selected text may end outside the popup. Only a press that began there closes it
          if (event.target === event.currentTarget && !pressedOutside.current) event.preventDefault();
        }}
        {...props}
      >
        {/* While it closes, the dialog keeps showing what was inside */}
        {open && children}
      </DialogContent>
    </Dialog>
  );
}

/**
 * What scrolls inside the popup. It takes the first focus, so the arrow keys scroll it at once and no button is outlined.
 * It takes the focus again when the element that had it is gone: a removed Pokemon, another card, the comparison.
 */
export function PopupBody({ className, ...props }: ComponentProps<'div'>) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const body = ref.current;
    // A dialog that opens looks for this attribute, and React does not write it
    body?.setAttribute('autofocus', '');
    if (document.activeElement === document.body) body?.focus({ preventScroll: true });
  });

  return (
    <div ref={ref} tabIndex={-1} className={cn('overflow-y-auto overscroll-contain outline-none', className)} {...props} />
  );
}

export function PopupFooter(props: ComponentProps<'div'>) {
  return <div className="flex justify-between border-t py-2 pr-3 pl-5" {...props} />;
}
