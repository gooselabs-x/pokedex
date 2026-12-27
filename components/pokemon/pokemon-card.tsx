'use client';

import { memo } from 'react';
import { PokemonImage } from '@/components/pokemon/pokemon-image';
import { TypeBadges } from '@/components/pokemon/type-badges';
import { HoverLink } from '@/components/shared/hover-link';
import { Card } from '@/components/ui/card';
import { formatPokemonName } from '@/lib/api/pokeapi';
import { TYPE_BG_COLORS, type PokemonSummary, type PokemonTypeName } from '@/lib/types/pokemon';
import { cn } from '@/lib/utils';

interface PokemonCardProps {
  pokemon: PokemonSummary;
  /** The list opens the card itself (CardsInPopup), so the page of the Pokemon is not loaded in advance */
  popup?: boolean;
}

export const PokemonCard = memo(function PokemonCard({ pokemon, popup }: PokemonCardProps) {
  const Tag = popup ? 'a' : HoverLink;
  const primaryType = pokemon.types[0]?.type.name as PokemonTypeName;

  return (
    <Tag
      href={`/pokemon/${pokemon.id}`}
      className="group rounded-2xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
    >
      <Card className="relative flex-row items-center justify-between gap-0 overflow-hidden rounded-2xl p-4 pr-2 transition-[scale,box-shadow] group-hover:scale-[1.02] group-hover:shadow-lg">
        <div className={cn('absolute inset-y-0 left-0 w-1.5', TYPE_BG_COLORS[primaryType])} />

        <div className="z-10 flex min-w-0 flex-1 flex-col gap-2 pl-2">
          <h3 className="truncate text-base font-bold">{formatPokemonName(pokemon.name)}</h3>
          <div className="flex flex-wrap gap-1">
            <TypeBadges types={pokemon.types} />
          </div>
        </div>

        <div className="relative size-20 shrink-0">
          <PokemonImage
            pokemonId={pokemon.id}
            alt=""
            fill
            className="object-contain transition-transform group-hover:scale-110"
            sizes="80px"
            // Все видны на первом экране компьютера, но вперёд остальных файлов нужны только верхние
            priority={pokemon.id <= 4}
            loading={pokemon.id > 4 && pokemon.id <= 20 ? 'eager' : undefined}
          />
        </div>
      </Card>
    </Tag>
  );
});
