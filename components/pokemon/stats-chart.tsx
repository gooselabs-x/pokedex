import { RadarChart } from '@/components/ui/radar-chart';
import { TYPE_COLORS_HEX, type PokemonStat, type PokemonTypeName } from '@/lib/types/pokemon';
import { cn } from '@/lib/utils';

export const STAT_NAMES: Record<string, string> = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
};

interface StatsRadarProps {
  name: string;
  stats: PokemonStat[];
  type: PokemonTypeName;
  /** Value at the edge of the chart. Two charts to compare need the same one */
  max?: number;
  className?: string;
}

/** Base stats as a figure in the colour of the type. */
export function StatsRadar({ name, stats, type, max, className }: StatsRadarProps) {
  return (
    <RadarChart
      title={`Base stats of ${name}`}
      axisHeader="Stat"
      axes={stats.map(({ stat }) => ({ key: stat.name, label: STAT_NAMES[stat.name] ?? stat.name }))}
      series={[
        {
          name,
          color: TYPE_COLORS_HEX[type],
          values: Object.fromEntries(stats.map(({ stat, base_stat }) => [stat.name, base_stat])),
        },
      ]}
      max={max}
      showLegend={false}
      // The figure grows with the scroll of its container and would stay half-grown in the popup, where there is little to scroll
      className="[&_[data-series]]:animate-none!"
      plotClassName={cn('px-12 py-5', className)}
    />
  );
}

export function StatsChart({ name, stats, type }: StatsRadarProps) {
  const total = stats.reduce((sum, stat) => sum + stat.base_stat, 0);

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-12">
      <div className="w-full max-w-72 shrink-0">
        <StatsRadar name={name} stats={stats} type={type} />
      </div>

      <dl className="w-full flex-1 space-y-2 text-sm">
        {stats.map((stat) => (
          <div key={stat.stat.name} className="flex justify-between">
            <dt className="text-muted-foreground">{STAT_NAMES[stat.stat.name] ?? stat.stat.name}</dt>
            <dd className="font-semibold tabular-nums">{stat.base_stat}</dd>
          </div>
        ))}
        <div className="mt-2 flex justify-between border-t pt-2">
          <dt className="font-semibold">Total</dt>
          <dd className="font-bold tabular-nums">{total}</dd>
        </div>
      </dl>
    </div>
  );
}
