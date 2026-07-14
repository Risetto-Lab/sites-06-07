"use client";

import Link from "next/link";
import { ChevronRight, BookOpen, Star } from "lucide-react";
import { theme, BOOKS_URL } from "@/lib/characters";

export default function AboutTeaser() {
  return (
    <section className="px-4 py-20" style={{ backgroundColor: theme.bg }}>
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-10 rounded-[3rem] border border-gray-100 bg-white p-8 shadow-xl md:flex-row md:p-16">
        <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border-4 border-white bg-[#F0EDE8] shadow-inner md:w-1/3">
          <div className="p-6 text-center">
            <Star size={40} className="mx-auto mb-4 fill-yellow-500 text-yellow-500 opacity-40" aria-hidden />
            <span className="font-display text-xl font-bold opacity-70">Book Cover Placeholder</span>
          </div>
        </div>
        <div className="w-full text-center md:w-2/3 md:text-left">
          <h2 className="font-display mb-4 text-3xl font-bold md:text-4xl">Discover the Story</h2>
          <p className="mb-8 text-lg leading-relaxed opacity-80">
            The colouring pages are just the beginning! Meet the friends behind the pictures, then
            dive into the Little Brave Hearts storybook series — beautifully illustrated tales that
            nurture courage, kindness, and emotional resilience.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
            <Link
              href="/friends"
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-lg font-bold text-ink shadow-md transition-transform hover:-translate-y-1 hover:shadow-lg"
              style={{ backgroundColor: theme.nia }}
            >
              Meet the Friends <ChevronRight size={20} aria-hidden />
            </Link>
            <a
              href={BOOKS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 px-8 py-4 text-lg font-bold shadow-md transition-transform hover:-translate-y-1 hover:shadow-lg"
              style={{ borderColor: theme.milo, color: "#B05A14" }}
            >
              Explore the Books <BookOpen size={20} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
