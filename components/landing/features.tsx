import { Box, Dna, Gamepad2, LayoutGrid, Scale, Search } from "lucide-react";
import { FeatureList, type FeatureListItem } from "@/components/blocks/features/feature-list";

const features: FeatureListItem[] = [
  {
    id: "pokedex",
    icon: Search,
    title: "Complete Pokedex",
    description: "Browse through 1000+ Pokemon with detailed stats, abilities, and type information.",
  },
  {
    id: "views",
    icon: LayoutGrid,
    title: "Wall or grid",
    description: "Drag an endless wall of Pokemon in any direction or go through them card by card.",
  },
  {
    id: "compare",
    icon: Scale,
    title: "Compare Pokemon",
    description: "Compare two Pokemon side by side to see which one has better stats for your team.",
  },
  {
    id: "evolution",
    icon: Dna,
    title: "Evolution Chains",
    description: "Discover evolution paths and learn what triggers each Pokemon's evolution.",
  },
  {
    id: "quiz",
    icon: Gamepad2,
    title: "Quiz Game",
    description: 'Test your Pokemon knowledge with "Who\'s That Pokemon?" silhouette quiz.',
  },
  {
    id: "pictures",
    icon: Box,
    title: "2D or 3D",
    description: "Switch all pictures between the original artwork and 3D models at any moment.",
  },
];

export function Features() {
  return (
    <section id="features" className="mx-auto w-full max-w-screen-xl px-6 py-16 md:py-24">
      <FeatureList
        title="Everything You Need"
        description="All the tools and information you need to become a Pokemon master"
        items={features}
      />
    </section>
  );
}
