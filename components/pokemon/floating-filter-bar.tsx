'use client';

import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';
import { LayoutGrid, Move, Search, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { useDebouncedCallback } from '@/hooks/use-debounce';
import { POKEMON_TYPES, TYPE_BG_COLORS, typeTheme, type PokemonTypeName } from '@/lib/types/pokemon';
import { useFilterStore } from '@/stores/filter-store';

const TYPE_ICONS: Record<PokemonTypeName, string> = {
  normal: '⚪',
  fire: '🔥',
  water: '💧',
  grass: '🌿',
  electric: '⚡',
  ice: '❄️',
  fighting: '🥊',
  poison: '☠️',
  ground: '🌍',
  flying: '🕊️',
  psychic: '🔮',
  bug: '🐛',
  rock: '🪨',
  ghost: '👻',
  dragon: '🐉',
  dark: '🌑',
  steel: '⚙️',
  fairy: '✨',
};

const ALL = 'all';

interface TypePickerProps {
  open: boolean;
  value: PokemonTypeName | null;
  onChange: (type: PokemonTypeName | null) => void;
  /** After a press. The arrow keys only move the choice, so the list stays open for them */
  onPress: () => void;
}

function TypePicker({ open, value, onChange, onPress }: TypePickerProps) {
  const group = useRef<HTMLDivElement>(null);

  // The browser gives the focus to the first type, and the arrow keys would start there instead of the chosen one
  useEffect(() => {
    if (open) group.current?.querySelector<HTMLInputElement>(':checked')?.focus();
  }, [open]);

  return (
    <ToggleGroup
      ref={group}
      type="single"
      variant="ghost"
      spacing={2}
      aria-label="Type"
      value={value ?? ALL}
      onValueChange={(type) => onChange(type === ALL ? null : (type as PokemonTypeName))}
      onClick={(event) => {
        // Not in the gap between two types, and not a press the arrow keys make up
        if (event.detail > 0 && (event.target as Element).closest('label')) onPress();
      }}
      className="grid w-full grid-cols-3 px-4 pb-8 sm:grid-cols-4"
    >
      {[ALL, ...POKEMON_TYPES].map((type) => (
        <div
          key={type}
          style={type === ALL ? undefined : typeTheme(type as PokemonTypeName, TYPE_BG_COLORS)}
          className="contents"
        >
          <ToggleGroupItem value={type} className="h-auto w-full flex-col gap-1 rounded-xl bg-muted p-3 text-xs capitalize">
            <span aria-hidden="true" className="text-xl">
              {type === ALL ? '🌐' : TYPE_ICONS[type as PokemonTypeName]}
            </span>
            {type}
          </ToggleGroupItem>
        </div>
      ))}
    </ToggleGroup>
  );
}

const VIEWS = [
  { segment: null, href: '/pokemon', label: 'Wall', Icon: Move },
  { segment: 'grid', href: '/pokemon/grid', label: 'Grid', Icon: LayoutGrid },
];

/** The same list as a wall to drag or as a grid of cards. */
function ViewSwitch() {
  // Not the address: an open card changes it, and the view behind the card stays
  const current = useSelectedLayoutSegment();

  return (
    <nav aria-label="View" className="flex shrink-0 rounded-full bg-muted p-1 dark:bg-input/40">
      {VIEWS.map(({ segment, href, label, Icon }) => (
        <Button
          key={href}
          asChild
          variant={current === segment ? 'default' : 'ghost'}
          size="sm"
          className="rounded-full text-xs font-semibold"
        >
          <Link href={href} aria-label={label} aria-current={current === segment ? 'page' : undefined}>
            <Icon />
            <span className="max-sm:hidden">{label}</span>
          </Link>
        </Button>
      ))}
    </nav>
  );
}

function SearchField() {
  const { searchQuery, setSearchQuery } = useFilterStore();
  const input = useRef<HTMLInputElement>(null);
  const [text, setText] = useState(searchQuery);
  // "Show all Pokemon" clears the search from outside
  const [lastQuery, setLastQuery] = useState(searchQuery);
  if (searchQuery !== lastQuery) {
    setLastQuery(searchQuery);
    if (!searchQuery) setText('');
  }
  const search = useDebouncedCallback((value: string) => setSearchQuery(value), 300);

  function change(event: ChangeEvent<HTMLInputElement>) {
    setText(event.target.value);
    search(event.target.value);
  }

  function clear() {
    setText('');
    setSearchQuery('');
    input.current?.focus();
  }

  return (
    <InputGroup className="h-10 flex-1 rounded-full focus-within:ring-[3px] focus-within:ring-offset-0">
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupInput
        ref={input}
        placeholder="Search..."
        aria-label="Search Pokemon"
        autoComplete="off"
        value={text}
        onChange={change}
      />
      {text && (
        <InputGroupAddon>
          <InputGroupButton size="icon" aria-label="Clear search" onClick={clear} className="size-7 rounded-full p-0">
            <X />
          </InputGroupButton>
        </InputGroupAddon>
      )}
    </InputGroup>
  );
}

/** Below the list: the view, the search and the filter by type, the same for the wall and the grid. */
export function FloatingFilterBar() {
  const { selectedType, setSelectedType } = useFilterStore();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <Drawer open={isFilterOpen} onOpenChange={setIsFilterOpen}>
      <div className="fixed bottom-6 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 items-center gap-2 rounded-full bg-background/80 p-2 shadow-lg shadow-black/10 backdrop-blur-md dark:bg-muted/80 dark:shadow-black/40">
        <ViewSwitch />
        <SearchField />

        {selectedType && (
          <Button
            onClick={() => setSelectedType(null)}
            aria-label={`Remove the ${selectedType} filter`}
            style={typeTheme(selectedType, TYPE_BG_COLORS)}
            className="rounded-full px-3 capitalize"
          >
            <span aria-hidden="true">{TYPE_ICONS[selectedType]}</span>
            <span className="max-sm:hidden">{selectedType}</span>
            <X />
          </Button>
        )}

        <DrawerTrigger asChild>
          <Button
            variant={selectedType ? 'default' : 'secondary'}
            size="icon"
            aria-label="Filter by type"
            className="size-10 rounded-full"
          >
            <SlidersHorizontal />
          </Button>
        </DrawerTrigger>
      </div>

      {/* Outside the bar: a closing drawer is placed by the nearest moved or blurred parent, and the bar is both */}
      <DrawerContent className="mx-auto max-w-2xl rounded-t-3xl">
        <DrawerHeader>
          <DrawerTitle>Filter by type</DrawerTitle>
        </DrawerHeader>
        <TypePicker
          open={isFilterOpen}
          value={selectedType}
          onChange={setSelectedType}
          onPress={() => setIsFilterOpen(false)}
        />
      </DrawerContent>
    </Drawer>
  );
}
