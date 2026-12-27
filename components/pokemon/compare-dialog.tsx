'use client';

import { X } from 'lucide-react';
import { Popup, PopupBody, PopupFooter } from '@/components/pokemon/popup';
import { PokemonImage } from '@/components/pokemon/pokemon-image';
import { STAT_NAMES, StatsRadar } from '@/components/pokemon/stats-chart';
import { TypeBadges } from '@/components/pokemon/type-badges';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { formatHeight, formatPokemonId, formatPokemonName, formatWeight } from '@/lib/api/pokeapi';
import { TYPE_BG_COLORS, type Pokemon, type PokemonTypeName } from '@/lib/types/pokemon';
import { cn } from '@/lib/utils';
import { useCompareStore } from '@/stores/compare-store';

const typeOf = (pokemon: Pokemon) => pokemon.types[0]?.type.name as PokemonTypeName;
const statOf = (pokemon: Pokemon, name: string) => pokemon.stats.find(({ stat }) => stat.name === name)?.base_stat ?? 0;
const totalOf = (pokemon: Pokemon) => pokemon.stats.reduce((sum, stat) => sum + stat.base_stat, 0);

interface CompareSlotProps {
  pokemon: Pokemon | null;
  slot: 1 | 2;
  onRemove: () => void;
  /** Edge of the chart when there is something to compare with */
  max?: number;
}

function CompareSlot({ pokemon, slot, onRemove, max }: CompareSlotProps) {
  if (!pokemon) {
    return (
      <Card className="items-center justify-center gap-1 border-2 border-dashed p-6 text-center text-muted-foreground shadow-none">
        <p>Select a Pokemon</p>
        <p className="text-sm">Slot {slot}</p>
      </Card>
    );
  }

  const name = formatPokemonName(pokemon.name);

  return (
    <Card className="relative overflow-hidden bg-background/40 py-0">
      <div className={cn('absolute inset-y-0 left-0 w-2', TYPE_BG_COLORS[typeOf(pokemon)])} />

      <Button
        variant="secondary"
        size="icon"
        onClick={onRemove}
        aria-label={`Remove ${name} from comparison`}
        className="absolute top-2 right-2 z-10 size-7 rounded-full"
      >
        <X className="size-3.5" />
      </Button>

      <CardContent className="p-4 pr-8 pl-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <span className="text-xs text-muted-foreground">{formatPokemonId(pokemon.id)}</span>
            <h3 className="mb-1 text-base leading-tight font-bold break-words">{name}</h3>
            <div className="flex flex-wrap gap-1">
              <TypeBadges types={pokemon.types} />
            </div>
            <p className="mt-2 text-xs whitespace-nowrap text-muted-foreground">
              {formatHeight(pokemon.height)}, {formatWeight(pokemon.weight)}
            </p>
          </div>

          <div className="relative size-20 shrink-0 rounded-xl bg-muted/30">
            <PokemonImage pokemonId={pokemon.id} alt="" fill className="object-contain p-1" sizes="80px" />
          </div>
        </div>

        {/* On a phone the cards go one under another, so each one has its chart inside */}
        {max && (
          <div className="mt-3 border-t pt-3 md:hidden">
            <StatsRadar name={name} stats={pokemon.stats} type={typeOf(pokemon)} max={max} className="max-w-60" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function StatRow({ name, values: [first, second], className }: { name: string; values: [number, number]; className?: string }) {
  return (
    <div className={cn('grid grid-cols-3 items-center gap-4 text-sm font-medium tabular-nums', className)}>
      <span className={cn('text-right', first > second && 'text-success')}>{first}</span>
      <span className="text-center font-normal text-muted-foreground">{name}</span>
      <span className={cn(second > first && 'text-success')}>{second}</span>
    </div>
  );
}

function Comparison({ pokemon1, pokemon2, max }: { pokemon1: Pokemon; pokemon2: Pokemon; max: number }) {
  return (
    <>
      <div className="grid grid-cols-2 gap-4 max-md:hidden">
        {[pokemon1, pokemon2].map((pokemon) => (
          <StatsRadar
            key={pokemon.id}
            name={formatPokemonName(pokemon.name)}
            stats={pokemon.stats}
            type={typeOf(pokemon)}
            max={max}
            className="max-w-60"
          />
        ))}
      </div>

      <Separator />

      <div className="space-y-1.5">
        {pokemon1.stats.map(({ stat }) => (
          <StatRow
            key={stat.name}
            name={STAT_NAMES[stat.name] ?? stat.name}
            values={[statOf(pokemon1, stat.name), statOf(pokemon2, stat.name)]}
          />
        ))}
        <Separator />
        <StatRow name="Total" values={[totalOf(pokemon1), totalOf(pokemon2)]} className="font-bold" />
      </div>
    </>
  );
}

/** The comparison without its popup: the card of a Pokemon shows it in its own one. */
export function ComparePanel({ closeLabel, onClose }: { closeLabel: string; onClose: () => void }) {
  const { pokemon1, pokemon2, removeFromCompare, clearCompare } = useCompareStore();
  const max =
    pokemon1 && pokemon2 ? Math.max(...[...pokemon1.stats, ...pokemon2.stats].map((stat) => stat.base_stat)) : undefined;

  return (
    <>
      <PopupBody className="space-y-4 p-6">
        <DialogTitle className="pr-8 text-2xl font-bold">Compare Pokemon</DialogTitle>
        <div className="grid gap-4 md:grid-cols-2">
          <CompareSlot pokemon={pokemon1} slot={1} max={max} onRemove={() => removeFromCompare(1)} />
          <CompareSlot pokemon={pokemon2} slot={2} max={max} onRemove={() => removeFromCompare(2)} />
        </div>
        {pokemon1 && pokemon2 && max && <Comparison pokemon1={pokemon1} pokemon2={pokemon2} max={max} />}
      </PopupBody>
      <PopupFooter>
        <Button variant="ghost" onClick={clearCompare}>
          Clear all
        </Button>
        <Button variant="ghost" onClick={onClose}>
          {closeLabel}
        </Button>
      </PopupFooter>
    </>
  );
}

/** The comparison opened from the menu. When a card is open, the comparison is inside its popup. */
export function CompareDialog() {
  const { isOpen, inCard, setIsOpen } = useCompareStore();

  return (
    <Popup open={isOpen && !inCard} onOpenChange={setIsOpen}>
      <ComparePanel closeLabel="Close" onClose={() => setIsOpen(false)} />
    </Popup>
  );
}
