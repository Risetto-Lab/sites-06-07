import { BookOpen } from "lucide-react";
import { charById, theme } from "@/lib/characters";

const teasers = [
  { char: charById.milo, tagline: "A curious tale about trying new things." },
  { char: charById.nia, tagline: "A gentle tale about finding your voice." },
  { char: charById.theo, tagline: "A brave tale about learning to wait." },
];

export default function BookTeaser() {
  return (
    <section className="relative z-10 border-t border-gray-100 bg-white px-4 py-24">
      <div className="mx-auto max-w-5xl text-center">
        <div
          className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full border border-gray-200 shadow-sm"
          style={{ backgroundColor: theme.bg }}
        >
          <BookOpen size={32} aria-hidden />
        </div>
        <h2 className="font-display mb-12 text-4xl font-bold">The Adventures Continue</h2>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">
          {teasers.map(({ char, tagline }) => (
            <div
              key={char.id}
              className="group relative flex min-h-[250px] flex-col items-center justify-center overflow-hidden rounded-[2rem] border-2 p-8"
              style={{ backgroundColor: theme.bg, borderColor: `${char.color}40` }}
            >
              <div
                className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-10"
                style={{ backgroundColor: char.color }}
                aria-hidden
              />
              <span className="mb-3 block text-sm font-bold uppercase tracking-widest opacity-60">
                {char.name}&rsquo;s Story
              </span>
              <h3 className="font-display relative z-10 mb-4 text-2xl font-bold">Coming Soon</h3>
              <p className="relative z-10 font-medium opacity-70">{tagline}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
