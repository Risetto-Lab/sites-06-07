import { Shield, Heart, Sparkles, type LucideIcon } from "lucide-react";

export const theme = {
  bg: "#F7F5F2",
  milo: "#E8863A", // fox orange (brand-locked)
  nia: "#C9A9D9", // lavender
  theo: "#D9B36A", // mustard
  text: "#3D2B1F",
};

export type CharacterStat = {
  label: string;
  value: string;
  icon: LucideIcon;
  fact: string;
};

export type Character = {
  id: "milo" | "nia" | "theo";
  name: string;
  animal: string;
  color: string;
  rotation: number;
  blurb: string;
  quote: string;
  stats: CharacterStat[];
};

export const characters: Character[] = [
  {
    id: "milo",
    name: "Milo",
    animal: "Fox",
    color: theme.milo,
    rotation: -4,
    blurb: "Milo is kind and curious, and he's learning that new things aren't so scary.",
    quote: "New things feel wobbly at first — and that's okay.",
    stats: [
      { label: "Courage", value: "Growing", icon: Shield, fact: "He holds his soft blue scarf when things feel new." },
      { label: "Kindness", value: "Endless", icon: Heart, fact: "Always the first to say hello." },
      { label: "Curiosity", value: "Sky-high", icon: Sparkles, fact: "Wants to know what’s over every hill." },
    ],
  },
  {
    id: "nia",
    name: "Nia",
    animal: "Rabbit",
    color: theme.nia,
    rotation: 2,
    blurb: "Nia is shy and gentle, but she's growing braver every day.",
    quote: "Sometimes taking a deep breath is the bravest thing you can do.",
    stats: [
      { label: "Courage", value: "Growing", icon: Shield, fact: "She twists her ear tip when she feels nervous." },
      { label: "Kindness", value: "Enormous", icon: Heart, fact: "Never without the flower clip behind her ear." },
      { label: "Curiosity", value: "High", icon: Sparkles, fact: "Loves finding new hiding spots." },
    ],
  },
  {
    id: "theo",
    name: "Theo",
    animal: "Badger",
    color: theme.theo,
    rotation: -2,
    blurb: "Theo is confident and bold, though he's slowly learning patience.",
    quote: "I can do this! I just need to try one more time.",
    stats: [
      { label: "Courage", value: "Fierce", icon: Shield, fact: "Puffs his chest out and never backs down from a muddy puddle." },
      { label: "Kindness", value: "Loyal", icon: Heart, fact: "First to help a friend in trouble." },
      { label: "Curiosity", value: "Boundless", icon: Sparkles, fact: "Wears his acorn badge and always asks “but why?”" },
    ],
  },
];

export const charById = Object.fromEntries(characters.map((c) => [c.id, c])) as Record<
  Character["id"],
  Character
>;

// PAUSE / TODO: Insert your Formspree endpoint here!
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_ENDPOINT_ID_HERE";

export const BOOKS_URL = "https://site-02-storybook.vercel.app";
