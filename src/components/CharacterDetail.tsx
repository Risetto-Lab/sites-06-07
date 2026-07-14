"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import StatCard from "@/components/StatCard";
import type { Character } from "@/lib/characters";

type Props = {
  character: Character;
  onBack: () => void;
  prefersReducedMotion: boolean;
};

export default function CharacterDetail({ character, onBack, prefersReducedMotion }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="relative z-10 flex min-h-screen w-full flex-col items-center px-4 pb-16 pt-24"
      style={{ backgroundColor: `${character.color}15` }}
    >
      <button
        onClick={onBack}
        className="absolute left-4 top-20 z-50 flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 font-bold opacity-80 backdrop-blur-sm transition-opacity hover:opacity-100 sm:left-8 sm:top-24"
      >
        <ArrowLeft size={20} aria-hidden /> Back to friends
      </button>

      <div className="mx-auto w-full max-w-4xl">
        <div className="mb-16 flex flex-col items-center gap-12 pt-12 md:flex-row md:pt-8">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="relative flex h-64 w-64 flex-shrink-0 items-center justify-center overflow-hidden rounded-full border-8 shadow-xl md:h-96 md:w-96"
            style={{ backgroundColor: character.color, borderColor: "white" }}
          >
            <div className="absolute inset-0 bg-white/20" aria-hidden />
            {/* TODO: replace with Gemini-generated portrait */}
            <span className="font-display relative z-10 px-4 text-center text-2xl font-bold text-ink/60">
              {character.name} Portrait
              <br />
              Placeholder
            </span>
          </motion.div>

          <div className="flex-1 text-center md:text-left">
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="font-display mb-2 text-5xl font-bold md:text-7xl"
            >
              {character.name}
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mb-6 text-xl font-bold uppercase tracking-widest opacity-60"
            >
              The {character.animal}
            </motion.p>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-2xl font-medium leading-relaxed"
            >
              {character.blurb}
            </motion.p>
          </div>
        </div>

        <motion.blockquote
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="relative mb-16 rounded-[2rem] border bg-white p-8 shadow-sm md:p-10"
          style={{ borderColor: `${character.color}40` }}
        >
          <div className="absolute -top-6 left-10 text-6xl" style={{ color: character.color }} aria-hidden>
            &ldquo;
          </div>
          <p className="font-display relative z-10 text-center text-2xl font-medium italic md:text-3xl">
            {character.quote}
          </p>
        </motion.blockquote>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {character.stats.map((stat, idx) => (
            <StatCard key={idx} stat={stat} color={character.color} prefersReducedMotion={prefersReducedMotion} />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
