"use client";

import type { MouseEvent } from "react";
import { ArrowRight } from "lucide-react";
import { PokemonImage } from "@/components/pokemon/pokemon-image";
import { HoverLink } from "@/components/shared/hover-link";
import { Button } from "@/components/ui/button";
import { Marquee } from "@/components/ui/marquee";
import { formatPokemonName } from "@/lib/api/pokeapi";
import { SHOWCASE_ROW_1, SHOWCASE_ROW_2, type FamousPokemon } from "@/lib/constants/famous-pokemon";
import { TYPE_BG_COLORS } from "@/lib/types/pokemon";
import { cn } from "@/lib/utils";
import { SectionTitle } from "./section-title";

function PokemonCard({ id, name, type }: FamousPokemon) {
  return (
    <HoverLink
      href={`/pokemon/${id}`}
      // The ticker carries the cards out of sight, so Tab goes to the link to all Pokemon below
      tabIndex={-1}
      className={cn(
        "w-32 shrink-0 rounded-xl p-4 outline-none transition-transform hover:scale-105",
        TYPE_BG_COLORS[type]
      )}
    >
      <PokemonImage pokemonId={id} alt="" width={80} height={80} className="mx-auto drop-shadow-lg" />
      <p className="mt-2 truncate text-center text-sm font-medium">{formatPokemonName(name)}</p>
    </HoverLink>
  );
}

/** The copies of the ticker do not take a press, so it goes to the same card of the first copy. */
function pressFirstCopy(event: MouseEvent<HTMLElement>) {
  const copy = event.currentTarget.querySelector(".gooseui-marquee-copy");
  if (!copy || copy.contains(event.target as Node)) return;
  const inNewTab = event.metaKey || event.ctrlKey || event.button === 1;
  if (event.button !== 0 && !inNewTab) return;
  const { left, width } = copy.getBoundingClientRect();
  const x = left + ((event.clientX - left) % width);
  for (const card of copy.querySelectorAll("a")) {
    const box = card.getBoundingClientRect();
    if (x < box.left || x > box.right) continue;
    if (inNewTab) window.open(card.href, "_blank", "noopener");
    else card.click();
  }
}

export function PokemonShowcase() {
  return (
    <section id="pokemon" className="w-full py-16 md:py-24">
      <div className="mx-auto max-w-screen-xl px-6">
        <SectionTitle note="From classic starters to legendary creatures">Discover All Pokemon</SectionTitle>
      </div>

      <div className="mt-12 space-y-4">
        {[SHOWCASE_ROW_1, SHOWCASE_ROW_2].map((row, index) => (
          <Marquee
            key={index}
            reverse={index === 1}
            pauseOnHover
            duration={60}
            repeat={3}
            gap={16}
            fade={64}
            onClick={pressFirstCopy}
            onAuxClick={pressFirstCopy}
            className="cursor-pointer py-1"
          >
            {row.map((pokemon) => (
              <PokemonCard key={pokemon.id} {...pokemon} />
            ))}
          </Marquee>
        ))}
      </div>

      <div className="mx-auto mt-8 max-w-screen-xl px-6">
        <Button asChild variant="outline" size="lg" className="rounded-full">
          <HoverLink href="/pokemon">
            View all 1000+ Pokemon
            <ArrowRight />
          </HoverLink>
        </Button>
      </div>
    </section>
  );
}
