import { Badge } from '@/components/ui/badge';
import { typeTheme, type PokemonTypeName, type PokemonTypeSlot } from '@/lib/types/pokemon';

/** Types of a Pokemon in their colours. */
export function TypeBadges({ types }: { types: PokemonTypeSlot[] }) {
  return types.map(({ type }) => (
    <Badge key={type.name} style={typeTheme(type.name as PokemonTypeName)} className="capitalize">
      {type.name}
    </Badge>
  ));
}
