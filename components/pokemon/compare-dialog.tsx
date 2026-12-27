'use client';

import { PokemonImage } from '@/components/pokemon/pokemon-image';
import { X } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { POPUP_BODY, POPUP_FOOTER, POPUP_FRAME } from './popup-frame';
import { StatsChart } from './stats-chart';
import { Separator } from '@/components/ui/separator';
import { useCompareStore } from '@/stores/compare-store';
import { useIsMobile } from '@/hooks/use-media-query';
import {
  formatPokemonName,
  formatPokemonId,
  formatHeight,
  formatWeight,
} from '@/lib/api/pokeapi';
import { TYPE_COLORS, TYPE_BG_COLORS, type Pokemon, type PokemonTypeName } from '@/lib/types/pokemon';
import { cn } from '@/lib/utils';

const STAT_NAMES: Record<string, string> = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
};

interface CompareSlotProps {
  pokemon: Pokemon | null;
  slot: 1 | 2;
  onRemove: () => void;
}

interface CompareSlotWithChartProps extends CompareSlotProps {
  showChart?: boolean;
}

function CompareSlot({ pokemon, slot, onRemove, showChart }: CompareSlotWithChartProps) {
  if (!pokemon) {
    return (
      <Card className="flex h-full flex-col items-center justify-center border-2 border-dashed">
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">Select a Pokemon</p>
          <p className="text-sm text-muted-foreground">Slot {slot}</p>
        </CardContent>
      </Card>
    );
  }

  const primaryType = pokemon.types[0]?.type.name as PokemonTypeName;

  return (
    <Card className="relative overflow-hidden bg-background/40 py-0">
      {/* Color accent stripe */}
      <div className={cn('absolute left-0 top-0 bottom-0 w-2', TYPE_BG_COLORS[primaryType])} />

      {/* Remove button */}
      <button
        onClick={onRemove}
        aria-label="Remove from comparison"
        className="absolute top-2 right-2 z-10 p-1 rounded-full bg-muted/80 hover:bg-destructive hover:text-destructive-foreground transition-colors"
      >
        <X className="h-3.5 w-3.5" />
      </button>

      <CardContent className="p-4 pl-6 pr-8">
        {/* Header with image */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <span className="text-xs text-muted-foreground">{formatPokemonId(pokemon.id)}</span>
            <h3 className="mb-1 text-base leading-tight font-bold break-words">{formatPokemonName(pokemon.name)}</h3>
            <div className="flex flex-wrap gap-1">
              {pokemon.types.map((typeSlot) => {
                const typeName = typeSlot.type.name as PokemonTypeName;
                return (
                  <Badge
                    key={typeName}
                    className={cn('capitalize text-xs px-2 py-0', TYPE_COLORS[typeName])}
                  >
                    {typeName}
                  </Badge>
                );
              })}
            </div>
            <p className="mt-2 text-xs whitespace-nowrap text-muted-foreground">
              {formatHeight(pokemon.height)}, {formatWeight(pokemon.weight)}
            </p>
          </div>

          {/* Image */}
          <div className="relative h-20 w-20 flex-shrink-0 bg-muted/30 rounded-xl">
            <PokemonImage
              pokemonId={pokemon.id}
              alt=""
              fill
              className="object-contain p-1"
              sizes="80px"
            />
          </div>
        </div>

        {/* Chart inside card on mobile only */}
        {showChart && (
          <div className="mt-3 pt-3 border-t">
            <StatsChart
              stats={pokemon.stats}
              type={primaryType}
              compact
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface CompareContentProps {
  pokemon1: Pokemon | null;
  pokemon2: Pokemon | null;
  removeFromCompare: (slot: 1 | 2) => void;
  isMobile: boolean;
}

function CompareContent({
  pokemon1,
  pokemon2,
  removeFromCompare,
  isMobile,
}: CompareContentProps) {
  const getStatWinner = (statName: string): 'pokemon1' | 'pokemon2' | 'tie' => {
    if (!pokemon1 || !pokemon2) return 'tie';

    const stat1 = pokemon1.stats.find((s) => s.stat.name === statName)?.base_stat || 0;
    const stat2 = pokemon2.stats.find((s) => s.stat.name === statName)?.base_stat || 0;

    if (stat1 > stat2) return 'pokemon1';
    if (stat2 > stat1) return 'pokemon2';
    return 'tie';
  };

  const total1 = pokemon1?.stats.reduce((sum, s) => sum + s.base_stat, 0) || 0;
  const total2 = pokemon2?.stats.reduce((sum, s) => sum + s.base_stat, 0) || 0;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Pokemon 1 */}
        <CompareSlot
          pokemon={pokemon1}
          slot={1}
          onRemove={() => removeFromCompare(1)}
          showChart={isMobile && !!pokemon1 && !!pokemon2}
        />

        {/* Pokemon 2 */}
        <CompareSlot
          pokemon={pokemon2}
          slot={2}
          onRemove={() => removeFromCompare(2)}
          showChart={isMobile && !!pokemon1 && !!pokemon2}
        />
      </div>

      {/* Charts - only on desktop, on mobile they're inside cards */}
      {!isMobile && pokemon1 && pokemon2 && (
        <div className="grid grid-cols-2 gap-4">
          <StatsChart
            stats={pokemon1.stats}
            type={pokemon1.types[0]?.type.name as PokemonTypeName}
            compact
          />
          <StatsChart
            stats={pokemon2.stats}
            type={pokemon2.types[0]?.type.name as PokemonTypeName}
            compact
          />
        </div>
      )}

      {/* Summary */}
      {pokemon1 && pokemon2 && (
        <>
          <Separator />

          <div className="space-y-1.5">
            {pokemon1.stats.map((stat) => {
              const winner = getStatWinner(stat.stat.name);
              const stat1 = stat.base_stat;
              const stat2 =
                pokemon2.stats.find((s) => s.stat.name === stat.stat.name)
                  ?.base_stat || 0;

              return (
                <div
                  key={stat.stat.name}
                  className="grid grid-cols-3 items-center gap-4 text-sm"
                >
                  <span
                    className={cn(
                      'text-right font-medium',
                      winner === 'pokemon1' && 'text-green-600'
                    )}
                  >
                    {stat1}
                  </span>
                  <span className="text-center text-muted-foreground">
                    {STAT_NAMES[stat.stat.name]}
                  </span>
                  <span
                    className={cn(
                      'font-medium',
                      winner === 'pokemon2' && 'text-green-600'
                    )}
                  >
                    {stat2}
                  </span>
                </div>
              );
            })}

            <Separator />

            <div className="grid grid-cols-3 items-center gap-4 text-sm font-bold">
              <span
                className={cn(
                  'text-right',
                  total1 > total2 && 'text-green-600'
                )}
              >
                {total1}
              </span>
              <span className="text-center">Total</span>
              <span className={cn(total2 > total1 && 'text-green-600')}>
                {total2}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/** The comparison without its popup: the card of a Pokemon shows it in its own one. */
export function ComparePanel({ closeLabel, onClose }: { closeLabel: string; onClose: () => void }) {
  const { pokemon1, pokemon2, removeFromCompare, clearCompare } = useCompareStore();
  const isMobile = useIsMobile();

  return (
    <>
      <div className={cn(POPUP_BODY, 'p-6')}>
        <DialogTitle className="mb-4 pr-8 text-2xl font-bold">Compare Pokemon</DialogTitle>
        <CompareContent
          pokemon1={pokemon1}
          pokemon2={pokemon2}
          removeFromCompare={removeFromCompare}
          isMobile={isMobile}
        />
      </div>
      <div className={POPUP_FOOTER}>
        <Button variant="ghost" onClick={clearCompare}>
          Clear all
        </Button>
        <Button variant="ghost" onClick={onClose}>
          {closeLabel}
        </Button>
      </div>
    </>
  );
}

/** The comparison opened from the menu. When a card is open, the comparison is inside its popup. */
export function CompareDialog() {
  const { isOpen, inCard, setIsOpen } = useCompareStore();

  return (
    <Dialog open={isOpen && !inCard} onOpenChange={setIsOpen}>
      <DialogContent aria-describedby={undefined} className={POPUP_FRAME}>
        <ComparePanel closeLabel="Close" onClose={() => setIsOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
