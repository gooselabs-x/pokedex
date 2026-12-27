import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export function PokemonCardSkeleton() {
  return (
    <Card className="flex-row items-center justify-between gap-0 rounded-2xl p-4">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-5 w-24" />
        <div className="flex gap-1">
          <Skeleton className="h-5 w-14 rounded-full" />
          <Skeleton className="h-5 w-14 rounded-full" />
        </div>
      </div>
      <Skeleton className="size-20 rounded-full" />
    </Card>
  );
}
