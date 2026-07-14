"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Mail, Star, X, Heart } from "lucide-react";
import { theme, FORMSPREE_ENDPOINT, type Character } from "@/lib/characters";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  selectedCard: Character | null;
};

export default function EmailCaptureModal({ isOpen, onClose, selectedCard }: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    if (isOpen) setStatus("idle");
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const formData = new FormData(e.currentTarget);
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      setStatus(response.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="email-modal-title"
            className="torn-edge relative w-full max-w-md rounded-2xl p-8 shadow-2xl"
            style={{ backgroundColor: theme.bg, border: `4px solid ${theme.milo}` }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 p-2 text-ink transition-colors hover:text-milo"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>

            <div className="mb-6 text-center">
              <Mail className="mx-auto mb-3 h-12 w-12" style={{ color: theme.milo }} aria-hidden />
              <h2 id="email-modal-title" className="font-display mb-2 text-2xl font-bold">
                Get Your Free Downloads!
              </h2>
              <p className="opacity-80">
                {selectedCard
                  ? `Awesome choice! Enter your email to download ${selectedCard.name} and the others.`
                  : "Enter your email to download all the colouring pages instantly."}
              </p>
            </div>

            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="rounded-xl p-6 text-center"
                style={{ backgroundColor: `${theme.nia}20` }}
              >
                <Heart
                  className="mx-auto mb-3 h-12 w-12"
                  style={{ color: theme.nia }}
                  fill={theme.nia}
                  aria-hidden
                />
                <h3 className="font-display mb-2 text-xl font-bold">They&rsquo;re on the way!</h3>
                <p>Check your inbox for the printable high-res PDFs.</p>
                <button
                  onClick={onClose}
                  className="mt-6 w-full rounded-full px-6 py-2 font-bold text-white shadow-lg transition-transform hover:scale-105 active:scale-95"
                  style={{ backgroundColor: "#B05A14" }}
                >
                  Close
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="mb-1 ml-1 block text-sm font-bold">
                    Parent&rsquo;s First Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full rounded-xl border-2 bg-white/50 px-4 py-3 outline-none transition-colors focus:bg-white"
                    style={{ borderColor: theme.theo }}
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1 ml-1 block text-sm font-bold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full rounded-xl border-2 bg-white/50 px-4 py-3 outline-none transition-colors focus:bg-white"
                    style={{ borderColor: theme.theo }}
                    placeholder="you@example.com"
                  />
                </div>

                {selectedCard && (
                  <input type="hidden" name="selected_character" value={selectedCard.name} />
                )}
                <input type="hidden" name="_subject" value="New Little Brave Hearts Download Request!" />

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 text-lg font-bold text-white shadow-[0_4px_0_rgb(180,90,30)] transition-all hover:translate-y-1 hover:shadow-[0_2px_0_rgb(180,90,30)] active:translate-y-2 active:shadow-none disabled:opacity-70"
                  style={{ backgroundColor: "#B05A14" }}
                >
                  {status === "loading" ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, ease: "linear", duration: 1 }}
                      aria-label="Sending"
                    >
                      <Star size={20} />
                    </motion.div>
                  ) : (
                    <>
                      Send My Colouring Pages <Download size={20} aria-hidden />
                    </>
                  )}
                </button>
                {status === "error" && (
                  <p className="text-center text-sm font-bold text-red-700" role="alert">
                    Something went wrong &mdash; please try again.
                  </p>
                )}
                <p className="mt-4 text-center text-xs opacity-70">
                  We respect your privacy. No spam, just fun crafts!
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
