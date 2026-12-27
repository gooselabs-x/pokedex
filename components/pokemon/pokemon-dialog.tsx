'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { ComparePanel } from '@/components/pokemon/compare-dialog';
import { PokemonInfo, PokemonInfoSkeleton, PokemonStripe } from '@/components/pokemon/pokemon-detail';
import { POPUP_BODY, POPUP_FOOTER, POPUP_FRAME } from '@/components/pokemon/popup-frame';
import { usePokemon } from '@/hooks/use-pokemon';
import { extractEvolutionChainId } from '@/lib/api/pokeapi';
import { cardIdOfClick } from '@/lib/card-link';
import { TOTAL_POKEMON } from '@/lib/constants/generations';
import type { PokemonCardData } from '@/lib/types/pokemon';
import { cn } from '@/lib/utils';
import { useCompareStore } from '@/stores/compare-store';

/** Takes the whole card from our server and puts it where usePokemon looks for its parts. */
async function loadCard(queryClient: QueryClient, id: string) {
  const response = await fetch(`/api/pokemon/${id}`);
  if (!response.ok) throw new Error(`Failed to load the card of ${id}`);
  const { pokemon, species, evolutionChain }: PokemonCardData = await response.json();

  queryClient.setQueryData(['pokemon', id], pokemon);
  queryClient.setQueryData(['pokemon-species', id], species);
  if (evolutionChain && species.evolution_chain) {
    queryClient.setQueryData(['evolution-chain', extractEvolutionChainId(species.evolution_chain.url)], evolutionChain);
  }
  return true;
}

/**
 * The card of a Pokemon over the list. The address is the one of its page, so it can be shared, and Back closes the card.
 * The comparison opens in the same popup instead of the card: there is never a popup over a popup.
 */
export function PokemonDialog({ id }: { id: string | null }) {
  const { isOpen: comparing, setIsOpen: setComparing, setInCard } = useCompareStore();

  // What was open stays in the closing dialog until the animation ends
  const [shown, setShown] = useState({ id, comparing });
  if (id && (id !== shown.id || comparing !== shown.comparing)) setShown({ id, comparing });

  const isOpen = id !== null;
  useEffect(() => {
    setInCard(isOpen);
    return () => setInCard(false);
  }, [isOpen, setInCard]);

  const opener = useRef<Element | null>(null);
  const closing = useRef(false);
  useEffect(() => {
    closing.current = false;
  }, [id]);

  function close() {
    // Back works with a delay, and a second Escape in between would leave the wall
    if (closing.current) return;
    closing.current = true;
    window.history.back();
  }

  /** Neighbours and evolutions change the card in the same dialog and in the same step of the history. */
  function openInside(event: MouseEvent<HTMLElement>) {
    const next = cardIdOfClick(event);
    if (!next) return;
    event.preventDefault();
    if (next !== id) window.history.replaceState(null, '', `/pokemon/${next}`);
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && close()}>
      <DialogContent
        aria-describedby={undefined}
        onClickCapture={openInside}
        onOpenAutoFocus={(event) => {
          opener.current = document.activeElement;
          // The dialog itself, not the close button: after a press with the mouse a ring there is noise
          event.preventDefault();
          (event.currentTarget as HTMLElement).focus();
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          // The pictures of the wall are not in the Tab order, only a link from the list takes the focus back
          if (opener.current instanceof HTMLElement && opener.current.tabIndex >= 0) opener.current.focus();
        }}
        className={POPUP_FRAME}
      >
        {shown.comparing ? (
          <ComparePanel closeLabel="Back to the card" onClose={() => setComparing(false)} />
        ) : (
          shown.id && <DialogCard key={shown.id} id={shown.id} />
        )}
      </DialogContent>
    </Dialog>
  );
}

function DialogCard({ id }: { id: string }) {
  const queryClient = useQueryClient();
  const { isPending } = useQuery({
    queryKey: ['pokemon-card', id],
    queryFn: () => loadCard(queryClient, id),
    staleTime: Infinity,
    retry: false,
  });

  return (
    <>
      {/* If our server has no answer, the card asks PokeAPI itself */}
      {isPending ? <LoadingCard /> : <LoadedCard id={id} />}
      <Neighbours id={Number(id)} />
    </>
  );
}

const BODY = cn(POPUP_BODY, 'py-6 pl-8 pr-6 [&>:first-child]:pr-8');

function LoadingCard() {
  return (
    <>
      <PokemonStripe />
      <div className={BODY}>
        <DialogTitle className="sr-only">Loading Pokemon</DialogTitle>
        <PokemonInfoSkeleton />
      </div>
    </>
  );
}

function LoadedCard({ id }: { id: string }) {
  const { pokemon, species, evolutionChain, isLoading, isError } = usePokemon(id);

  if (isLoading) return <LoadingCard />;

  if (isError || !pokemon) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
        <DialogTitle>This Pokemon did not load</DialogTitle>
        <Button variant="outline" onClick={() => window.location.reload()}>
          Try again
        </Button>
      </div>
    );
  }

  return (
    <>
      <PokemonStripe pokemon={pokemon} />
      <div className={BODY}>
        <PokemonInfo pokemon={pokemon} species={species} evolutionChain={evolutionChain} title={DialogTitle} />
      </div>
    </>
  );
}

function Neighbours({ id }: { id: number }) {
  return (
    <div className={POPUP_FOOTER}>
      {id > 1 ? (
        <Button variant="ghost" asChild>
          <Link href={`/pokemon/${id - 1}`} prefetch={false}>
            <ArrowLeft className="h-4 w-4" />
            Previous
          </Link>
        </Button>
      ) : (
        <span />
      )}
      {id < TOTAL_POKEMON && (
        <Button variant="ghost" asChild>
          <Link href={`/pokemon/${id + 1}`} prefetch={false}>
            Next
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      )}
    </div>
  );
}
