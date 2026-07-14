"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import CharacterDetail from "@/components/CharacterDetail";
import BookTeaser from "@/components/BookTeaser";
import useIsMobile from "@/lib/useIsMobile";
import { characters, charById, theme, type Character } from "@/lib/characters";

const PANEL_CLIPS = [
  "polygon(0% 0%, 33.4% 0%, 33.4% 100%, 0% 100%)",
  "polygon(33.3% 0%, 66.7% 0%, 66.7% 100%, 33.3% 100%)",
  "polygon(66.6% 0%, 100% 0%, 100% 100%, 66.6% 100%)",
];
const FULL_CLIP = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";

export default function FriendsHub() {
  const isMobile = useIsMobile();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [selected, setSelected] = useState<Character["id"] | null>(null);
  const shouldUseFade = isMobile || prefersReducedMotion;

  const wipeVariants = {
    collapsed: (i: number) => ({
      clipPath: PANEL_CLIPS[i],
      zIndex: 10,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const },
    }),
    expanded: {
      clipPath: FULL_CLIP,
      zIndex: 20,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const },
    },
  };

  // Mobile / reduced-motion: stacked tappable panels + full-screen fade overlay
  if (shouldUseFade) {
    return (
      <>
        <div className="relative flex flex-col pt-20">
          <div className="px-4 py-8 text-center">
            <h1 className="font-display text-4xl font-bold">Meet the Friends</h1>
            <p className="mt-2 font-medium opacity-70">Tap a friend to learn more.</p>
          </div>
          {characters.map((char) => (
            <button
              key={char.id}
              onClick={() => setSelected(char.id)}
              className="group relative flex h-[30vh] w-full flex-col items-center justify-center"
              style={{ backgroundColor: char.color }}
            >
              <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-white/30 shadow-lg">
                <span className="px-2 text-center text-sm font-bold text-ink/70">
                  {char.name}
                  <br />
                  Silhouette
                </span>
              </div>
              <h2 className="font-display text-3xl font-bold text-ink">{char.name}</h2>
              <div className="mt-1 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ink/80">
                Explore <ChevronRight size={14} aria-hidden />
              </div>
            </button>
          ))}
        </div>

        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 overflow-y-auto"
              style={{ backgroundColor: theme.bg }}
            >
              <CharacterDetail
                character={charById[selected]}
                onBack={() => setSelected(null)}
                prefersReducedMotion={prefersReducedMotion}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <BookTeaser />
      </>
    );
  }

  // Desktop: three full-screen stacked layers, clipped to thirds; selection wipes open
  return (
    <>
      <div className="relative h-screen overflow-hidden">
        <AnimatePresence>
          {!selected && (
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="pointer-events-none absolute left-0 right-0 top-24 z-40 text-center"
            >
              <h1 className="font-display inline-block rounded-full bg-white/60 px-6 py-2 text-4xl font-bold shadow-sm backdrop-blur-sm md:text-5xl">
                Meet the Friends
              </h1>
            </motion.div>
          )}
        </AnimatePresence>

        {characters.map((char, i) => (
          <motion.div
            key={char.id}
            custom={i}
            variants={wipeVariants}
            initial="collapsed"
            animate={selected === char.id ? "expanded" : "collapsed"}
            className={`absolute inset-0 ${
              selected === char.id ? "overflow-y-auto" : "overflow-hidden"
            } group`}
            style={{ backgroundColor: char.color }}
          >
            {/* Split-view content, centred in this panel's third */}
            <AnimatePresence>
              {!selected && (
                <motion.button
                  initial={false}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelected(char.id)}
                  className="absolute top-1/2 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center transition-transform duration-500 group-hover:scale-105"
                  style={{ left: `${i * 33.33 + 16.67}%` }}
                  aria-label={`Explore ${char.name} the ${char.animal}`}
                >
                  <div className="relative mb-6 flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-white/30 shadow-lg md:h-44 md:w-44">
                    <div className="px-2 text-center font-bold text-ink/70">
                      {char.name}
                      <br />
                      Silhouette
                    </div>
                  </div>
                  <h2 className="font-display mb-2 text-4xl font-bold text-ink md:text-5xl">
                    {char.name}
                  </h2>
                  <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-ink/80">
                    Explore <ChevronRight size={16} aria-hidden />
                  </div>
                </motion.button>
              )}
            </AnimatePresence>

            {/* Expanded detail */}
            <AnimatePresence>
              {selected === char.id && (
                <CharacterDetail
                  character={char}
                  onBack={() => setSelected(null)}
                  prefersReducedMotion={prefersReducedMotion}
                />
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      <BookTeaser />
    </>
  );
}
