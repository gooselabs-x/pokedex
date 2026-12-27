import { PokemonGrid } from '@/components/pokemon/pokemon-grid';

export const metadata = {
  alternates: { canonical: '/pokemon/grid' },
  title: 'Pokedex | All Pokemon in a Grid',
  description: 'All Pokemon as a grid of cards with their types. Search by name or filter by type.',
};

export const revalidate = 2592000;

export default function PokemonGridPage() {
  return (
    <div className="container mx-auto px-4 pt-24 pb-24">
      <h1 className="sr-only">All Pokemon in a grid</h1>
      <PokemonGrid />
    </div>
  );
}
