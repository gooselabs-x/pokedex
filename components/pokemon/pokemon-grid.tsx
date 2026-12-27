'use client';

import { useEffect, useRef, useState } from 'react';
import { CardsInPopup } from './cards-in-popup';
import { PokemonCard } from './pokemon-card';
import { PokemonCardSkeleton } from './pokemon-card-skeleton';
import { NothingFound } from './nothing-found-lazy';
import { useFoundPokemon } from './pokemon-list-provider';
import type { PokemonSummary } from '@/lib/types/pokemon';

const STEP = 24;
/** The server lets one visitor make 30 requests per second, and every card asks for a picture. */
const STEP_MS = 900;

export function PokemonGrid() {
  const pokemon = useFoundPokemon();

  if (pokemon.length === 0) return <NothingFound />;

  return (
    <CardsInPopup>
      {/* Another search starts from the top of the list */}
      <Cards key={`${pokemon.length}-${pokemon[0].id}`} pokemon={pokemon} />
    </CardsInPopup>
  );
}

function Cards({ pokemon }: { pokemon: PokemonSummary[] }) {
  const [count, setCount] = useState(STEP);
  const more = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!more.current) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([end]) => {
        if (end.isIntersecting) timer ??= setTimeout(() => setCount(count + STEP), STEP_MS);
      },
      { rootMargin: '800px' },
    );
    observer.observe(more.current);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [count]);

  return (
    <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
      {pokemon.slice(0, count).map((p) => (
        <PokemonCard key={p.id} pokemon={p} popup />
      ))}
      {count < pokemon.length &&
        Array.from({ length: 4 }, (_, index) => (
          <div key={index} ref={index === 0 ? more : undefined}>
            <PokemonCardSkeleton />
          </div>
        ))}
    </div>
  );
}
