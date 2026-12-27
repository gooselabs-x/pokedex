'use client';

import { useEffect, useState } from 'react';
import { getImageProps } from 'next/image';
import { SilhouetteReveal } from '@/components/ui/silhouette-reveal';
import { Skeleton } from '@/components/ui/skeleton';
import { formatPokemonName, getPokemonImageUrl } from '@/lib/api/pokeapi';
import type { PokemonSummary } from '@/lib/types/pokemon';
import { useImageStyleStore } from '@/stores/image-style-store';

const RETRIES = 3;

interface PokemonSilhouetteProps {
  pokemon: PokemonSummary | null;
  isRevealed: boolean;
}

/** The Pokemon of the round: a silhouette until there is an answer. */
export function PokemonSilhouette({ pokemon, isRevealed }: PokemonSilhouetteProps) {
  const style = useImageStyleStore((state) => state.style);

  if (!pokemon) return <Loading />;

  const { src } = getImageProps({ src: getPokemonImageUrl(pokemon.id, style), alt: '', width: 288, height: 288 }).props;
  return <Silhouette key={src} src={src} name={formatPokemonName(pokemon.name)} isRevealed={isRevealed} />;
}

function Silhouette({ src, name, isRevealed }: { src: string; name: string; isRevealed: boolean }) {
  // The picture is the shape of the silhouette too, so nothing is shown before it is here
  if (!useLoaded(src)) return <Loading />;

  return (
    <SilhouetteReveal
      src={src}
      alt={name}
      trigger="manual"
      revealed={isRevealed}
      duration={500}
      labels={{ hidden: "Who's that Pokemon?" }}
      className="size-full"
      imageClassName="drop-shadow-xl"
    />
  );
}

function Loading() {
  return (
    <div className="grid size-full place-items-center">
      <Skeleton className="size-3/4 rounded-full" />
    </div>
  );
}

/** A failed picture is asked for again. */
function useLoaded(src: string) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let attempt = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const image = new window.Image();
    image.onload = () => setLoaded(true);
    image.onerror = () => {
      if (attempt >= RETRIES) return;
      attempt += 1;
      timer = setTimeout(() => (image.src = src), 1500 * attempt);
    };
    image.src = src;
    return () => {
      image.onload = image.onerror = null;
      clearTimeout(timer);
    };
  }, [src]);

  return loaded;
}
