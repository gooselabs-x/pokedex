'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Scale } from 'lucide-react';
import { HeaderFloating, type HeaderFloatingLinkProps } from '@/components/blocks/headers/header-floating';
import { CompareDialogLazy } from '@/components/pokemon/compare-dialog-lazy';
import { HoverLink } from '@/components/shared/hover-link';
import { ImageStyleToggle } from '@/components/shared/image-style-toggle';
import { BadgeCount } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useBurgerMenu } from '@/hooks/use-burger-menu';
import { cn } from '@/lib/utils';
import { useCompareStore } from '@/stores/compare-store';

const APP_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/pokemon', label: 'All Pokemon' },
  { href: '/quiz', label: 'Quiz' },
];

/** Sections of the landing page together with the other pages. */
const LANDING_LINKS = [
  { href: '#features', label: 'Features' },
  { href: '/pokemon', label: 'All Pokemon' },
  { href: '/quiz', label: 'Quiz' },
  { href: '#faq', label: 'FAQ' },
  { href: '#testimonials', label: 'Trainers' },
];

/** A section of the page scrolls there as the browser does it, another page opens without a reload. */
function renderLink({ href, ...props }: HeaderFloatingLinkProps) {
  return href.startsWith('#') ? <a href={href} {...props} /> : <HoverLink href={href} {...props} />;
}

function CompareButton() {
  const { pokemon1, pokemon2, setIsOpen } = useCompareStore();
  const count = [pokemon1, pokemon2].filter(Boolean).length;

  return (
    <Button
      variant="outline"
      onClick={() => setIsOpen(true)}
      disabled={count === 0}
      className={cn('relative rounded-full max-xl:size-9 max-xl:p-0', count === 0 && 'max-xl:hidden')}
    >
      <Scale className="xl:hidden" />
      <span className="max-xl:sr-only">Compare</span>
      {count > 0 && <BadgeCount count={count} className="absolute -top-2 -right-1.5 text-background" />}
    </Button>
  );
}

/** The menu floats over the page and takes no room: a page leaves the first 5rem for it itself. */
export function Header({ variant = 'default' }: { variant?: 'default' | 'landing' }) {
  useBurgerMenu();
  const pathname = usePathname();
  const isLanding = variant === 'landing';
  const links = isLanding ? LANDING_LINKS : APP_LINKS;
  // The wall, the grid and the cards belong to the list
  const current = links.find(({ href }) => href !== '/' && pathname.startsWith(href));

  return (
    <>
      <HeaderFloating
        overlay
        brand="Pokedex"
        logo={<Image src="/pokeball.svg" alt="" width={32} height={32} className="ms-1.5 rounded-full" />}
        services={[]}
        links={links}
        activeHref={current?.href}
        ctaHref={isLanding ? '/pokemon' : null}
        labels={{ home: 'Pokedex', cta: 'Explore' }}
        tools={
          <>
            <ImageStyleToggle />
            <CompareButton />
          </>
        }
        renderLink={renderLink}
      />
      <CompareDialogLazy />
    </>
  );
}
