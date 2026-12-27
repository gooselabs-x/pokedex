import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Marquee } from "@/components/ui/marquee";
import { SectionTitle } from "./section-title";

const TRAINER_SPRITES_BASE = "https://play.pokemonshowdown.com/sprites/trainers";

const testimonials = [
  {
    name: "Ash Ketchum",
    designation: "Pokemon Trainer",
    location: "Pallet Town",
    testimonial:
      "This Pokedex was with me through the whole journey. The evolution chains are super helpful!",
    avatar: `${TRAINER_SPRITES_BASE}/ash.png`,
  },
  {
    name: "Misty",
    designation: "Gym Leader",
    location: "Cerulean City",
    testimonial:
      "As a Water-type specialist, I love how easy it is to filter Pokemon by type. Great for planning gym strategies!",
    avatar: `${TRAINER_SPRITES_BASE}/misty.png`,
  },
  {
    name: "Brock",
    designation: "Pokemon Breeder",
    location: "Pewter City",
    testimonial:
      "The breeding information and egg groups data is incredibly detailed. Perfect for any Pokemon breeder!",
    avatar: `${TRAINER_SPRITES_BASE}/brock.png`,
  },
  {
    name: "Gary Oak",
    designation: "Pokemon Researcher",
    location: "Pallet Town",
    testimonial:
      "The compare feature is genius! I use it all the time to analyze Pokemon stats for my research.",
    avatar: `${TRAINER_SPRITES_BASE}/blue.png`,
  },
  {
    name: "Professor Oak",
    designation: "Pokemon Professor",
    location: "Pallet Town",
    testimonial:
      "A comprehensive Pokedex that would make any researcher proud. The data accuracy is remarkable!",
    avatar: `${TRAINER_SPRITES_BASE}/oak.png`,
  },
  {
    name: "Cynthia",
    designation: "Champion",
    location: "Sinnoh Region",
    testimonial:
      "Every champion starts with the stats. Here I see the strong and the weak sides of a Pokemon at a glance.",
    avatar: `${TRAINER_SPRITES_BASE}/cynthia.png`,
  },
];

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[number] }) {
  return (
    <Card className="w-80 gap-4 self-stretch p-5">
      <div className="flex items-center gap-3">
        <Avatar hoverEffect={false}>
          <AvatarImage src={testimonial.avatar} alt="" />
          <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-sm font-semibold">{testimonial.name}</p>
          <p className="text-xs text-muted-foreground">
            {testimonial.designation} • {testimonial.location}
          </p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground italic">&quot;{testimonial.testimonial}&quot;</p>
    </Card>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-16 md:py-24">
      <div className="mx-auto max-w-screen-xl px-6">
        <SectionTitle note="See what Pokemon trainers around the world are saying">Loved by Trainers</SectionTitle>
      </div>

      <div className="mt-12 space-y-4">
        {[testimonials, [...testimonials].reverse()].map((row, index) => (
          <Marquee key={index} reverse={index === 1} pauseOnHover duration={80} repeat={3} gap={16} fade={64}>
            {row.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} />
            ))}
          </Marquee>
        ))}
      </div>
    </section>
  );
}
