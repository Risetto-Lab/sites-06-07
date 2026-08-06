import Link from "next/link";
import { Heart } from "lucide-react";
import { theme, BOOKS_URL } from "@/lib/characters";
import { FEELINGS_GARDEN_URL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-ink px-4 py-12 text-center text-white/80">
      <div className="mx-auto max-w-4xl">
        <div className="font-display mb-6 flex items-center justify-center gap-2 text-2xl font-bold text-white">
          <Heart style={{ color: theme.milo }} fill={theme.milo} aria-hidden /> Little Brave Hearts
        </div>
        <div className="mb-8 flex flex-wrap justify-center gap-6 font-medium">
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <Link href="/friends" className="transition-colors hover:text-white">
            Meet the Friends
          </Link>
          <a
            href={FEELINGS_GARDEN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Feelings Garden
          </a>
          <Link href="/guide" className="transition-colors hover:text-white">
            Guide
          </Link>
          <a
            href={BOOKS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            The Books
          </a>
        </div>
        <p className="text-sm text-white/70">
          © {new Date().getFullYear()} Little Brave Hearts Series. All rights reserved.
          <br />
          Designed with care for little ones everywhere.
        </p>
      </div>
    </footer>
  );
}
