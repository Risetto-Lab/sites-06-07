import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guide — Little Brave Hearts Colouring & Friends",
  description:
    "Build notes for the combined Little Brave Hearts colouring-funnel and character-hub site (Site Factory sites 06 + 07).",
};

const PALETTE = [
  { hex: "#F7F5F2", label: "Background — craft paper" },
  { hex: "#3D2B1F", label: "Ink" },
  { hex: "#E8863A", label: "Milo — fox orange (brand-locked)" },
  { hex: "#C9A9D9", label: "Nia — lavender" },
  { hex: "#D9B36A", label: "Theo — mustard" },
];

const LIBRARIES = ["next", "tailwindcss", "framer-motion", "gsap", "lucide-react"];

function Code({ children }: { children: React.ReactNode }) {
  return <code className="rounded bg-white px-1.5 py-0.5 text-sm ring-1 ring-ink/10">{children}</code>;
}

export default function GuidePage() {
  return (
    <div className="min-h-[100svh] w-full bg-bg px-6 py-28 sm:px-12">
      <div className="mx-auto max-w-3xl">
        {/* --- For parents --- */}
        <section className="torn-edge mb-16 rounded-[2rem] border border-gray-100 bg-white p-8 shadow-xl sm:p-12">
          <div className="mb-6 inline-block rounded-full px-4 py-1 text-sm font-bold" style={{ backgroundColor: "#D9B36A30" }}>
            Parent&rsquo;s Resource
          </div>
          <h1 className="font-display mb-6 text-3xl font-bold leading-tight sm:text-4xl">
            How to Use the Colouring Pages
          </h1>
          <div className="space-y-4 leading-relaxed opacity-80">
            <p>
              Colouring is more than keeping little hands busy — it&rsquo;s a tool for emotional
              processing and mindfulness. When your child colours Milo, Nia, or Theo, they are
              connecting with characters who model bravery in different ways.
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>While colouring Milo:</strong> &ldquo;Milo tries new things even if he might
                fall. What new thing would you like to try?&rdquo;
              </li>
              <li>
                <strong>While colouring Nia:</strong> &ldquo;Nia feels scared sometimes too. What do
                you think helps her feel brave?&rdquo;
              </li>
              <li>
                <strong>While colouring Theo:</strong> &ldquo;Theo is very bold but he&rsquo;s
                learning to wait. Can you think of a time you had to be patient?&rdquo;
              </li>
            </ul>
            <p>
              Create a &ldquo;Wall of Bravery&rdquo; on the fridge — celebrating their creations
              reinforces the positive themes of the stories.
            </p>
          </div>
        </section>

        {/* --- Build notes (Site Factory guide entry) --- */}
        <span className="text-xs uppercase tracking-[0.3em] text-ink/60">
          Site Factory — Sites 06 + 07 (combined)
        </span>
        <h2 className="font-display mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Colouring Funnel &amp; Meet the Friends
        </h2>
        <p className="mt-4 text-lg text-ink/70">
          Two Little Brave Hearts sites merged into one: a free-colouring-page lead-gen funnel on
          the landing route and a character-select hub on <Code>/friends</Code>.
        </p>

        <section className="mt-12">
          <h2 className="font-display text-xl font-bold text-ink">Aesthetic</h2>
          <p className="mt-2 text-ink/70">
            Two registers under one roof. The landing route is a <strong>craft table</strong> —
            torn-paper cutout cards (clip-path edges), washi-tape tabs, a dotted table surface, and
            a dashed download tray, framing the colouring pages as physical things you pick up. The{" "}
            <Code>/friends</Code> route is a <strong>character-select screen</strong> — three
            full-height flat-colour panels, one per friend, that wipe open on selection. One type
            system and palette hold the two registers together.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-bold text-ink">Advanced technique</h2>
          <p className="mt-2 text-ink/70">
            Two, one per original site. <strong>Drag-to-tray delivery:</strong> Framer Motion{" "}
            <Code>drag</Code> with <Code>dragSnapToOrigin</Code> and a manual bounding-box hit test
            against the tray on <Code>onDragEnd</Code> — dropping a cutout in the tray opens the
            email-capture modal with that character pre-selected; touch devices fall back to
            tap-to-select. <strong>Three-panel clip-path wipe:</strong> the hub renders three
            full-screen layers clipped to thirds with <Code>clip-path: polygon(…)</Code>; selecting
            a friend animates that layer&rsquo;s clip coordinates to full viewport via Framer
            Motion&rsquo;s <Code>custom</Code> variants while it gains <Code>overflow-y-auto</Code>{" "}
            for the detail view. Reduced motion or a narrow viewport swaps the wipe for a plain
            fade overlay and stops the idle card wobble.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-bold text-ink">Palette</h2>
          <div className="mt-3 flex flex-wrap gap-3">
            {PALETTE.map((c) => (
              <div
                key={c.hex}
                className="flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 ring-1 ring-ink/10"
              >
                <span
                  className="h-7 w-7 rounded-full border border-ink/10"
                  style={{ backgroundColor: c.hex }}
                  aria-hidden
                />
                <span className="text-xs font-bold text-ink/70">
                  {c.hex} <span className="font-normal text-ink/60">— {c.label}</span>
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-bold text-ink">Type pairing</h2>
          <p className="mt-2 text-ink/70">
            <span className="font-display font-bold">Fredoka</span> (400–700) for display and UI
            labels — rounded and legible at large sizes without losing structure —{" "}
            <span className="font-bold">Quicksand</span> for body, a geometric sans with rounded
            terminals. Both via <Code>next/font/google</Code> (self-hosted at build time). Fraunces
            + Nunito were already spent by site 02, so the sibling sites get their own pairing.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-bold text-ink">Libraries</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {LIBRARIES.map((lib) => (
              <span key={lib} className="rounded-full bg-nia/30 px-3 py-1 text-xs font-bold text-ink/70">
                {lib}
              </span>
            ))}
          </div>
          <p className="mt-3 text-ink/70">
            Framer Motion drives the drag, wipe, flip, and presence animations; GSAP +
            ScrollTrigger (npm, dynamically imported) handles the how-it-works scroll reveal.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-bold text-ink">Assets</h2>
          <p className="mt-2 text-ink/70">
            Character portraits (hub circles and detail pages) are Gemini-generated watercolour
            illustrations following the series style lock, served as WebP (~60&nbsp;KB each) from{" "}
            <Code>/portraits</Code>. Colouring-card line art is still a CSS placeholder, to be
            replaced with line-art versions (A4 300&nbsp;DPI PDFs for the downloads, WebP
            thumbnails for the cards). The email capture posts to Formspree — endpoint still a
            TODO in <Code>src/lib/characters.ts</Code> — so the funnel is not live yet.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-bold text-ink">Lessons</h2>
          <div className="mt-2 space-y-4 text-ink/70">
            <p>
              <strong>The palette reuse is deliberate, not an oversight.</strong> Fox orange{" "}
              <Code>#E8863A</Code>, the warm ink brown, and the cream base repeat from site 02
              because these are sibling sites for the same brand — a parent landing here from the
              storybook hub must instantly recognise Little Brave Hearts. The Site Factory&rsquo;s
              &ldquo;never reuse a palette or font pairing&rdquo; rule exists to keep unrelated
              showcase sites distinct; within a brand family, continuity is the requirement, not
              the violation. The same logic applies to sharing one Fredoka/Quicksand system across
              the merged 06 + 07 routes instead of giving each half its own pairing.
            </p>
            <p>
              <strong>The /friends hub intentionally breaks the LBH visual register.</strong> The
              other Little Brave Hearts sites speak &ldquo;storybook&rdquo; — soft cream fields,
              wavy dividers, scroll-driven narrative. The hub instead borrows the grammar of a
              game&rsquo;s character-select screen: flat saturated panels, symmetrical thirds,
              full-screen wipes. Choosing a friend is a different mental model from reading a story
              — it&rsquo;s a decision, not a journey — and the bolder framing gives each character
              equal weight and makes selection feel like an event. The shared palette, type, and
              paper motifs keep even this break unmistakably on-brand.
            </p>
            <p>
              <strong>Technical:</strong> generalising the two-panel clip-path wipe to three panels
              was mostly parameterising the clip polygons per index with Framer Motion&rsquo;s{" "}
              <Code>custom</Code> variants; the fiddly part was letting the expanded panel scroll
              (overflow toggles with selection) while the collapsed layers stay clipped underneath.
              Merging two prototypes also forced a single design system early — collapsing the two
              original font pairings into one made the routes read as one site.
            </p>
          </div>
        </section>

        <Link
          href="/"
          className="font-display mt-14 inline-block text-lg font-bold text-milo hover:underline"
        >
          ← Back to the colouring pages
        </Link>
      </div>
    </div>
  );
}
