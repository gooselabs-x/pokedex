'use client';

import { Button } from '@/components/ui/button';
import { Empty, EmptyContent, EmptyHeader, EmptyIcon, EmptyMedia, EmptyTitle } from '@/components/ui/empty';
import { useFilterStore } from '@/stores/filter-store';

export function NothingFound() {
  const resetFilters = useFilterStore((state) => state.resetFilters);

  return (
    <Empty className="min-h-svh">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <EmptyIcon name="search" animate="hover" />
        </EmptyMedia>
        <EmptyTitle>No Pokemon found</EmptyTitle>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" onClick={resetFilters}>
          Show all Pokemon
        </Button>
      </EmptyContent>
    </Empty>
  );
}
