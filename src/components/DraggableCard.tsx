"use client";

import { useState } from "react";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import { Sparkles, PaintBucket } from "lucide-react";
import type { Character } from "@/lib/characters";

type Props = {
  character: Character;
  isMobile: boolean;
  onDrop: (character: Character) => void;
  index: number;
};

export default function DraggableCard({ character, isMobile, onDrop, index }: Props) {
  const prefersReducedMotion = useReducedMotion();
  const [isDragging, setIsDragging] = useState(false);

  const idleAnimation =
    !prefersReducedMotion && !isDragging
      ? {
          rotate: [character.rotation - 1.5, character.rotation + 1.5, character.rotation - 1.5],
          y: [-2, 2, -2],
          transition: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut" as const,
            delay: index * 0.5,
          },
        }
      : { rotate: character.rotation, y: 0 };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    const trayElement = document.getElementById("download-tray");
    if (trayElement) {
      const r = trayElement.getBoundingClientRect();
      if (
        info.point.x >= r.left &&
        info.point.x <= r.right &&
        info.point.y >= r.top &&
        info.point.y <= r.bottom
      ) {
        onDrop(character);
      }
    }
  };

  return (
    <motion.div
      drag={!isMobile}
      dragSnapToOrigin={true}
      dragElastic={0.4}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={handleDragEnd}
      onClick={() => {
        if (isMobile) onDrop(character);
      }}
      whileHover={!isMobile ? { scale: 1.05, zIndex: 10, cursor: "grab" } : { scale: 1.02 }}
      whileTap={!isMobile ? { scale: 0.95, cursor: "grabbing" } : { scale: 0.95 }}
      whileDrag={{ scale: 1.1, zIndex: 50, rotate: 0 }}
      animate={idleAnimation}
      className="torn-edge group relative mx-2 my-4 flex h-64 w-48 touch-none select-none flex-col bg-white p-3 shadow-[0_10px_30px_rgba(0,0,0,0.1)] sm:h-72 sm:w-56"
      style={{ rotate: character.rotation, border: `2px solid ${character.color}30` }}
      role={isMobile ? "button" : undefined}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onDrop(character);
        }
      }}
    >
      <div className="pointer-events-none absolute right-2 top-2 z-10 hidden rounded-full bg-black/10 p-1 opacity-0 transition-opacity group-hover:opacity-100 sm:block">
        <Sparkles size={16} style={{ color: character.color }} aria-hidden />
      </div>

      <div className="relative flex w-full flex-1 items-center justify-center overflow-hidden rounded border-2 border-dashed border-gray-300 bg-[#F5F5F5]">
        {/* TODO: replace with Gemini-generated line art */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(${character.color} 2px, transparent 2px)`,
            backgroundSize: "15px 15px",
          }}
          aria-hidden
        />
        <div className="relative z-10 p-4 text-center">
          <PaintBucket size={48} className="mx-auto mb-2 opacity-60" style={{ color: character.color }} aria-hidden />
          <span className="text-sm font-bold text-gray-500">Line Art Placeholder</span>
        </div>
      </div>

      <div className="pointer-events-none mt-3 text-center">
        <h2 className="font-display text-lg font-bold leading-tight">
          {character.name} the {character.animal}
        </h2>
        <p className="mt-1 text-xs font-bold uppercase tracking-wider text-gray-600">
          {isMobile ? "Tap to select" : "Drag to tray"}
        </p>
      </div>

      <div className="pointer-events-none absolute -top-3 left-1/2 z-20 h-6 w-16 -translate-x-1/2 rotate-[-2deg] bg-white/40 shadow-sm backdrop-blur-sm" aria-hidden />
    </motion.div>
  );
}
