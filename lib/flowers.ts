// Floral universes from the BLOOM brief.
// Images are optimised WebP files in /public/assets, produced by
// scripts/fetch-images.mjs from the Higgsfield originals in lib/images.json.

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (name: string) => `${BASE}/assets/${name}.webp`;

export type Universe = {
  id: string;
  name: string;
  flower: string; // oversized background word
  headline: [string, string, string]; // last line is set in italics
  sub: string;
  colors: [string, string, string]; // deep, main, light (petals, accents)
  bg: string; // full-bleed background
  ink: string; // text colour on that background
  dark: boolean;
};

export const UNIVERSES: Universe[] = [
  {
    id: "roses",
    name: "Eternal Roses",
    flower: "Roses",
    headline: ["Love", "in full", "bloom."],
    sub: "Para quien hace latir tu corazón.",
    colors: ["#590D22", "#A4133C", "#FFB3C1"],
    bg: "radial-gradient(120% 90% at 60% 45%, #C2185B 0%, #A4133C 38%, #6D0F2E 78%, #3E0718 100%)",
    ink: "#FFF1F4",
    dark: true,
  },
  {
    id: "peonies",
    name: "Peony Dreams",
    flower: "Peonies",
    headline: ["Softness", "in every", "petal."],
    sub: "Delicadeza que se siente al primer vistazo.",
    colors: ["#B76E79", "#ECA8BA", "#FFF0F5"],
    bg: "radial-gradient(120% 90% at 60% 45%, #FFFFFF 0%, #FDEFF3 45%, #F6D7E0 100%)",
    ink: "#6E3A45",
    dark: false,
  },
  {
    id: "sunflowers",
    name: "Golden Sunshine",
    flower: "Sunflowers",
    headline: ["Send a", "little", "sunshine."],
    sub: "La felicidad crece donde la siembras.",
    colors: ["#C98B19", "#F8C537", "#FFF1B8"],
    bg: "radial-gradient(120% 90% at 60% 45%, #FFFDF2 0%, #FFF4CC 45%, #FBE39A 100%)",
    ink: "#5E4208",
    dark: false,
  },
  {
    id: "lavender",
    name: "Lavender Whisper",
    flower: "Lavender",
    headline: ["Beauty", "in the", "quiet."],
    sub: "Un momento de calma, envuelto en flores.",
    colors: ["#493267", "#9676BA", "#E8DDF5"],
    bg: "radial-gradient(120% 90% at 60% 45%, #9C7CC6 0%, #7A5AA8 40%, #563A80 80%, #3B2560 100%)",
    ink: "#F6F0FF",
    dark: true,
  },
  {
    id: "lilies",
    name: "Ivory Elegance",
    flower: "Lilies",
    headline: ["Purity", "in every", "bloom."],
    sub: "La elegancia no necesita explicación.",
    colors: ["#52634B", "#DCDDC9", "#FFF9EE"],
    bg: "radial-gradient(120% 90% at 60% 45%, #FFFFFF 0%, #FBF7EE 50%, #EFE9DA 100%)",
    ink: "#3F4A39",
    dark: false,
  },
  {
    id: "tulips",
    name: "Tulip Symphony",
    flower: "Tulips",
    headline: ["Every moment", "deserves", "flowers."],
    sub: "Para cada día que merece celebrarse.",
    colors: ["#D85C55", "#FFA98E", "#FFE5D5"],
    bg: "radial-gradient(120% 90% at 60% 45%, #FFF6F0 0%, #FFE2D3 45%, #FFC2AA 100%)",
    ink: "#7A2E28",
    dark: false,
  },
];

export const bouquet = (u: Universe) => asset(`bouquet-${u.id}`);
export const single = (u: Universe) => asset(`single-${u.id}`);
export const PETALS_PER_SHEET = 9;
export const petal = (u: Universe, n: number) => asset(`petal-${u.id}-${(n % PETALS_PER_SHEET) + 1}`);
export const BUD_FRAMES = [1, 2, 3, 4, 5].map((n) => asset(`bud-${n}`));
