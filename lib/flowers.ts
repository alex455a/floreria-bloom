// Floral universes from the BLOOM brief.
// Images come from Higgsfield. Missing assets are null and the UI falls back gracefully.
// When the files are placed in /public/assets, swap the URLs for local paths.

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3N1kJHygrOnOJ5AfmGaTpsca5k9/";

export type Universe = {
  id: string;
  name: string;
  flower: string;
  tagline: string;
  colors: [string, string, string]; // deep, main, light
  bouquet: string | null;
  single: string | null;
};

export const UNIVERSES: Universe[] = [
  {
    id: "roses",
    name: "Eternal Roses",
    flower: "Rosas rojas",
    tagline: "Love in full bloom.",
    colors: ["#590D22", "#A4133C", "#FFB3C1"],
    bouquet: CDN + "hf_20261209_190145_7c4cdc09-3c78-4702-9935-36a238caf45e.97ad543ea8642d083752e4089e88b9656d2414b45b0762f3a494946b66f75b1a.png",
    single: null,
  },
  {
    id: "peonies",
    name: "Peony Dreams",
    flower: "Peonías",
    tagline: "Softness in every petal.",
    colors: ["#B76E79", "#ECA8BA", "#FFF0F5"],
    bouquet: CDN + "hf_20261209_190622_da8013b6-8428-4559-9f6d-1a769d2feb47.32ef7fc407ccc6a0722f9304bc691980c6946b0f591a590fc542b3abec94c854.png",
    single: null,
  },
  {
    id: "sunflowers",
    name: "Golden Sunshine",
    flower: "Girasoles",
    tagline: "Send a little sunshine.",
    colors: ["#C98B19", "#F8C537", "#FFF1B8"],
    bouquet: CDN + "hf_20261209_190540_fb027253-983e-4153-ac74-db8c9c264e9c.ce792a1f7dd1ae9b6499424cea82c2e4088a7e6488b2c892cffdac849129fd59.png",
    single: CDN + "hf_20261209_190542_7c00b2d7-e262-4554-9120-b6adaa85a3e1.29070e5eab9c92cc223023335e0482f5d96dc8982da0e368aa51b03faceb7137.png",
  },
  {
    id: "lavender",
    name: "Lavender Whisper",
    flower: "Lavanda",
    tagline: "Beauty in the quiet.",
    colors: ["#493267", "#9676BA", "#E8DDF5"],
    bouquet: CDN + "hf_20261209_190624_87f3d0f3-a36e-425a-be86-afdda08715d4.8178e325987c0482472b5d4679835bf426721dcec8f03b1047a9b536c11ea798.png",
    single: null,
  },
  {
    id: "lilies",
    name: "Ivory Elegance",
    flower: "Lirios blancos",
    tagline: "Purity in every bloom.",
    colors: ["#52634B", "#DCDDC9", "#FFF9EE"],
    bouquet: CDN + "hf_20261209_190539_8fbf2ee3-1b84-4bb7-9bde-45a36e9a1ca9.9a56bc61d8ee1e88dc8c371260f2f26c7eda7d963307ce894b762a21d43405b1.png",
    single: CDN + "hf_20261209_190539_88abe99f-4699-4b19-82c7-7f690025a00a.92e912e08ca99e989e59b402dd77fc646f68724142ddd661e49ce43e4306e920.png",
  },
  {
    id: "tulips",
    name: "Tulip Symphony",
    flower: "Tulipanes",
    tagline: "Every moment deserves flowers.",
    colors: ["#D85C55", "#FFA98E", "#FFE5D5"],
    bouquet: CDN + "hf_20261209_190621_c307d1d6-fc94-47f9-879d-31adcad20caf.37fb24c6e90574d1875c9b0624c7c26b878fee35fa3c7d61d739b3aa08d5cbe7.png",
    single: null,
  },
];
