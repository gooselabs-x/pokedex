import { useEffect } from 'react';

const openBurger = () =>
  document.querySelector<HTMLElement>('[data-slot=header-floating-burger][aria-expanded=true]');

/** What the phone menu of the header does not do itself while it is open. */
export function useBurgerMenu() {
  useEffect(() => {
    let press: AbortController | undefined;

    // A press past the menu only closes it: without this it would also open the Pokemon under the finger
    function onPointerDown({ target }: PointerEvent) {
      press?.abort();
      const header = openBurger()?.closest('header');
      if (!header || header.contains(target as Node)) return;
      press = new AbortController();
      window.addEventListener(
        'click',
        (event) => {
          event.preventDefault();
          event.stopPropagation();
        },
        { capture: true, once: true, signal: press.signal },
      );
    }

    // Back and Forward change the page under the menu
    const onPopState = () => openBurger()?.click();
    const onPressEnd = () => press?.abort();

    window.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('pointercancel', onPressEnd);
    window.addEventListener('keydown', onPressEnd, true);
    window.addEventListener('popstate', onPopState);
    return () => {
      onPressEnd();
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('pointercancel', onPressEnd);
      window.removeEventListener('keydown', onPressEnd, true);
      window.removeEventListener('popstate', onPopState);
    };
  }, []);
}
