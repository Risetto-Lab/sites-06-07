"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart } from "lucide-react";
import { theme, BOOKS_URL } from "@/lib/characters";

const links = [
  { href: "/friends", label: "Friends" },
  { href: "/guide", label: "Guide" },
];

export default function SiteNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed left-0 right-0 top-0 z-40 flex items-center justify-between border-b border-gray-100 bg-white/80 px-6 py-4 backdrop-blur-md">
      <Link href="/" className="font-display group flex items-center gap-2 text-xl font-bold">
        <Heart
          size={24}
          className="transition-transform group-hover:scale-110"
          style={{ color: theme.milo }}
          fill={theme.milo}
          aria-hidden
        />
        <span>Little Brave Hearts</span>
      </Link>
      <div className="flex items-center gap-4 sm:gap-8">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-sm font-bold transition-colors sm:text-base ${
              pathname === link.href ? "text-milo" : "text-ink opacity-70 hover:opacity-100"
            }`}
            aria-current={pathname === link.href ? "page" : undefined}
          >
            {link.label}
          </Link>
        ))}
        <a
          href={BOOKS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden text-sm font-bold opacity-70 transition-opacity hover:opacity-100 sm:block sm:text-base"
        >
          The Books
        </a>
      </div>
    </nav>
  );
}
