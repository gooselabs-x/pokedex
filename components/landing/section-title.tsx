import type { ReactNode } from "react";

/** Title of a section, the same size as in the GooseUI blocks of the page. */
export function SectionTitle({ children, note }: { children: ReactNode; note: string }) {
  return (
    <div>
      <h2 className="max-w-[20ch] text-3xl font-semibold tracking-tight text-balance md:text-5xl">{children}</h2>
      <p className="mt-4 max-w-2xl text-lg text-pretty text-muted-foreground">{note}</p>
    </div>
  );
}
