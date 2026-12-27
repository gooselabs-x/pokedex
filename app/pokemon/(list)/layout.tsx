import type { ReactNode } from 'react';
import { Header } from '@/components/shared/header';
import { FloatingFilterBar } from '@/components/pokemon/floating-filter-bar';
import { PokemonListProvider } from '@/components/pokemon/pokemon-list-provider';
import { cachedList } from '@/lib/prefetch-pokemon';

/** One list of Pokemon with two views, a wall and a grid. The search and the filter stay when the view changes. */
export default async function PokemonListLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <PokemonListProvider pokemon={await cachedList()}>
        <main>{children}</main>
        <FloatingFilterBar />
      </PokemonListProvider>
    </>
  );
}
