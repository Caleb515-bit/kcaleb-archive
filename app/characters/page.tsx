import type { Metadata } from "next";
import Characters from "@/components/Characters";

export const metadata: Metadata = {
  title: "Characters",
  description:
    "Meet Kcaleb, the Ninth Archivist, and the unratified seats yet to be recorded.",
};

export default function CharactersPage() {
  return (
    <div className="pt-24">
      <div className="px-6 pt-16 text-center lg:px-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.4em] text-cyan/70">
          Confirmed Records
        </span>
        <h1 className="mt-4 font-display text-5xl text-bone">Characters</h1>
      </div>
      <Characters />
    </div>
  );
}
