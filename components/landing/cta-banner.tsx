import { ArrowRight, Gamepad2 } from "lucide-react";
import { HoverLink } from "@/components/shared/hover-link";
import { Button } from "@/components/ui/button";
import { MeshGradient } from "@/components/ui/mesh-gradient";

/** Dark enough for white text on any of them. */
const COLORS = ["#7c3aed", "#2563eb", "#db2777", "#4f46e5", "#0369a1"];

export function CTABanner() {
  return (
    <section className="mx-auto w-full max-w-screen-xl px-6 py-16 md:py-24">
      <div className="relative overflow-hidden rounded-3xl bg-indigo-700 p-8 text-white sm:p-12">
        <MeshGradient colors={COLORS} />

        <div className="relative">
          <h2 className="max-w-[20ch] text-3xl font-semibold tracking-tight text-balance md:text-5xl">
            Ready to Catch &apos;Em All?
          </h2>
          <p className="mt-4 max-w-xl text-lg text-pretty text-white/90">
            Start your Pokemon journey today. Explore the complete Pokedex, compare stats, and become a Pokemon master!
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="rounded-full bg-white text-indigo-700 hover:bg-white/90">
              <HoverLink href="/pokemon">
                Explore Pokedex
                <ArrowRight />
              </HoverLink>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/70 bg-transparent text-white hover:bg-white/10 hover:text-white dark:border-white/70 dark:bg-transparent dark:hover:bg-white/10"
            >
              <HoverLink href="/quiz">
                <Gamepad2 />
                Play Quiz
              </HoverLink>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
