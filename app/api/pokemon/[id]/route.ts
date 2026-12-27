import { extractEvolutionChainId } from '@/lib/api/pokeapi';
import { TOTAL_POKEMON } from '@/lib/constants/generations';
import { cachedEvolution, cachedPokemon, cachedSpecies } from '@/lib/prefetch-pokemon';
import type { PokemonCardData } from '@/lib/types/pokemon';

/** Everything the card in the popup shows, in one answer from the same cache as the page of the Pokemon. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // Only real numbers reach the cache and PokeAPI
  if (!/^[1-9]\d{0,3}$/.test(id) || Number(id) > TOTAL_POKEMON) {
    return Response.json({ error: 'No such Pokemon' }, { status: 404 });
  }

  try {
    const [pokemon, species] = await Promise.all([cachedPokemon(id), cachedSpecies(id)]);
    const evolutionId = species.evolution_chain ? extractEvolutionChainId(species.evolution_chain.url) : 0;
    const evolutionChain = evolutionId ? await cachedEvolution(evolutionId) : null;
    const card: PokemonCardData = { pokemon, species, evolutionChain };
    return Response.json(card, { headers: { 'Cache-Control': 'public, max-age=86400' } });
  } catch (error) {
    console.error(`PokeAPI did not answer: card of ${id}`, error);
    return Response.json({ error: 'PokeAPI did not answer' }, { status: 502 });
  }
}
