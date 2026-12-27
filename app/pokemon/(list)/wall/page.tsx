import { PokemonWall } from '@/components/pokemon/pokemon-wall';

export const metadata = {
  alternates: { canonical: '/pokemon/wall' },
  title: 'Pokedex | Pokemon Wall',
  description: 'Drag an endless wall of all 1025 Pokemon in any direction and open the one you like.',
};

export const revalidate = 2592000;

export default function PokemonWallPage() {
  return (
    <>
      <h1 className="sr-only">Pokemon Wall</h1>
      <PokemonWall />
    </>
  );
}
