"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { theme, type CharacterStat } from "@/lib/characters";

type Props = {
  stat: CharacterStat;
  color: string;
  prefersReducedMotion: boolean;
};

export default function StatCard({ stat, color, prefersReducedMotion }: Props) {
  const [isFlipped, setIsFlipped] = useState(false);
  const Icon = stat.icon;

  if (prefersReducedMotion) {
    return (
      <button
        onClick={() => setIsFlipped(!isFlipped)}
        className="flex h-40 w-full cursor-pointer flex-col items-center justify-center rounded-2xl border bg-white p-6 text-center transition-colors"
        style={{ borderColor: isFlipped ? color : "#eee" }}
        aria-pressed={isFlipped}
      >
        {isFlipped ? (
          <div>
            <span className="mb-2 block text-sm font-bold uppercase tracking-widest opacity-60">
              Fun Fact
            </span>
            <p className="font-medium">{stat.fact}</p>
          </div>
        ) : (
          <div>
            <div
              className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full"
              style={{ backgroundColor: `${color}30`, color: theme.text }}
            >
              <Icon size={24} aria-hidden />
            </div>
            <h2 className="font-display text-lg font-bold">{stat.label}</h2>
            <p className="text-sm font-bold uppercase opacity-60">{stat.value}</p>
          </div>
        )}
      </button>
    );
  }

  return (
    <button
      className="perspective-1000 h-40 w-full cursor-pointer text-left"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
      aria-pressed={isFlipped}
      aria-label={`${stat.label}: ${stat.value}. Flip for a fun fact.`}
    >
      <motion.div
        className="preserve-3d relative h-full w-full transition-transform duration-500 ease-out"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
      >
        <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm">
          <div
            className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full"
            style={{ backgroundColor: `${color}30`, color: theme.text }}
          >
            <Icon size={24} aria-hidden />
          </div>
          <h3 className="font-display text-lg font-bold">{stat.label}</h3>
          <p className="text-sm font-bold uppercase opacity-60">{stat.value}</p>
        </div>
        <div
          className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border bg-white p-6 text-center shadow-md"
          style={{ borderColor: color }}
        >
          <span className="mb-2 block text-xs font-bold uppercase tracking-widest opacity-60">
            Fun Fact
          </span>
          <p className="text-sm font-medium leading-snug">{stat.fact}</p>
        </div>
      </motion.div>
    </button>
  );
}
