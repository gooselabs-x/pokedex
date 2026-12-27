'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useFilterStore } from '@/stores/filter-store';
import type { PokemonSummary } from '@/lib/types/pokemon';

const PokemonListContext = createContext<PokemonSummary[]>([]);

export function PokemonListProvider({ pokemon, children }: { pokemon: PokemonSummary[]; children: ReactNode }) {
  return <PokemonListContext value={pokemon}>{children}</PokemonListContext>;
}

/** What the search and the filter leave of the list, the same for the grid and the wall. */
export function useFoundPokemon() {
  const all = useContext(PokemonListContext);
  const { searchQuery, selectedType } = useFilterStore();

  return useMemo(() => {
    // "Mr. Mime" is stored as "mr-mime", "Farfetch'd" as "farfetchd"
    const query = searchQuery.trim().replace(/['’]/g, '').replace(/[\s.]+/g, '-');
    if (!query && !selectedType) return all;
    return all.filter(
      ({ name, types }) =>
        name.includes(query) && (!selectedType || types.some(({ type }) => type.name === selectedType)),
    );
  }, [all, searchQuery, selectedType]);
}

export function NothingFound() {
  const resetFilters = useFilterStore((state) => state.resetFilters);

  return (
    <div className="flex min-h-[calc(100svh-12rem)] flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-lg text-muted-foreground">No Pokemon found</p>
      <button type="button" onClick={resetFilters} className="cursor-pointer text-sm font-medium underline underline-offset-4">
        Show all Pokemon
      </button>
    </div>
  );
}
