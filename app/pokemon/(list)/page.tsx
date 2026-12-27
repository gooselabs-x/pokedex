import { PokemonGrid } from '@/components/pokemon/pokemon-grid';

export const metadata = {
  alternates: { canonical: '/pokemon' },
  title: 'Pokedex | Browse All Pokemon',
  description: 'Browse, search, and filter through all Pokemon. Find your favorite Pokemon by name or type.',
};

export const revalidate = 2592000;

export default function PokemonGridPage() {
  return (
    <div className="container mx-auto px-4 pt-4 pb-24">
      <h1 className="sr-only">All Pokemon</h1>
      <PokemonGrid />
    </div>
  );
}
