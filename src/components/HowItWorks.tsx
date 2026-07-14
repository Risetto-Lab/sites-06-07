"use client";

import { useEffect, useRef } from "react";
import { Heart, Mail, PaintBucket } from "lucide-react";
import { theme } from "@/lib/characters";

const steps = [
  {
    title: "Choose a Friend",
    desc: "Pick Milo, Nia, or Theo from the craft table above.",
    icon: <Heart size={32} style={{ color: theme.nia }} aria-hidden />,
  },
  {
    title: "Get the Download",
    desc: "Enter your email to instantly receive high-res printable PDFs.",
    icon: <Mail size={32} style={{ color: theme.theo }} aria-hidden />,
  },
  {
    title: "Colour & Create",
    desc: "Print them out and let your little one's creativity shine!",
    icon: <PaintBucket size={32} style={{ color: theme.milo }} aria-hidden />,
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !sectionRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.fromTo(
          ".step-card",
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
          }
        );
      }, sectionRef);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 bg-white px-4 py-24 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display mb-16 text-center text-4xl font-bold">How it works</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="step-card group relative rounded-3xl border-2 p-8 text-center transition-all duration-300 hover:shadow-lg"
              style={{ backgroundColor: theme.bg, borderColor: `${theme.theo}40` }}
            >
              <div
                className="font-display absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white text-xl font-bold text-white shadow-sm"
                style={{ backgroundColor: theme.milo }}
                aria-hidden
              >
                {idx + 1}
              </div>
              <div className="mx-auto mb-6 mt-4 flex h-20 w-20 items-center justify-center rounded-full border border-gray-100 bg-white shadow-sm">
                {step.icon}
              </div>
              <h3 className="font-display mb-3 text-2xl font-bold">{step.title}</h3>
              <p className="font-medium opacity-70">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
