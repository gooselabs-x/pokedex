import { formatPokemonName, formatPokemonId } from '@/lib/api/pokeapi';
import type { PokemonSummary } from '@/lib/types/pokemon';
import { cn } from '@/lib/utils';

interface QuizResultProps {
  pokemon: PokemonSummary;
  isCorrect: boolean;
}

export function QuizResult({ pokemon, isCorrect }: QuizResultProps) {
  return (
    <div
      className={cn(
        'w-full rounded-xl border-2 px-4 py-2 text-center transition-[opacity,translate] duration-200 motion-reduce:transition-none starting:-translate-y-2 starting:opacity-0',
        isCorrect ? 'border-success bg-success/10' : 'border-destructive bg-destructive/10',
      )}
    >
      <p className={cn('mb-0.5 font-bold', isCorrect ? 'text-success' : 'text-destructive')}>
        {isCorrect ? 'Correct!' : 'Wrong!'}
      </p>
      <p className="text-sm text-muted-foreground">
        It&apos;s {formatPokemonName(pokemon.name)} {formatPokemonId(pokemon.id)}
      </p>
    </div>
  );
}
