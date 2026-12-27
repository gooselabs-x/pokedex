import { PokemonWall } from '@/components/pokemon/pokemon-wall';

export const metadata = {
  alternates: { canonical: '/pokemon' },
  title: 'Pokedex | Browse All Pokemon',
  description: 'Drag an endless wall of all 1025 Pokemon in any direction, search by name, filter by type and open the one you like.',
};

export const revalidate = 2592000;

export default function PokemonWallPage() {
  return (
    <>
      <h1 className="sr-only">All Pokemon</h1>
      <PokemonWall />
    </>
  );
}
