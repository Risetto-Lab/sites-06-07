"use client";

import { motion } from "framer-motion";
import { Download, Scissors, Star } from "lucide-react";
import DraggableCard from "@/components/DraggableCard";
import { characters, theme, type Character } from "@/lib/characters";

type Props = {
  onOpenModal: (character: Character | null) => void;
  isMobile: boolean;
};

export default function Hero({ onOpenModal, isMobile }: Props) {
  return (
    <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-24">
      <div className="craft-table-pattern pointer-events-none absolute inset-0 z-0" aria-hidden />

      <div className="relative z-10 mx-auto mb-12 max-w-4xl text-center">
        {/* initial={false}: the hero must render readable without JS/rAF (playbook §5) */}
        <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span
            className="mb-4 inline-block rounded-full px-4 py-1 text-sm font-bold uppercase tracking-wider shadow-sm"
            style={{ backgroundColor: `${theme.nia}40`, color: "#B05A14" }}
          >
            Fun &amp; Creative Activity
          </span>
          <h1 className="font-display mb-6 text-5xl font-bold leading-tight md:text-7xl">
            Free colouring pages for <br className="hidden md:block" />
            <span className="relative inline-block">
              little brave hearts
              <svg
                className="absolute -bottom-1 left-0 h-4 w-full opacity-70"
                viewBox="0 0 200 20"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M0,10 Q50,20 100,10 T200,10"
                  fill="none"
                  stroke={theme.theo}
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-xl font-medium opacity-80">
            Join Milo, Nia, and Theo on their adventures!{" "}
            {isMobile
              ? "Tap your favourite character"
              : "Drag your favourite character to the download tray"}{" "}
            to get high-resolution printable PDFs instantly.
          </p>
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto mb-16 flex w-full max-w-5xl flex-wrap items-center justify-center gap-4 px-4 sm:gap-12">
        {characters.map((char, i) => (
          <DraggableCard key={char.id} character={char} isMobile={isMobile} onDrop={onOpenModal} index={i} />
        ))}
      </div>

      {!isMobile && (
        <motion.div
          id="download-tray"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative z-10 mx-auto mt-4 flex w-full max-w-md flex-col items-center justify-center rounded-3xl border-4 border-dashed bg-white/60 p-8 shadow-xl backdrop-blur-md transition-colors"
          style={{ borderColor: theme.milo }}
        >
          <div className="absolute -top-6 px-4" style={{ backgroundColor: theme.bg }}>
            <div className="rounded-full border bg-white p-3 shadow-md" style={{ borderColor: theme.milo }}>
              <Download size={24} style={{ color: theme.milo }} aria-hidden />
            </div>
          </div>
          <h2 className="font-display mt-4 text-center text-2xl font-bold">Download Tray</h2>
          <p className="mt-2 text-center font-bold text-gray-600">Drag a paper cutout here!</p>
          <button
            onClick={() => onOpenModal(null)}
            className="mt-6 rounded-full bg-gray-200 px-6 py-2 text-sm font-bold text-gray-700 transition-colors hover:bg-gray-300"
          >
            Or click here to download all
          </button>
        </motion.div>
      )}

      {isMobile && (
        <button
          onClick={() => onOpenModal(null)}
          className="relative z-10 mt-8 flex items-center gap-2 rounded-full px-8 py-4 text-lg font-bold text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
          style={{ backgroundColor: "#B05A14" }}
        >
          Download All Pages <Download size={20} aria-hidden />
        </button>
      )}

      <div className="pointer-events-none absolute left-10 top-1/4 hidden rotate-12 opacity-20 lg:block" aria-hidden>
        <Scissors size={64} style={{ color: theme.theo }} />
      </div>
      <div className="pointer-events-none absolute bottom-1/4 right-10 hidden -rotate-12 opacity-20 lg:block" aria-hidden>
        <Star size={48} style={{ color: theme.milo }} fill={theme.milo} />
      </div>
    </section>
  );
}
