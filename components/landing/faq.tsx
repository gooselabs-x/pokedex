import { DetailsAccordion } from "@/components/ui/details-accordion";
import { SectionTitle } from "./section-title";

const faqs = [
  {
    title: "How many Pokemon are included?",
    content:
      "Our Pokedex includes all 1000+ Pokemon from Generation 1 through Generation 9.",
  },
  {
    title: "Where does the data come from?",
    content:
      "From PokeAPI, an open database of Pokemon: stats, abilities, moves, and evolution chains.",
  },
  {
    title: "Is this site official?",
    content:
      "This is a fan-made project for educational purposes. Pokemon is a trademark of Nintendo/Game Freak.",
  },
  {
    title: "Does it work on mobile?",
    content:
      "Absolutely! The Pokedex is fully responsive and works great on phones, tablets, and desktops.",
  },
  {
    title: "Is it free to use?",
    content:
      "Yes, completely free! No sign-up required. Just start exploring Pokemon right away.",
  },
  {
    title: "How often is it updated?",
    content:
      "The site takes fresh data from PokeAPI about once a month.",
  },
];

export function FAQ() {
  return (
    <section
      id="faq"
      className="mx-auto grid w-full max-w-screen-xl gap-x-12 gap-y-10 px-6 py-16 md:grid-cols-[2fr_3fr] md:py-24"
    >
      <SectionTitle note="Everything you need to know about the Pokedex">Frequently Asked Questions</SectionTitle>
      <DetailsAccordion items={faqs} name="faq" className="self-start" />
    </section>
  );
}
